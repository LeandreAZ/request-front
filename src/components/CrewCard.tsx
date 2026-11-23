import { faLock, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "../auth/useAuth";
import { canLeave, canManage, type CrewView } from "../hunts/crew";
import type { Hunt } from "../hunts/hunt";
import { useCrewActions } from "../hunts/useCrewActions";
import ConfirmButton from "./ConfirmButton";
import CrewCode from "./CrewCode";
import CrewMembers from "./CrewMembers";
import CrewSettings from "./CrewSettings";
import HuntStartForm from "./HuntStartForm";

const LOCK_WARNING = "Dès qu'un membre lance la chasse, l'équipe est verrouillée : plus personne ne pourra la rejoindre, la quitter ni la modifier.";

function LockedNotice() {
  return (
    <p className="crew-room__locked" role="status">
      <FontAwesomeIcon icon={faLock} /> Équipe verrouillée : un membre a déjà commencé la chasse, plus personne ne peut la rejoindre, la quitter ni la modifier.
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
  const { changeCode, error, isPending, leave, removeMember, rename, transferFounder } = useCrewActions(String(hunt.id), onChange);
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
      {typeof crew.code === "string" && <CrewCode code={crew.code} />}
      <CrewMembers crew={crew} isPending={isPending} onRemove={removeMember} onTransfer={transferFounder} userId={user?.id ?? null} />
      {canManage(crew) && <CrewSettings crew={crew} isPending={isPending} onChangeCode={changeCode} onRename={rename} />}
      {!crew.isFounder && !crew.isLocked && (
        <p className="crew-settings__hint">Seul le fondateur peut renommer l'équipe, changer son code ou gérer les membres.</p>
      )}
      <HuntStartForm hunt={hunt} startLabel="Commencer la chasse" warning={crew.isLocked ? null : LOCK_WARNING} />
      {canLeave(crew) && (
        <div className="crew-room__actions">
          <ConfirmButton confirmLabel="Quitter" disabled={isPending} message={leaveMessage(crew)} onConfirm={leave}>
            Quitter l'équipe
          </ConfirmButton>
        </div>
      )}
    </article>
  );
}
