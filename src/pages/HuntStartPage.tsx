import { Link, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";

// Entry point of the "Rejoindre" button. The confirmation step (location, start of the timer) comes with its own ticket.
export default function HuntStartPage() {
  const { huntId } = useParams();

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Rejoindre" }]}
        caption={`Chasse n°${huntId ?? ""}`}
        title="Rejoindre la chasse"
      >
        <p>La confirmation avant le départ arrive bientôt.</p>
      </PageBanner>
      <section className="page">
        <Link to="/hunts" className="button">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
