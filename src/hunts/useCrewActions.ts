import { useCallback, useState } from "react";
import type { AuthContextValue } from "../auth/AuthContext";
import { useAuth } from "../auth/useAuth";

type Method = "DELETE" | "PATCH" | "POST";

interface ApiError {
  detail?: string;
  violations?: { message: string }[];
}

interface CrewRequest {
  body?: object;
  method: Method;
  path: string;
}

const UNREACHABLE_MESSAGE = "Impossible de joindre le serveur. Vérifie ta connexion puis réessaie.";

// l'api renvoie soit des violations (422) soit un detail, on prend ce qu'il y a
async function errorMessage(response: Response): Promise<string> {
  const body = (await response.json().catch(() => ({}))) as ApiError;
  const violations = body.violations ?? [];
  const detail = body.detail ?? "";
  if (violations.length > 0) return violations.map((violation) => violation.message).join(" ");
  if (detail !== "") return detail;
  return `Le serveur a refusé l'action (${String(response.status)}).`;
}

function contentType(method: Method): string {
  // le patch doit partir en merge-patch sinon api platform le refuse
  return method === "PATCH" ? "application/merge-patch+json" : "application/ld+json";
}

// renvoie null si ca s'est bien passé, sinon le message a afficher
async function requestCrew(authenticatedFetch: AuthContextValue["authenticatedFetch"], huntId: string, request: CrewRequest): Promise<string | null> {
  const { body, method, path } = request;
  const response = await authenticatedFetch(`/api/hunts/${encodeURIComponent(huntId)}/crew${path}`, {
    body: body ? JSON.stringify(body) : null,
    headers: { Accept: "application/ld+json", "Content-Type": contentType(method) },
    method,
  }).catch(() => null);
  if (response === null) return UNREACHABLE_MESSAGE;
  return response.ok ? null : errorMessage(response);
}

// toutes les actions sur l'équipe du joueur passent par la, onDone sert a recharger useMyCrew
export function useCrewActions(huntId: string, onDone: () => void) {
  const { authenticatedFetch } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const send = useCallback(
    async (request: CrewRequest): Promise<boolean> => {
      setIsPending(true);
      setError(null);
      const message = await requestCrew(authenticatedFetch, huntId, request).catch(() => UNREACHABLE_MESSAGE);
      setIsPending(false);
      setError(message);
      // on recharge meme si l'api a refusé : si l'équipe vient d'etre verrouillée ca cache les boutons
      // (sauf si le serveur répond pas, sinon on perd la carte et le message)
      if (message !== UNREACHABLE_MESSAGE) onDone();
      return message === null;
    },
    [authenticatedFetch, huntId, onDone],
  );

  // pour les boutons, on attend pas le résultat : l'erreur s'affiche toute seule
  const fire = useCallback(
    (request: CrewRequest) => {
      send(request).catch(() => {
        setError(UNREACHABLE_MESSAGE);
      });
    },
    [send],
  );

  return {
    // que le password ici, le label reste tel quel
    changeCode: (password: string) => send({ body: { password }, method: "PATCH", path: "" }),
    error,
    isPending,
    leave: () => {
      fire({ method: "DELETE", path: "" });
    },
    removeMember: (memberId: number) => {
      fire({ method: "DELETE", path: `/members/${String(memberId)}` });
    },
    // on envoie que le label, le code bouge pas
    rename: (label: string) => send({ body: { label }, method: "PATCH", path: "" }),
    transferFounder: (memberId: number) => {
      fire({ body: { userId: memberId }, method: "POST", path: "/founder" });
    },
  };
}
