import { useCallback } from "react";
import { useAuth } from "../auth/useAuth";

const HTTP_FORBIDDEN = 403;
const HTTP_NOT_FOUND = 404;
const HTTP_CONFLICT = 409;
const HTTP_UNPROCESSABLE = 422;

// Carries a message the page can show as is.
export class StartHuntError extends Error {}

function refusalMessage(status: number): string {
  switch (status) {
    case HTTP_FORBIDDEN:
      return "Accès refusé : le code d'accès est incorrect, ou cette chasse a été conçue par ton équipe.";
    case HTTP_NOT_FOUND:
      return "Cette chasse n'existe plus.";
    case HTTP_UNPROCESSABLE:
      return "Cette chasse ne peut pas être lancée : elle est fermée, se termine trop tôt, ou se joue en équipe et tu n'as pas encore d'équipe.";
    default:
      return "Le serveur rencontre un problème. Réessaie plus tard.";
  }
}

const UNREACHABLE_MESSAGE = "Impossible de joindre le serveur. Vérifie ta connexion puis réessaie.";
const FINISHED_MESSAGE = "Tu as déjà terminé cette chasse : tu ne peux pas la rejouer.";

// Joining the hunt is what starts the timer: the server records the start time, not the browser.
export function useStartHunt(huntId: string) {
  const { authenticatedFetch } = useAuth();
  const path = `/api/hunts/${encodeURIComponent(huntId)}/participation`;

  // "Already joined" covers a running hunt and a finished one: only a running or paused hunt can be resumed.
  const ensureNotFinished = useCallback(async () => {
    const response = await authenticatedFetch(path, { headers: { Accept: "application/ld+json" } }).catch(() => {
      throw new StartHuntError(UNREACHABLE_MESSAGE);
    });
    if (!response.ok) throw new StartHuntError(refusalMessage(response.status));
    const { participationStatus } = (await response.json()) as { participationStatus: string };
    if (participationStatus === "finished") throw new StartHuntError(FINISHED_MESSAGE);
  }, [authenticatedFetch, path]);

  return useCallback(
    async (accessCode: string) => {
      const response = await authenticatedFetch(path, {
        body: JSON.stringify(accessCode === "" ? {} : { password: accessCode }),
        headers: { Accept: "application/ld+json", "Content-Type": "application/ld+json" },
        method: "POST",
      }).catch(() => {
        throw new StartHuntError(UNREACHABLE_MESSAGE);
      });
      if (response.ok) return;
      if (response.status === HTTP_CONFLICT) {
        await ensureNotFinished();
        return;
      }
      throw new StartHuntError(refusalMessage(response.status));
    },
    [authenticatedFetch, ensureNotFinished, path],
  );
}
