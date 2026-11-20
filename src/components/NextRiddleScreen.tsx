import { useState } from "react";
import { useAuth } from "../auth/useAuth";

interface NextRiddleScreenProps {
  huntId: string;
  onStarted: () => void;
}

const START_ERROR = "L'énigme suivante n'a pas pu être lancée. Veuillez réessayer.";

export default function NextRiddleScreen({ huntId, onStarted }: NextRiddleScreenProps) {
  const { authenticatedFetch } = useAuth();
  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startNextRiddle() {
    setIsStarting(true);
    setError(null);

    try {
      const response = await authenticatedFetch(`/api/hunts/${encodeURIComponent(huntId)}/next-riddle`, {
        headers: { Accept: "application/ld+json" },
        method: "POST",
      });

      if (response.ok) {
        onStarted();
      } else {
        setError(START_ERROR);
      }
    } catch {
      setError(START_ERROR);
    } finally {
      setIsStarting(false);
    }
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
