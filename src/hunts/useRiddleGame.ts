import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import { resumeParticipation } from "./pauseParticipation";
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

// The player left between two riddles and comes back: resume first, a paused participation cannot launch the next riddle.
async function resumeIfPaused(apiFetch: ApiFetch, huntId: string, participation: HuntParticipation): Promise<HuntParticipation | null> {
  if (participation.participationStatus !== "paused") {
    return participation;
  }

  const response = await resumeParticipation(apiFetch, huntId);
  return response.ok ? { ...participation, participationStatus: "in_progress" } : null;
}

async function gameStateOf(participation: HuntParticipation | null, loadRiddle: () => Promise<Riddle | null>): Promise<GameState> {
  if (participation === null) {
    return { status: "error" };
  }
  if (participation.participationStatus !== "in_progress" || !participation.riddleRunning) {
    return stateWithoutRiddle(participation);
  }

  return stateWithRiddle(await loadRiddle(), participation);
}

async function loadGame(apiFetch: ApiFetch, huntId: string, signal: AbortSignal): Promise<GameState> {
  const path = `/api/hunts/${encodeURIComponent(huntId)}`;
  const response = await apiFetch(`${path}/participation`, { headers: READ_HEADERS, signal });
  if (response.status === HTTP_NOT_FOUND) {
    return { status: "not-registered" };
  }
  if (!response.ok) {
    return { status: "error" };
  }

  const participation = await resumeIfPaused(apiFetch, huntId, (await response.json()) as HuntParticipation);
  return gameStateOf(participation, () => fetchRiddle(apiFetch, path, signal));
}

export function useRiddleGame(huntId: string) {
  const { authenticatedFetch } = useAuth();
  const [state, setState] = useState<GameState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    loadGame(authenticatedFetch, huntId, controller.signal)
      .then(setState)
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error" });
      });
    return () => {
      controller.abort();
    };
  }, [attempt, authenticatedFetch, huntId]);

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
