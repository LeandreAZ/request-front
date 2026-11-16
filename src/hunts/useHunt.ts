import { useCallback, useEffect, useState } from "react";
import type { Hunt } from "./hunt";

const API_URL = import.meta.env.VITE_API_URL;

type HuntResult = { hunt: Hunt; status: "ready" } | { status: "error" } | { status: "loading" } | { status: "not-found" };

// One hunt is public, like the list: no token is needed to read its summary.
export function useHunt(huntId: string | undefined) {
  const [result, setResult] = useState<HuntResult>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/hunts/${encodeURIComponent(huntId ?? "")}`, {
      headers: { Accept: "application/ld+json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 404) {
          setResult({ status: "not-found" });
          return;
        }
        if (!response.ok) throw new Error(`Erreur serveur (${String(response.status)})`);
        setResult({ hunt: (await response.json()) as Hunt, status: "ready" });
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
