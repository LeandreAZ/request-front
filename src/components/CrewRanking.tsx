import { useCrewRanking } from "../hunts/useCrewRanking";
import { useMyCrew } from "../hunts/useMyCrew";
import CrewRankingTable from "./CrewRankingTable";

export default function CrewRanking({ huntId, limit }: { huntId: string; limit?: number }) {
  const { result, retry } = useCrewRanking(huntId);
  const { result: myCrew } = useMyCrew(huntId);
  const myCrewId = myCrew.status === "ready" ? myCrew.crew.id : null;

  if (result.status === "loading") {
    return (
      <p className="ranking__message" role="status">
        Chargement du classement des équipes…
      </p>
    );
  }
  if (result.status === "error") {
    return (
      <div className="ranking__message" role="alert">
        <p>Impossible de charger le classement des équipes. Vérifiez votre connexion puis réessayez.</p>
        <button type="button" className="button" onClick={retry}>
          Réessayer
        </button>
      </div>
    );
  }
  return <CrewRankingTable entries={result.entries.slice(0, limit)} myCrewId={myCrewId} />;
}
