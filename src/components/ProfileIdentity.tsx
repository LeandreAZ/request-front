import type { CurrentUser } from "../auth/AuthContext";
import { formatMemberSince, initials, roleLabel } from "../profile/profile";

const API_URL = import.meta.env.VITE_API_URL;

interface ProfileIdentityProps {
  roles: string[];
  user: CurrentUser;
}

function pictureUrl(image: string): string {
  return `${API_URL}/uploads/users/${image}`;
}

export default function ProfileIdentity({ roles, user }: ProfileIdentityProps) {
  return (
    <section className="profile-card profile-identity" aria-label="Carte de profil">
      {user.image ? (
        <img className="profile-identity__avatar" src={pictureUrl(user.image)} alt="" />
      ) : (
        <span className="profile-identity__avatar" aria-hidden="true">
          {initials(user.firstName, user.lastName)}
        </span>
      )}

      <div>
        <h2>
          {user.firstName} {user.lastName}
        </h2>
        <p className="profile-identity__email">{user.email}</p>
        <p className="profile-identity__since">Membre depuis {formatMemberSince(user.createdAt)}</p>
        <span className="profile-identity__role">{roleLabel(roles)}</span>
      </div>
    </section>
  );
}
