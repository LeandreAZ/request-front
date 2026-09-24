import { NavLink } from "react-router-dom";

export default function Header() {
    return (
        <header className="header">
            <span className="logo">Re'Quest</span>
            <nav className="nav">
                <NavLink to="/">Accueil</NavLink>
                <NavLink to="/hunts">Chasses</NavLink>
            </nav>
        </header>
    );
}