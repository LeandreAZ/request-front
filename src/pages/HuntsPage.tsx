import PageBanner from "../components/PageBanner";

export default function HuntsPage() {
  return (
    <PageBanner
      breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Chasse" }, { label: "Liste des chasses" }]}
      caption="Chasse au trésor"
      title="Toutes les chasses au trésor"
    />
  );
}
