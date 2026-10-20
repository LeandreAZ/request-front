import PageBanner from "../components/PageBanner";

export default function HomePage() {
  return (
    <PageBanner breadcrumb={[{ label: "Accueil" }]} caption="Re'Quest" title="Bienvenue sur Re'Quest">
      <p>Explore ton campus, traque l'énigme, décroche le trésor.</p>
    </PageBanner>
  );
}
