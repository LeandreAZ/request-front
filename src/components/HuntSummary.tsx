import { faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { DIFFICULTY_LABELS, formatDuration, type Hunt, playModeLabel } from "../hunts/hunt";

export default function HuntSummary({ hunt }: { hunt: Hunt }) {
  return (
    <article className="hunt-start__summary">
      <div className="hunt-start__badges">
        <span className={`hunt-start__badge hunt-start__badge--${hunt.difficulty}`}>{DIFFICULTY_LABELS[hunt.difficulty]}</span>
        <span className="hunt-start__badge hunt-start__badge--mode">{playModeLabel(hunt)}</span>
      </div>
      <h2>{hunt.label}</h2>
      {hunt.description && <p>{hunt.description}</p>}
      <p className="hunt-start__meta">
        <FontAwesomeIcon icon={faClock} /> Durée estimée {formatDuration(hunt.duration)}
        {hunt.isPrivate && <> · Chasse privée</>}
      </p>
    </article>
  );
}
