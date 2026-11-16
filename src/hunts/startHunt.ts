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
      return "Cette chasse ne peut pas être lancée : elle est fermée, se termine trop tôt, ou se joue en équipe.";
    default:
      return "Le serveur rencontre un problème. Réessaie plus tard.";
  }
}

// Joining the hunt is what starts the timer: the server records the start time, not the browser.
export function useStartHunt(huntId: string) {
  const { authenticatedFetch } = useAuth();

  return useCallback(
    async (accessCode: string) => {
      const response = await authenticatedFetch(`/api/hunts/${encodeURIComponent(huntId)}/participation`, {
        body: JSON.stringify(accessCode === "" ? {} : { password: accessCode }),
        headers: { Accept: "application/ld+json", "Content-Type": "application/ld+json" },
        method: "POST",
      }).catch(() => {
        throw new StartHuntError("Impossible de joindre le serveur. Vérifie ta connexion puis réessaie.");
      });
      // Already joined: the hunt is running, the player simply goes back to it.
      if (response.ok || response.status === HTTP_CONFLICT) return;
      throw new StartHuntError(refusalMessage(response.status));
    },
    [authenticatedFetch, huntId],
  );
}
