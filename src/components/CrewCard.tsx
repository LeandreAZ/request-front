import { faCrown, faLock, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "../auth/useAuth";
import { type CrewView, isFounder, memberName } from "../hunts/crew";
import type { Hunt } from "../hunts/hunt";
import { useCrewActions } from "../hunts/useCrewActions";
import ConfirmButton from "./ConfirmButton";
import CrewSettings from "./CrewSettings";

function LockedNotice() {
  return (
    <p className="crew-room__locked" role="status">
      <FontAwesomeIcon icon={faLock} /> Équipe verrouillée : un membre a déjà commencé la chasse, plus personne ne peut la rejoindre ni la quitter.
    </p>
  );
}

// meme regles que le back : seul on supprime l'équipe, fondateur on passe le role a quelqu'un au pif
function leaveMessage(crew: CrewView): string {
  if (crew.members.length <= 1) return "Tu es seul dans l'équipe, elle sera supprimée. Tu veux vraiment la quitter ?";
  if (crew.isFounder) return "Un autre membre sera nommé fondateur au hasard. Tu veux vraiment quitter l'équipe ?";
  return "Tu pourras rejoindre une autre équipe ensuite. Tu veux vraiment quitter celle-ci ?";
}

// The crew of the player, with its members and the places left.
export default function CrewCard({ crew, hunt, onChange }: { crew: CrewView; hunt: Hunt; onChange: () => void }) {
  const { user } = useAuth();
  const { changeCode, error, isPending, leave, rename } = useCrewActions(String(hunt.id), onChange);
  const maxMembers = hunt.nbMaxParticipants ?? crew.members.length + crew.placesLeft;

  return (
    <article className="crew-room__card crew-room__card--mine">
      <p className="crew-room__caption">Ton équipe</p>
      <h2>
        <FontAwesomeIcon icon={faUsers} className="crew-room__icon" /> {crew.label}
      </h2>
      {crew.isLocked && <LockedNotice />}
      {error !== null && (
        <p className="crew-room__error" role="alert">
          {error}
        </p>
      )}
      <p className="crew-room__places">
        {crew.members.length} / {maxMembers} joueurs, {crew.placesLeft === 0 ? "équipe complète" : `${String(crew.placesLeft)} place(s) libre(s)`}
      </p>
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
      {crew.isFounder && <CrewSettings crew={crew} isPending={isPending} onChangeCode={changeCode} onRename={rename} />}
      <div className="crew-room__actions">
        <ConfirmButton confirmLabel="Quitter" disabled={isPending} message={leaveMessage(crew)} onConfirm={leave}>
          Quitter l'équipe
        </ConfirmButton>
      </div>
    </article>
  );
}
