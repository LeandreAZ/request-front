import { faCrown, faLock, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "../auth/useAuth";
import { type CrewView, isFounder, memberName } from "../hunts/crew";
import type { Hunt } from "../hunts/hunt";
import CrewCode from "./CrewCode";
import HuntStartForm from "./HuntStartForm";

const LOCK_WARNING = "Dès qu'un membre commence la chasse, l'équipe est verrouillée : plus personne ne pourra la rejoindre ni la quitter.";

function LockedNotice() {
  return (
    <p className="crew-room__locked" role="status">
      <FontAwesomeIcon icon={faLock} /> Équipe verrouillée : un membre a déjà commencé la chasse, plus personne ne peut la rejoindre ni la quitter.
    </p>
  );
}

// The crew of the player, with its members and the places left.
export default function CrewCard({ crew, hunt }: { crew: CrewView; hunt: Hunt }) {
  const { user } = useAuth();
  const maxMembers = hunt.nbMaxParticipants ?? crew.members.length + crew.placesLeft;

  return (
    <article className="crew-room__card crew-room__card--mine">
      <p className="crew-room__caption">Ton équipe</p>
      <h2>
        <FontAwesomeIcon icon={faUsers} className="crew-room__icon" /> {crew.label}
      </h2>
      {crew.isLocked && <LockedNotice />}
      <p className="crew-room__places">
        {crew.members.length} / {maxMembers} joueurs, {crew.placesLeft === 0 ? "équipe complète" : `${String(crew.placesLeft)} place(s) libre(s)`}
      </p>
      {typeof crew.code === "string" && <CrewCode code={crew.code} />}
      <ul className="crew-room__members">
        {crew.members.map((member) => (
          <li key={member.id} className="crew-room__member">
            <span>{memberName(member)}</span>
            {member.id === user?.id && <span className="crew-room__me"> (toi)</span>}
            {isFounder(crew, member) && (
              <span className="crew-room__founder">
                <FontAwesomeIcon icon={faCrown} /> Fondateur
              </span>
            )}
          </li>
        ))}
      </ul>
      <HuntStartForm hunt={hunt} startLabel="Commencer la chasse" warning={crew.isLocked ? null : LOCK_WARNING} />
    </article>
  );
}
