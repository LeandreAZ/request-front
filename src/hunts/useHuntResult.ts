import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import type { ParticipationStatus } from "../profile/profile";
import type { RankingEntry } from "./ranking";

export interface PlayerResult {
  currentMalus: number;
  currentTime: number;
  participationStatus: ParticipationStatus;
  score: number;
}

export interface RiddleResult {
  location: string;
  malus: number;
  order: number;
  time: number;
}

type HuntResultState =
  | { entries: RankingEntry[]; player: PlayerResult; riddles: RiddleResult[]; status: "ready" }
  | { status: "error" }
  | { status: "loading" }
  | { status: "not-found" };

const HEADERS = { Accept: "application/ld+json" };

export function useHuntResult(huntId: string) {
  const { authenticatedFetch } = useAuth();
  const [result, setResult] = useState<HuntResultState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const path = `/api/hunts/${encodeURIComponent(huntId)}`;
    Promise.all([
      authenticatedFetch(`${path}/participation`, { headers: HEADERS, signal: controller.signal }),
      authenticatedFetch(`${path}/leaderboard`, { headers: HEADERS, signal: controller.signal }),
    ])
      .then(async ([participation, leaderboard]) => {
        if (participation.status === 404) {
          setResult({ status: "not-found" });
          return;
        }
        if (!participation.ok || !leaderboard.ok) throw new Error("Erreur serveur");
        const { member } = (await leaderboard.json()) as { member: RankingEntry[] };
        // eslint-disable-next-line no-warning-comments
        // todo: the api does not expose plays yet (time and malus per riddle)
        setResult({ entries: member, player: (await participation.json()) as PlayerResult, riddles: [], status: "ready" });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: "error" });
      });
    return () => {
      controller.abort();
    };
  }, [attempt, authenticatedFetch, huntId]);

  const retry = useCallback(() => {
    setResult({ status: "loading" });
    setAttempt((current) => current + 1);
  }, []);

  return { result, retry };
}
