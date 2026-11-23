import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import type { CrewView } from "./crew";

type HuntCrewsResult = { crews: CrewView[]; status: "ready" } | { status: "error" } | { status: "loading" };

// Every crew of the hunt, with its members and whether it is locked: what a player without a crew can choose from.
export function useHuntCrews(huntId: string) {
  const { authenticatedFetch } = useAuth();
  const [result, setResult] = useState<HuntCrewsResult>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    authenticatedFetch(`/api/hunts/${encodeURIComponent(huntId)}/crews`, {
      headers: { Accept: "application/ld+json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Erreur serveur (${String(response.status)})`);
        const { member } = (await response.json()) as { member: CrewView[] };
        setResult({ crews: member, status: "ready" });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: "error" });
      });
    return () => {
      controller.abort();
    };
  }, [huntId, attempt, authenticatedFetch]);

  const retry = useCallback(() => {
    setResult({ status: "loading" });
    setAttempt((current) => current + 1);
  }, []);

  return { result, retry };
}
