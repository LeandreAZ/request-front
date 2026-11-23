import { faCrown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { canManage, type CrewMember, type CrewView, isFounder, memberName } from "../hunts/crew";
import ConfirmButton from "./ConfirmButton";

interface CrewMembersProps {
  crew: CrewView;
  isPending: boolean;
  onRemove: (memberId: number) => void;
  onTransfer: (memberId: number) => void;
  userId: number | null;
}

function MemberItem({ crew, isPending, member, onRemove, onTransfer, userId }: CrewMembersProps & { member: CrewMember }) {
  const isMemberFounder = isFounder(crew, member);
  // le fondateur peut pas se retirer lui meme (il doit quitter) ni se donner le role qu'il a deja
  const canManageMember = canManage(crew) && !isMemberFounder;

  return (
    <li className="crew-room__member">
      <span>{memberName(member)}</span>
      {member.id === userId && <span className="crew-room__me"> (toi)</span>}
      {isMemberFounder && (
        <span className="crew-room__founder">
          <FontAwesomeIcon icon={faCrown} /> Fondateur
        </span>
      )}
      {canManageMember && (
        <div className="crew-room__member-actions">
          <ConfirmButton
            confirmLabel="Transférer"
            disabled={isPending}
            message={`Nommer ${memberName(member)} fondateur ? Tu ne pourras plus gérer l'équipe.`}
            onConfirm={() => {
              onTransfer(member.id);
            }}
          >
            Nommer fondateur
          </ConfirmButton>
          <ConfirmButton
            confirmLabel="Retirer"
            disabled={isPending}
            message={`Retirer ${memberName(member)} de l'équipe ?`}
            onConfirm={() => {
              onRemove(member.id);
            }}
          >
            Retirer
          </ConfirmButton>
        </div>
      )}
    </li>
  );
}

export default function CrewMembers(props: CrewMembersProps) {
  return (
    <ul className="crew-room__members">
      {props.crew.members.map((member) => (
        <MemberItem key={member.id} member={member} {...props} />
      ))}
    </ul>
  );
}
