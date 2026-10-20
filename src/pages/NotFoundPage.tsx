import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";

export default function NotFoundPage() {
  return (
    <>
      <PageBanner breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Page introuvable" }]} title="Page introuvable">
        <p>Cette page n'existe pas ou a été déplacée.</p>
      </PageBanner>
      <section className="page not-found">
        <Link to="/" className="button">
          Retour à l'accueil
        </Link>
      </section>
    </>
  );
}
