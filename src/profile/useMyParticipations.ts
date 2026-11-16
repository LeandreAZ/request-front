import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import type { Participation } from "./profile";

type ParticipationsResult = { participations: Participation[]; status: "ready" } | { status: "error" } | { status: "loading" };
export function useMyParticipations() {
  const { authenticatedFetch } = useAuth();
  const [result, setResult] = useState<ParticipationsResult>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    authenticatedFetch("/api/me/participations", {
      headers: { Accept: "application/ld+json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Erreur serveur (${String(response.status)})`);
        const { member } = (await response.json()) as { member: Participation[] };
        setResult({ participations: member, status: "ready" });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: "error" });
      });
    return () => {
      controller.abort();
    };
  }, [attempt, authenticatedFetch]);

  const retry = useCallback(() => {
    setResult({ status: "loading" });
    setAttempt((current) => current + 1);
  }, []);

  return { result, retry };
}
