import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import type { CurrentUser } from "../auth/AuthContext";
import { useAuth } from "../auth/useAuth";
import Dropdown from "./Dropdown";

function initials(user: CurrentUser): string {
  return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
}

function SessionMenu() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <span className="session session--guest">
        <Link to="/login">Se connecter</Link> / <Link to="/register">S'inscrire</Link>
      </span>
    );
  }

  function handleLogout() {
    logout();
    navigate("/")?.catch(() => null);
  }

  const label = user ? (
    <>
      <span className="avatar" aria-hidden="true">
        {initials(user)}
      </span>
      {user.firstName} {user.lastName.charAt(0)}.
    </>
  ) : (
    "Mon compte"
  );

  return (
    <Dropdown align="end" label={label} toggleClassName="session">
      <li>
        <NavLink to="/profile">Mon profil</NavLink>
      </li>
      <li>
        <button type="button" onClick={handleLogout}>
          Déconnexion
        </button>
      </li>
    </Dropdown>
  );
}

export default function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsNavOpen(false);
  }, [pathname]);

  return (
    <header className="header">
      <div className="header__bar">
        <Link to="/" className="logo">
          Re'Quest
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={isNavOpen}
          aria-controls="main-nav"
          onClick={() => {
            setIsNavOpen((current) => !current);
          }}
        >
          Menu
        </button>

        <nav id="main-nav" className={isNavOpen ? "nav nav--open" : "nav"} aria-label="Navigation principale">
          <NavLink to="/" end>
            Page d'accueil
          </NavLink>
          <NavLink to="/how-it-works">Comment ça marche</NavLink>
          <Dropdown label="Chasse" toggleClassName="dropdown__toggle">
            <li>
              <NavLink to="/hunts">Liste des chasses</NavLink>
            </li>
          </Dropdown>
          <SessionMenu />
        </nav>
      </div>
    </header>
  );
}
