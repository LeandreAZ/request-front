import type { CurrentUser } from "../auth/AuthContext";
import { useProfileForm } from "../profile/useProfileForm";
import PasswordField from "./PasswordField";
import PasswordRules from "./PasswordRules";
import TextField from "./TextField";
function passwordDescription(hasError: boolean, hasRules: boolean): string {
  return [hasError ? "plainPassword-error" : "", hasRules ? "password-rules" : ""].filter(Boolean).join(" ");
}

export default function ProfileForm({ user }: { user: CurrentUser }) {
  const { changeField, errors, form, isSaved, isSaving, isUnchanged, submit } = useProfileForm(user);
  const passwordError = errors.fields.plainPassword;

  return (
    <section className="profile-card" aria-labelledby="profile-form-title">
      <h2 id="profile-form-title">Informations du compte</h2>

      <form className="auth-form profile-form" onSubmit={submit}>
        {isSaved && (
          <p className="auth-form__notice" role="status">
            Vos informations ont bien été mises à jour.
          </p>
        )}
        {errors.form !== null && (
          <p className="auth-form__error" role="alert">
            {errors.form}
          </p>
        )}

        <div className="profile-form__row">
          <TextField
            autoComplete="given-name"
            error={errors.fields.firstName}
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
            error={errors.fields.lastName}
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
          error={errors.fields.email}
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
          describedBy={passwordDescription(passwordError !== null, form.plainPassword !== "")}
          id="plainPassword"
          invalid={passwordError !== null}
          label="Nouveau mot de passe"
          onChange={(value) => {
            changeField("plainPassword", value);
          }}
          placeholder="Laisser vide pour ne pas changer"
          required={false}
          value={form.plainPassword}
        />
        {passwordError !== null && (
          <p className="auth-form__field-error" id="plainPassword-error" role="alert">
            {passwordError}
          </p>
        )}
        {form.plainPassword !== "" && <PasswordRules id="password-rules" password={form.plainPassword} />}

        <button type="submit" disabled={isSaving || isUnchanged}>
          {isSaving ? "Enregistrement…" : "Enregistrer les modifications"}
        </button>
      </form>
    </section>
  );
}
