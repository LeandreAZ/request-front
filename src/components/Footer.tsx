import { Link } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="footer">
      <div className="footer__columns">
        <div className="footer__brand">
          <p className="logo">Re'Quest</p>
          <p>Des chasses au trésor pour découvrir le campus en résolvant des énigmes.</p>
        </div>

        <nav className="footer__column" aria-labelledby="footer-browse">
          <h2 id="footer-browse">Naviguer</h2>
          <Link to="/">Page d'accueil</Link>
          <Link to="/how-it-works">Comment ça marche</Link>
          <Link to="/hunts">Liste des chasses</Link>
        </nav>

        <nav className="footer__column" aria-labelledby="footer-account">
          <h2 id="footer-account">Compte</h2>
          {isAuthenticated ? (
            <Link to="/profile">Mon profil</Link>
          ) : (
            <>
              <Link to="/login">Se connecter</Link>
              <Link to="/register">S'inscrire</Link>
            </>
          )}
        </nav>

        <nav className="footer__column" aria-labelledby="footer-university">
          <h2 id="footer-university">Université</h2>
          <a href="https://example.invalid">Université de Reims Champagne-Ardenne</a>
        </nav>
      </div>

      <div className="footer__bottom">
        <p>© 2026 Re'Quest, fait avec 🥂 à Reims</p>
        <p>Projet universitaire, non affilié aux maisons de Champagne</p>
      </div>
    </footer>
  );
}
