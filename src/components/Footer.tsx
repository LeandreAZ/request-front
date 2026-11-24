import { Link } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

// One line footer, on the model of the Studio footer of the back-end.
export default function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="footer">
      <nav className="footer__inner" aria-label="Pied de page">
        <Link to="/" className="logo footer__logo">
          Re'Quest
        </Link>
        <Link to="/">Accueil</Link>
        <Link to="/hunts">Chasses</Link>
        <Link to="/how-it-works">FAQ</Link>
        {isAuthenticated ? <Link to="/profile">Mon profil</Link> : <Link to="/login">Se connecter</Link>}
        <span className="footer__copyright">&copy; {new Date().getFullYear()} Re'Quest</span>
      </nav>
    </footer>
  );
}
