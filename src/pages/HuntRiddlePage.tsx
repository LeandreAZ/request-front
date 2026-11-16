import { Link, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Landing page once the hunt is started. The riddle itself and its timer come with their own ticket.
export default function HuntRiddlePage() {
  const { huntId } = useParams();

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Énigme en cours" }]}
        caption={`Chasse n°${huntId ?? ""}`}
        title="La chasse est lancée"
      >
        <p>L'affichage de l'énigme arrive bientôt.</p>
      </PageBanner>
      <section className="page">
        <Link to="/hunts" className="button">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
