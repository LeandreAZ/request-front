import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { useAutoPause } from "../hunts/useAutoPause";

interface NextRiddleScreenProps {
  huntId: string;
  onStarted: () => void;
}

type ApiFetch = (path: string, init?: RequestInit) => Promise<Response>;

const START_ERROR = "L'énigme suivante n'a pas pu être lancée. Veuillez réessayer.";

async function launchNextRiddle(apiFetch: ApiFetch, huntId: string): Promise<boolean> {
  try {
    const response = await apiFetch(`/api/hunts/${encodeURIComponent(huntId)}/next-riddle`, {
      headers: { Accept: "application/ld+json" },
      method: "POST",
    });
    return response.ok;
  } catch {
    return false;
  }
}

export default function NextRiddleScreen({ huntId, onStarted }: NextRiddleScreenProps) {
  const { authenticatedFetch } = useAuth();
  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { beforeNextRiddle, stayBetween } = useAutoPause(huntId);

  async function startNextRiddle() {
    setIsStarting(true);
    setError(null);
    await beforeNextRiddle();

    if (await launchNextRiddle(authenticatedFetch, huntId)) {
      onStarted();
    } else {
      stayBetween();
      setError(START_ERROR);
    }
    setIsStarting(false);
  }

  return (
    <div className="riddle-next">
      <h2 className="riddle-next__title">Bonne réponse !</h2>
      <p>Le chrono est en pause. Lance l'énigme suivante quand tu es prêt.</p>

      {error !== null && (
        <p className="riddle-answer__error" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        className="riddle-answer__submit"
        disabled={isStarting}
        onClick={() => {
          startNextRiddle().catch(() => null);
        }}
      >
        Lancer l'énigme suivante
      </button>
    </div>
  );
}
