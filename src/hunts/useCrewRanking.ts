import { useCallback, useEffect, useState } from "react";
import type { CrewLeaderboardEntry } from "./crew";

const API_URL = import.meta.env.VITE_API_URL;

type CrewRankingResult = { entries: CrewLeaderboardEntry[]; status: "ready" } | { status: "error" } | { status: "loading" };

// Like the players ranking, the crews ranking is public: no token is needed to read it.
// The server already sorts it from the lowest to the highest crew score.
export function useCrewRanking(huntId: string) {
  const [result, setResult] = useState<CrewRankingResult>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/hunts/${encodeURIComponent(huntId)}/crews/leaderboard`, {
      headers: { Accept: "application/ld+json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Erreur serveur (${String(response.status)})`);
        const { member } = (await response.json()) as { member: CrewLeaderboardEntry[] };
        setResult({ entries: member, status: "ready" });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: "error" });
      });
    return () => {
      controller.abort();
    };
  }, [huntId, attempt]);

  const retry = useCallback(() => {
    setResult({ status: "loading" });
    setAttempt((current) => current + 1);
  }, []);

  return { result, retry };
}
