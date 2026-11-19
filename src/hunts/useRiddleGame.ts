import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import type { AnswerResult, HuntParticipation, Riddle, Snapshot } from "./riddle";

const HTTP_NOT_FOUND = 404;
const READ_HEADERS = { Accept: "application/ld+json" };

export type GameState =
  | { riddle: Riddle; snapshot: Snapshot; status: "playing" }
  | { status: "between" }
  | { status: "error" }
  | { status: "finished" }
  | { status: "idle" }
  | { status: "loading" }
  | { status: "not-registered" };

type ApiFetch = (path: string, init?: RequestInit) => Promise<Response>;

function toSnapshot(participation: HuntParticipation): Snapshot {
  return {
    currentMalus: participation.currentMalus,
    currentRiddle: participation.currentRiddle,
    elapsedTime: participation.elapsedTime,
  };
}

function toSnapshotFromAnswer(result: AnswerResult): Snapshot {
  return {
    currentMalus: result.currentMalus,
    currentRiddle: result.currentRiddle,
    elapsedTime: result.currentTime,
  };
}

async function fetchRiddle(apiFetch: ApiFetch, path: string, signal: AbortSignal): Promise<Riddle | null> {
  const response = await apiFetch(`${path}/riddle`, { headers: READ_HEADERS, signal });
  return response.ok ? ((await response.json()) as Riddle) : null;
}

function stateWithoutRiddle(participation: HuntParticipation): GameState {
  if (participation.participationStatus === "finished") {
    return { status: "finished" };
  }
  if (participation.participationStatus === "paused") {
    return { status: "idle" };
  }

  return { status: "between" };
}

function stateWithRiddle(riddle: Riddle | null, participation: HuntParticipation): GameState {
  if (riddle === null) {
    return { status: "error" };
  }

  return { riddle, snapshot: toSnapshot(participation), status: "playing" };
}

async function loadGame(apiFetch: ApiFetch, path: string, signal: AbortSignal): Promise<GameState> {
  const response = await apiFetch(`${path}/participation`, { headers: READ_HEADERS, signal });
  if (response.status === HTTP_NOT_FOUND) {
    return { status: "not-registered" };
  }
  if (!response.ok) {
    return { status: "error" };
  }

  const participation = (await response.json()) as HuntParticipation;
  if (participation.participationStatus !== "in_progress" || !participation.riddleRunning) {
    return stateWithoutRiddle(participation);
  }

  const riddle = await fetchRiddle(apiFetch, path, signal);
  return stateWithRiddle(riddle, participation);
}

export function useRiddleGame(huntId: string) {
  const { authenticatedFetch } = useAuth();
  const path = `/api/hunts/${encodeURIComponent(huntId)}`;
  const [state, setState] = useState<GameState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    loadGame(authenticatedFetch, path, controller.signal)
      .then(setState)
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error" });
      });
    return () => {
      controller.abort();
    };
  }, [attempt, authenticatedFetch, path]);

  const reload = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  }, []);

  function applyAnswer(result: AnswerResult) {
    if (result.correct) {
      reload();
      return;
    }

    if (state.status === "playing") {
      setState({ ...state, snapshot: toSnapshotFromAnswer(result) });
    }
  }

  return { applyAnswer, reload, state };
}
