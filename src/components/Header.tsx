import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function Header() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/")?.catch(() => null);
  }

  return (
    <header className="header">
      <span className="logo">Re'Quest</span>
      <nav className="nav">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/hunts">Chasses</NavLink>
      </nav>
      <div className="session">
        {isAuthenticated ? (
          <>
            {user && <span className="session__name">{user.firstName}</span>}
            <button type="button" className="session__logout" onClick={handleLogout}>
              Déconnexion
            </button>
          </>
        ) : (
          <Link to="/login">Se connecter</Link>
        )}
      </div>
    </header>
  );
}
