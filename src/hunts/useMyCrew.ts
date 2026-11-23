import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import type { CrewView } from "./crew";

const HTTP_NOT_FOUND = 404;

type MyCrewResult = { crew: CrewView; status: "ready" } | { status: "error" } | { status: "loading" } | { status: "no-crew" };

// The server answers 404 both for an unknown hunt and for a player without a crew:
// the page loads the hunt first, so here a 404 always means "no crew yet".
export function useMyCrew(huntId: string) {
  const { authenticatedFetch } = useAuth();
  const [result, setResult] = useState<MyCrewResult>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    authenticatedFetch(`/api/hunts/${encodeURIComponent(huntId)}/crew`, {
      headers: { Accept: "application/ld+json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === HTTP_NOT_FOUND) {
          setResult({ status: "no-crew" });
          return;
        }
        if (!response.ok) throw new Error(`Erreur serveur (${String(response.status)})`);
        setResult({ crew: (await response.json()) as CrewView, status: "ready" });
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

  // recharge l'équipe apres une action, sans repasser par "chargement" sinon tout clignote
  const refresh = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  return { refresh, result, retry };
}
