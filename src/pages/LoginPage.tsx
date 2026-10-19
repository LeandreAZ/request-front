import { type SyntheticEvent, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { InvalidCredentialsError } from "../auth/AuthContext";
import { useAuth } from "../auth/useAuth";

const REGISTERED_NOTICE = "Compte créé, vous pouvez vous connecter";

function loginErrorMessage(caught: unknown): string {
  if (caught instanceof InvalidCredentialsError) return "Adresse e-mail ou mot de passe incorrect.";
  if (caught instanceof TypeError) return "Impossible de joindre le serveur. Réessayez plus tard.";
  return "Le serveur rencontre un problème. Réessayez plus tard.";
}

// Only internal paths are accepted, so the link cannot send the player to another site.
function safeRedirect(target: string | null): string {
  if (target === null || !target.startsWith("/") || target.startsWith("//") || target.startsWith("/\\")) {
    return "/";
  }
  return target;
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await login(email, password);
    } catch (caught) {
      setError(loginErrorMessage(caught));
      return;
    } finally {
      setIsLoading(false);
    }

    await navigate(safeRedirect(searchParams.get("redirect")), { replace: true });
  }

  function handleSubmitEvent(event: SyntheticEvent<HTMLFormElement>) {
    handleSubmit(event).catch(() => {
      setError("Une erreur inattendue est survenue.");
    });
  }

  return (
    <section className="auth-page">
      <h1>Connexion</h1>

      {searchParams.get("created") === "1" && (
        <p className="auth-form__notice" role="status">
          {REGISTERED_NOTICE}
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

        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
          }}
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Connexion…" : "Se connecter"}
        </button>
      </form>

      <p className="auth-page__switch">
        Pas encore de compte ? <Link to="/register">Créer un compte</Link>
      </p>
    </section>
  );
}
