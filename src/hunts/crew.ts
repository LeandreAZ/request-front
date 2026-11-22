export interface CrewMember {
  firstName: string;
  id: number;
  lastName: string;
}

// A crew as the API shows it to the current player.
export interface CrewView {
  // Only sent to the members of the crew, once the back exposes it.
  code?: string | null;
  founder: CrewMember;
  id: number;
  isFounder: boolean;
  // Locked as soon as one member started the hunt: nobody can join, leave or edit it anymore.
  isLocked: boolean;
  label: string;
  members: CrewMember[];
  placesLeft: number;
}

// The lowest crew score wins.
export interface CrewLeaderboardEntry {
  crewId: number;
  crewScore: number;
  finishedMembers: number;
  label: string;
  members: number;
  rank: number;
}

export function isFounder(crew: CrewView, member: CrewMember): boolean {
  return crew.founder.id === member.id;
}

export function memberName(member: CrewMember): string {
  return `${member.firstName} ${member.lastName}`;
}
