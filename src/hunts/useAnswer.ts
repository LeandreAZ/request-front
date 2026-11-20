import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { formatPlayTime } from "../profile/profile";
import type { Answer, AnswerResult, Riddle } from "./riddle";

const HTTP_CONFLICT = 409;
const UNREACHABLE_MESSAGE = "Impossible de joindre le serveur. Vérifie ta connexion puis réessaie.";
const SERVER_MESSAGE = "Le serveur rencontre un problème. Réessaie dans un instant.";
const OUTDATED_MESSAGE = "Cette énigme n'est plus en cours. Recharge la page.";

type ApiFetch = (path: string, init?: RequestInit) => Promise<Response>;

class AnswerError extends Error {}

function resultMessage(result: AnswerResult, riddle: Riddle): string | null {
  if (result.correct) {
    return null;
  }
  if (riddle.type === "gps") {
    return "Pas encore au bon endroit.";
  }
  if (!riddle.hasPenalty) {
    return "Mauvaise réponse.";
  }

  return `Mauvaise réponse : ${formatPlayTime(riddle.malus)} ajoutées à ton temps.`;
}

function failureMessage(caught: unknown): string {
  if (caught instanceof AnswerError) {
    return caught.message;
  }

  return SERVER_MESSAGE;
}

async function postAnswer(apiFetch: ApiFetch, huntId: string, answer: Answer): Promise<AnswerResult> {
  const response = await apiFetch(`/api/hunts/${encodeURIComponent(huntId)}/answer`, {
    body: JSON.stringify(answer),
    headers: { Accept: "application/ld+json", "Content-Type": "application/ld+json" },
    method: "POST",
  }).catch(() => {
    throw new AnswerError(UNREACHABLE_MESSAGE);
  });

  if (response.status === HTTP_CONFLICT) {
    throw new AnswerError(OUTDATED_MESSAGE);
  }
  if (!response.ok) {
    throw new AnswerError(SERVER_MESSAGE);
  }

  return (await response.json()) as AnswerResult;
}

export function useAnswer(huntId: string, riddle: Riddle, onAnswered: (result: AnswerResult) => void) {
  const { authenticatedFetch } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  async function send(answer: Answer): Promise<AnswerResult | null> {
    setIsSending(true);
    setError(null);

    try {
      const result = await postAnswer(authenticatedFetch, huntId, answer);
      setError(resultMessage(result, riddle));
      onAnswered(result);
      return result;
    } catch (caught) {
      setError(failureMessage(caught));
      return null;
    } finally {
      setIsSending(false);
    }
  }

  return { error, isSending, send };
}
