import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { formatPlayTime, type Participation, statusLabel } from "../profile/profile";
import { useMyParticipations } from "../profile/useMyParticipations";

function HuntRow({ participation }: { participation: Participation }) {
  const isFinished = participation.participationStatus === "finished";

  return (
    <li className="profile-hunt">
      <div>
        <p className="profile-hunt__title">{participation.hunt.label}</p>
        <span className={`profile-hunt__status profile-hunt__status--${participation.participationStatus}`}>{statusLabel(participation)}</span>
        {participation.crewLabel ? (
          <p className="profile-hunt__crew">
            <FontAwesomeIcon icon={faUsers} /> Équipe{" "}
            <Link to={`/hunts/${String(participation.hunt.id)}/crew`}>
              {participation.crewLabel}
              <span className="visually-hidden"> : ouvrir la salle d'équipe</span>
            </Link>
          </p>
        ) : null}
      </div>
      <dl className="profile-hunt__stats">
        <dt className="visually-hidden">Temps</dt>
        <dd>{isFinished ? formatPlayTime(participation.currentTime) : "–"}</dd>
        <dt className="visually-hidden">Points</dt>
        <dd>{isFinished ? `${String(participation.score)} pts` : "–"}</dd>
      </dl>
    </li>
  );
}

export default function ProfileHunts() {
  const { result, retry } = useMyParticipations();

  return (
    <section className="profile-card" aria-labelledby="profile-hunts-title">
      <h2 id="profile-hunts-title">Mes chasses</h2>

      {result.status === "loading" && (
        <p className="profile-card__message" role="status">
          Chargement de vos chasses…
        </p>
      )}
      {result.status === "error" && (
        <div className="profile-card__message" role="alert">
          <p>Impossible de charger vos chasses.</p>
          <button type="button" className="button" onClick={retry}>
            Réessayer
          </button>
        </div>
      )}
      {result.status === "ready" && result.participations.length === 0 && (
        <div className="profile-card__message">
          <p>Vous ne participez encore à aucune chasse.</p>
          <Link to="/hunts" className="button">
            Découvrir les chasses
          </Link>
        </div>
      )}
      {result.status === "ready" && result.participations.length > 0 && (
        <ul className="profile-hunts">
          {result.participations.map((participation) => (
            <HuntRow key={participation.hunt.id} participation={participation} />
          ))}
        </ul>
      )}
    </section>
  );
}
