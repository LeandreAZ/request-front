import { useCallback, useEffect, useState } from "react";
import { type Hunt, huntState, type HuntState } from "./hunt";

const API_URL = import.meta.env.VITE_API_URL;

export interface ListedHunt {
  hunt: Hunt;
  state: Exclude<HuntState, "closed">;
}

type HuntsResult = { hunts: ListedHunt[]; status: "ready" } | { status: "error" } | { status: "loading" };

// Open hunts first, then the upcoming ones by opening date.
function toListedHunts(hunts: Hunt[]): ListedHunt[] {
  const now = Date.now();
  return hunts
    .map((hunt) => ({ hunt, state: huntState(hunt, now) }))
    .filter((item): item is ListedHunt => item.state !== "closed")
    .sort((first, second) => {
      if (first.state !== second.state) return first.state === "open" ? -1 : 1;
      return Date.parse(first.hunt.dateStart) - Date.parse(second.hunt.dateStart);
    });
}

// The list is public: no token is needed to read it.
export function useHunts() {
  const [result, setResult] = useState<HuntsResult>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/hunts?available=true`, {
      headers: { Accept: "application/ld+json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Erreur serveur (${String(response.status)})`);
        const { member } = (await response.json()) as { member: Hunt[] };
        setResult({ hunts: toListedHunts(member), status: "ready" });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: "error" });
      });
    return () => {
      controller.abort();
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setResult({ status: "loading" });
    setAttempt((current) => current + 1);
  }, []);

  return { result, retry };
}
