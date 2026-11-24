import { Link, Navigate, useParams } from "react-router-dom";
import CrewRoom from "../components/CrewRoom";
import PageBanner from "../components/PageBanner";
import TopCrews from "../components/TopCrews";
import { isTeamHunt } from "../hunts/hunt";
import { useHunt } from "../hunts/useHunt";

// A team hunt is played in crews: the room shows the crew of the player, or the crews they can choose from.
export default function HuntCrewPage() {
  const { huntId = "" } = useParams();
  const { result, retry } = useHunt(huntId);

  if (result.status === "ready" && !isTeamHunt(result.hunt)) {
    return <Navigate to={`/hunts/${huntId}/start`} replace />;
  }

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Salle d'équipe" }]}
        caption={result.status === "ready" ? result.hunt.label : "Chasse en équipe"}
        title="Salle d'équipe"
      >
        <p>Cette chasse se joue en équipe. Retrouve ici ton équipe et ses membres avant de partir.</p>
      </PageBanner>

      <section className="page crew-room">
        {result.status === "loading" && (
          <p className="hunts__message" role="status">
            Chargement de la chasse…
          </p>
        )}
        {result.status === "error" && (
          <div className="hunts__message" role="alert">
            <p>Impossible de charger la chasse. Vérifie ta connexion puis réessaie.</p>
            <button type="button" className="button" onClick={retry}>
              Réessayer
            </button>
          </div>
        )}
        {result.status === "not-found" && <p className="hunts__message">Cette chasse n'existe pas.</p>}
        {result.status === "ready" && (
          <>
            <CrewRoom hunt={result.hunt} />
            <TopCrews huntId={huntId} />
          </>
        )}
        <Link to="/hunts" className="button">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
