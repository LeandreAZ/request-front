import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { ReactNode } from "react";
import { type Riddle, riddleTypeLabel } from "../hunts/riddle";

const API_URL = import.meta.env.VITE_API_URL;

interface RiddleCardProps {
  children?: ReactNode;
  riddle: Riddle;
}

export default function RiddleCard({ children, riddle }: RiddleCardProps) {
  return (
    <article className="riddle-card">
      <header className="riddle-card__header">
        <FontAwesomeIcon icon={faLocationDot} className="riddle-card__pin" aria-hidden="true" />
        <div>
          <span className="riddle-card__badge">{riddleTypeLabel(riddle.type)}</span>
          <h2 className="riddle-card__title">{riddle.title}</h2>
        </div>
      </header>

      {riddle.locationImage && <img className="riddle-card__image" src={`${API_URL}${riddle.locationImage}`} alt="Lieu de l'énigme" />}
      {riddle.locationText && <p className="riddle-card__statement">{riddle.locationText}</p>}

      {children}
    </article>
  );
}
