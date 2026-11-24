import { type SyntheticEvent, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { InvalidCredentialsError } from "../auth/AuthContext";
import { useAuth } from "../auth/useAuth";
import PageBanner from "../components/PageBanner";
import PasswordField from "../components/PasswordField";

const REGISTERED_NOTICE = "Compte créé, vous pouvez vous connecter";
const EMAIL_CHANGED_NOTICE = "Adresse e-mail modifiée, reconnectez-vous avec la nouvelle adresse";

function loginErrorMessage(caught: unknown): string {
  if (caught instanceof InvalidCredentialsError) return "Adresse e-mail ou mot de passe incorrect.";
  if (caught instanceof TypeError) return "Impossible de joindre le serveur. Réessayez plus tard.";
  return "Le serveur rencontre un problème. Réessayez plus tard.";
}

export default function LoginPage() {
  const { login } = useAuth();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    // On success the guest-only route sends the player to the requested page.
    try {
      await login(email, password, remember);
    } catch (caught) {
      setError(loginErrorMessage(caught));
      setIsLoading(false);
    }
  }

  function handleSubmitEvent(event: SyntheticEvent<HTMLFormElement>) {
    handleSubmit(event).catch(() => {
      setError("Une erreur inattendue est survenue.");
    });
  }

  return (
    <>
      <PageBanner title="Connexion" />
      <section className="page auth-page">
        {searchParams.get("created") === "1" && (
          <p className="auth-form__notice" role="status">
            {REGISTERED_NOTICE}
          </p>
        )}
        {searchParams.get("email_changed") === "1" && (
          <p className="auth-form__notice" role="status">
            {EMAIL_CHANGED_NOTICE}
          </p>
        )}

        <form className="auth-form" onSubmit={handleSubmitEvent}>
          {error && (
            <p className="auth-form__error" role="alert">
              {error}
            </p>
          )}

          <label htmlFor="email">Adresse e-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />

          <PasswordField autoComplete="current-password" id="password" label="Mot de passe" onChange={setPassword} value={password} />

          <label className="auth-form__remember">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => {
                setRemember(event.target.checked);
              }}
            />
            Se souvenir de moi
          </label>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <p className="auth-page__switch">
          Pas encore de compte ? <Link to="/register">Créer un compte</Link>
        </p>
      </section>
    </>
  );
}
