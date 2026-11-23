import { faLock, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { memberName } from "../hunts/crew";
import type { Hunt } from "../hunts/hunt";
import { useHuntCrews } from "../hunts/useHuntCrews";

// The crews of the hunt, shown to a player without a crew.
// Read only for now: creating and joining a crew come in the next tickets.
export default function CrewList({ hunt }: { hunt: Hunt }) {
  const { result, retry } = useHuntCrews(String(hunt.id));

  return (
    <section className="crew-room__card" aria-labelledby="hunt-crews-title">
      <h2 id="hunt-crews-title">
        <FontAwesomeIcon icon={faUsers} className="crew-room__icon" /> Les équipes de la chasse
      </h2>
      <p>Tu n'as pas encore d'équipe pour cette chasse. Voici les équipes déjà formées.</p>
      {result.status === "loading" && (
        <p className="hunts__message" role="status">
          Chargement des équipes…
        </p>
      )}
      {result.status === "error" && (
        <div className="hunts__message" role="alert">
          <p>Impossible de charger les équipes. Vérifie ta connexion puis réessaie.</p>
          <button type="button" className="button" onClick={retry}>
            Réessayer
          </button>
        </div>
      )}
      {result.status === "ready" && result.crews.length === 0 && <p className="crew-room__empty">Aucune équipe n'a encore été créée.</p>}
      {result.status === "ready" && result.crews.length > 0 && (
        <ul className="crew-room__list">
          {result.crews.map((crew) => (
            <li key={crew.id} className="crew-room__item">
              <div className="crew-room__item-head">
                <strong>{crew.label}</strong>
                {crew.isLocked ? (
                  <span className="crew-room__tag crew-room__tag--locked">
                    <FontAwesomeIcon icon={faLock} /> Verrouillée
                  </span>
                ) : (
                  <span className="crew-room__tag">{crew.placesLeft === 0 ? "Complète" : `${String(crew.placesLeft)} place(s) libre(s)`}</span>
                )}
              </div>
              <p className="crew-room__item-members">{crew.members.map(memberName).join(", ")}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
