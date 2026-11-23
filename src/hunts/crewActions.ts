import { useCallback } from "react";
import { useAuth } from "../auth/useAuth";
import type { CrewView } from "./crew";

const HTTP_FORBIDDEN = 403;
const HTTP_NOT_FOUND = 404;
const HTTP_CONFLICT = 409;
const HTTP_SERVER_ERROR = 500;

// Carries a message the form can show as is.
export class CrewActionError extends Error {}

const UNREACHABLE_MESSAGE = "Impossible de joindre le serveur. Vérifie ta connexion puis réessaie.";
const SERVER_MESSAGE = "Le serveur rencontre un problème. Réessaie plus tard.";
const DEFAULT_MESSAGE = "Cette action n'est pas possible pour le moment.";

const CREATE_MESSAGES: Record<number, string> = {
  [HTTP_CONFLICT]: "Impossible de créer l'équipe : ce nom est déjà pris, ou tu fais déjà partie d'une équipe ou de cette chasse.",
  [HTTP_FORBIDDEN]: "Tu ne peux pas jouer une chasse conçue par ton équipe.",
  [HTTP_NOT_FOUND]: "Cette chasse n'existe plus.",
};

const JOIN_MESSAGES: Record<number, string> = {
  [HTTP_CONFLICT]: "Impossible de rejoindre cette équipe : elle est complète ou verrouillée, ou tu fais déjà partie d'une équipe.",
  [HTTP_FORBIDDEN]: "Code d'équipe incorrect.",
  [HTTP_NOT_FOUND]: "Cette équipe n'existe plus.",
};

interface ErrorBody {
  violations?: { message: string }[];
}

async function refusal(response: Response, messages: Record<number, string>): Promise<CrewActionError> {
  const body = (await response.json().catch(() => ({}))) as ErrorBody;
  const violation = body.violations?.[0]?.message;
  if (typeof violation === "string") return new CrewActionError(violation);
  if (response.status >= HTTP_SERVER_ERROR) return new CrewActionError(SERVER_MESSAGE);
  return new CrewActionError(messages[response.status] ?? DEFAULT_MESSAGE);
}

const JSON_LD_HEADERS = { Accept: "application/ld+json", "Content-Type": "application/ld+json" };

export function useCreateCrew(huntId: string) {
  const { authenticatedFetch } = useAuth();

  return useCallback(
    async (label: string, code: string): Promise<CrewView> => {
      const response = await authenticatedFetch(`/api/hunts/${encodeURIComponent(huntId)}/crews`, {
        body: JSON.stringify({ label, password: code }),
        headers: JSON_LD_HEADERS,
        method: "POST",
      }).catch(() => {
        throw new CrewActionError(UNREACHABLE_MESSAGE);
      });
      if (!response.ok) throw await refusal(response, CREATE_MESSAGES);
      return (await response.json()) as CrewView;
    },
    [authenticatedFetch, huntId],
  );
}

export function useJoinCrew(huntId: string) {
  const { authenticatedFetch } = useAuth();

  return useCallback(
    async (crewId: number, code: string): Promise<CrewView> => {
      const response = await authenticatedFetch(`/api/hunts/${encodeURIComponent(huntId)}/crews/${String(crewId)}/members`, {
        body: JSON.stringify({ password: code }),
        headers: JSON_LD_HEADERS,
        method: "POST",
      }).catch(() => {
        throw new CrewActionError(UNREACHABLE_MESSAGE);
      });
      if (!response.ok) throw await refusal(response, JOIN_MESSAGES);
      return (await response.json()) as CrewView;
    },
    [authenticatedFetch, huntId],
  );
}
