import PageBanner from "../components/PageBanner";

export default function ProfilePage() {
  return (
    <>
      <PageBanner breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Mon profil" }]} caption="Compte" title="Mon profil" />
      <section className="page profile" />
    </>
  );
}
