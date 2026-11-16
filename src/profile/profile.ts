export type ParticipationStatus = "finished" | "in_progress" | "paused";

export interface PlayedHunt {
  id: number;
  label: string;
  riddleCount: number;
}

export interface Participation {
  currentRiddle: number;
  currentTime: number;
  hunt: PlayedHunt;
  participationStatus: ParticipationStatus;
  score: number;
}

const ROLE_LABELS: [string, string][] = [
  ["ROLE_ADMIN", "Administrateur"],
  ["ROLE_DESIGNER", "Concepteur"],
];

export function roleLabel(roles: string[]): string {
  const found = ROLE_LABELS.find(([role]) => roles.includes(role));
  return found ? found[1] : "Participant";
}

export function initials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function formatMemberSince(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(new Date(date));
}

export function statusLabel(participation: Participation): string {
  const progress = `énigme ${String(participation.currentRiddle)}/${String(participation.hunt.riddleCount)}`;
  if (participation.participationStatus === "finished") return "Terminée";
  if (participation.participationStatus === "paused") return `En pause, ${progress}`;
  return `En cours, ${progress}`;
}
