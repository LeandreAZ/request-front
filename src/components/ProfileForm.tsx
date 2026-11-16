import type { CurrentUser } from "../auth/AuthContext";
import { useProfileForm } from "../profile/useProfileForm";
import PasswordField from "./PasswordField";
import TextField from "./TextField";

export default function ProfileForm({ user }: { user: CurrentUser }) {
  const { changeField, form, submit } = useProfileForm(user);

  return (
    <section className="profile-card" aria-labelledby="profile-form-title">
      <h2 id="profile-form-title">Informations du compte</h2>

      <form className="auth-form profile-form" onSubmit={submit}>
        <div className="profile-form__row">
          <TextField
            autoComplete="given-name"
            error={null}
            id="firstName"
            label="Prénom"
            maxLength={255}
            onChange={(value) => {
              changeField("firstName", value);
            }}
            value={form.firstName}
          />
          <TextField
            autoComplete="family-name"
            error={null}
            id="lastName"
            label="Nom"
            maxLength={50}
            onChange={(value) => {
              changeField("lastName", value);
            }}
            value={form.lastName}
          />
        </div>

        <TextField
          autoComplete="email"
          error={null}
          id="email"
          label="Adresse e-mail"
          maxLength={180}
          onChange={(value) => {
            changeField("email", value);
          }}
          type="email"
          value={form.email}
        />

        <PasswordField
          autoComplete="new-password"
          id="plainPassword"
          label="Nouveau mot de passe"
          onChange={(value) => {
            changeField("plainPassword", value);
          }}
          placeholder="Laisser vide pour ne pas changer"
          required={false}
          value={form.plainPassword}
        />

        <button type="submit">Enregistrer les modifications</button>
      </form>
    </section>
  );
}
