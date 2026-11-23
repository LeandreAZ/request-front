import { faTrophy } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, Navigate, useParams } from "react-router-dom";
import HuntStartForm from "../components/HuntStartForm";
import HuntSummary from "../components/HuntSummary";
import PageBanner from "../components/PageBanner";
import RankingTable from "../components/RankingTable";
import { type Hunt, isTeamHunt } from "../hunts/hunt";
import { useHunt } from "../hunts/useHunt";
import { useRanking } from "../hunts/useRanking";

function HuntRanking({ hunt }: { hunt: Hunt }) {
  const { result, retry } = useRanking(String(hunt.id));

  return (
    <section className="hunt-start__ranking" aria-labelledby="hunt-ranking-title">
      <h2 id="hunt-ranking-title">
        <FontAwesomeIcon icon={faTrophy} className="hunt-start__icon" /> Classement
      </h2>
      {result.status === "loading" && (
        <p className="ranking__message" role="status">
          Chargement du classement…
        </p>
      )}
      {result.status === "error" && (
        <div className="ranking__message" role="alert">
          <p>Impossible de charger le classement. Vérifie ta connexion puis réessaie.</p>
          <button type="button" className="button" onClick={retry}>
            Réessayer
          </button>
        </div>
      )}
      {result.status === "ready" && <RankingTable entries={result.entries} />}
    </section>
  );
}

export default function HuntStartPage() {
  const { huntId } = useParams();
  const { result, retry } = useHunt(huntId);

  // A team hunt is started from the crew room, a solo hunt keeps this page.
  if (result.status === "ready" && isTeamHunt(result.hunt)) {
    return <Navigate to={`/hunts/${String(result.hunt.id)}/crew`} replace />;
  }

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Lancer la chasse" }]}
        caption="Avant de partir"
        title="Prêt à lancer la chasse ?"
      >
        <p>Vérifie la chasse choisie, active ta localisation, puis lance-toi.</p>
      </PageBanner>

      <section className="page hunt-start">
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
            <HuntSummary hunt={result.hunt} />
            <HuntStartForm hunt={result.hunt} />
            <HuntRanking hunt={result.hunt} />
          </>
        )}
        <Link to="/hunts" className="button">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
