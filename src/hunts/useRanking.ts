import { useCallback, useEffect, useState } from "react";
import type { Hunt } from "./hunt";
import { type RankingEntry, sortByTime } from "./ranking";

const API_URL = import.meta.env.VITE_API_URL;
const HEADERS = { Accept: "application/ld+json" };

type RankingResult = { entries: RankingEntry[]; huntLabel: string | null; status: "ready" } | { status: "error" } | { status: "loading" };

// The hunt name is only a nice-to-have: the ranking is still shown when it cannot be read.
async function fetchHuntLabel(huntId: string, signal: AbortSignal): Promise<string | null> {
  try {
    const response = await fetch(`${API_URL}/api/hunts/${huntId}`, { headers: HEADERS, signal });
    if (!response.ok) return null;
    return ((await response.json()) as Hunt).label;
  } catch {
    return null;
  }
}

async function fetchRanking(huntId: string, signal: AbortSignal): Promise<RankingEntry[]> {
  const response = await fetch(`${API_URL}/api/hunts/${huntId}/leaderboard`, { headers: HEADERS, signal });
  if (!response.ok) throw new Error(`Erreur serveur (${String(response.status)})`);
  const { member } = (await response.json()) as { member: RankingEntry[] };
  return sortByTime(member);
}

// The ranking is public: no token is needed to read it.
export function useRanking(huntId: string) {
  const [result, setResult] = useState<RankingResult>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([fetchRanking(huntId, controller.signal), fetchHuntLabel(huntId, controller.signal)])
      .then(([entries, huntLabel]) => {
        setResult({ entries, huntLabel, status: "ready" });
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
