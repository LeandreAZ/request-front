import { useAuth } from "../auth/useAuth";
import PageBanner from "../components/PageBanner";
import ProfileForm from "../components/ProfileForm";
import ProfileHunts from "../components/ProfileHunts";
import ProfileIdentity from "../components/ProfileIdentity";

export default function ProfilePage() {
  const { payload, user } = useAuth();

  return (
    <>
      <PageBanner breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Mon profil" }]} caption="Compte" title="Mon profil" />

      <section className="page profile">
        {user === null ? (
          <p className="profile-card__message" role="status">
            Chargement du profil…
          </p>
        ) : (
          <>
            <ProfileIdentity roles={payload?.roles ?? []} user={user} />
            <div className="profile__columns">
              <ProfileForm user={user} />
              <ProfileHunts />
            </div>
          </>
        )}
      </section>
    </>
  );
}
