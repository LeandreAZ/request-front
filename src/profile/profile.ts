export type ParticipationStatus = "finished" | "in_progress" | "paused";

export interface PlayedHunt {
  id: number;
  label: string;
  riddleCount: number;
}

export interface Participation {
  crewId?: number | null;
  crewLabel?: string | null;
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

const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;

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
export function formatPlayTime(seconds: number): string {
  const hours = Math.floor(seconds / SECONDS_PER_HOUR);
  const minutes = String(Math.floor((seconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE)).padStart(2, "0");
  const rest = String(seconds % SECONDS_PER_MINUTE).padStart(2, "0");
  return hours > 0 ? `${String(hours)}:${minutes}:${rest}` : `${minutes}:${rest}`;
}

export function statusLabel(participation: Participation): string {
  const progress = `énigme ${String(participation.currentRiddle)}/${String(participation.hunt.riddleCount)}`;
  if (participation.participationStatus === "finished") return "Terminée";
  if (participation.participationStatus === "paused") return `En pause, ${progress}`;
  return `En cours, ${progress}`;
}
