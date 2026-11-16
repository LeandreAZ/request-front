import { Link, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import RankingTable from "../components/RankingTable";
import { useRanking } from "../hunts/useRanking";

export default function RankingPage() {
  const { huntId = "" } = useParams();
  const { result, retry } = useRanking(huntId);
  const huntLabel = result.status === "ready" ? result.huntLabel : null;

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Classement" }]}
        caption={huntLabel ?? `Chasse n°${huntId}`}
        title="Classement"
      >
        <p>Compare ton temps avec celui des autres chasseurs. Le plus rapide l'emporte !</p>
      </PageBanner>

      <section className="page">
        {result.status === "loading" && (
          <p className="ranking__message" role="status">
            Chargement du classement…
          </p>
        )}
        {result.status === "error" && (
          <div className="ranking__message" role="alert">
            <p>Impossible de charger le classement. Vérifiez votre connexion puis réessayez.</p>
            <button type="button" className="button" onClick={retry}>
              Réessayer
            </button>
          </div>
        )}
        {result.status === "ready" && <RankingTable entries={result.entries} />}

        <Link to="/hunts" className="button ranking__back">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
