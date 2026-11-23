import { faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { DIFFICULTY_LABELS, formatDuration, formatOpeningDate, playModeLabel } from "../hunts/hunt";
import type { ListedHunt } from "../hunts/useHunts";

const API_URL = import.meta.env.VITE_API_URL;

// The picture is drawn over the difficulty colour, which stays visible when the hunt has no picture.
function coverStyle(image: string | null | undefined): CSSProperties {
  if (!image) return {};
  return { "--cover": `url("${API_URL}${image}")` } as CSSProperties;
}

export default function HuntCard({ hunt, state }: ListedHunt) {
  const isUpcoming = state === "upcoming";

  return (
    <article className={isUpcoming ? "hunt-card hunt-card--upcoming" : "hunt-card"}>
      <div className={`hunt-card__cover hunt-card__cover--${hunt.difficulty}`} style={coverStyle(hunt.image)}>
        <span className="hunt-card__badge">{DIFFICULTY_LABELS[hunt.difficulty]}</span>
        <span className="hunt-card__badge hunt-card__badge--mode">{playModeLabel(hunt)}</span>
      </div>

      <div className="hunt-card__body">
        <h2>{hunt.label}</h2>
        {hunt.description && <p>{hunt.description}</p>}
        <p className="hunt-card__meta">
          <FontAwesomeIcon icon={faClock} /> Durée estimée {formatDuration(hunt.duration)}
        </p>
      </div>

      <div className="hunt-card__footer">
        {isUpcoming ? (
          <>
            <span>Ouvre le {formatOpeningDate(hunt.dateStart)}</span>
            <button type="button" className="button" disabled>
              Bientôt
            </button>
          </>
        ) : (
          <Link to={`/hunts/${String(hunt.id)}/start`} className="button">
            Détails<span className="visually-hidden"> de la chasse {hunt.label}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
