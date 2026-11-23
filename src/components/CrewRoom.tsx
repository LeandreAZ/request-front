import type { Hunt } from "../hunts/hunt";
import { useMyCrew } from "../hunts/useMyCrew";
import CrewCard from "./CrewCard";
import CrewList from "./CrewList";

// Shows the crew of the player, or the crews of the hunt when the player has none yet.
export default function CrewRoom({ hunt }: { hunt: Hunt }) {
  const { refresh, result, retry } = useMyCrew(String(hunt.id));

  if (result.status === "loading") {
    return (
      <p className="hunts__message" role="status">
        Chargement de ton équipe…
      </p>
    );
  }
  if (result.status === "error") {
    return (
      <div className="hunts__message" role="alert">
        <p>Impossible de charger ton équipe. Vérifie ta connexion puis réessaie.</p>
        <button type="button" className="button" onClick={retry}>
          Réessayer
        </button>
      </div>
    );
  }
  if (result.status === "no-crew") {
    return <CrewList hunt={hunt} onChanged={retry} />;
  }
  // apres une action on recharge : si le joueur est parti on retombe sur la liste des équipes
  return <CrewCard crew={result.crew} hunt={hunt} onChange={refresh} />;
}
