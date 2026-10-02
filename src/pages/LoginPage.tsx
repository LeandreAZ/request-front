import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className="auth-page">
      <h1>Connexion</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Adresse e-mail</label>
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />

        <label htmlFor="password">Mot de passe</label>
        <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />

        <button type="submit">Se connecter</button>
      </form>
    </section>
  );
}
