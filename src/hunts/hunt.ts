export type Difficulty = "easy" | "hard" | "medium";

export interface Hunt {
  available: boolean;
  dateEnd: string;
  dateStart: string;
  description: string | null;
  difficulty: Difficulty;
  duration: number;
  id: number;
  image?: string | null;
  isIndividual?: boolean;
  isPrivate?: boolean;
  label: string;
  // Max players per crew, only meaningful for a team hunt (isIndividual false).
  nbMaxParticipants?: number;
  riddleCount?: number;
}

// A hunt is solo unless the API says it is played in crews.
export function isTeamHunt(hunt: Hunt): boolean {
  return hunt.isIndividual === false;
}

export function playModeLabel(hunt: Hunt): string {
  if (!isTeamHunt(hunt)) {
    return "Solo";
  }
  if (typeof hunt.nbMaxParticipants !== "number") {
    return "Équipe";
  }
  return `Équipe (max ${String(hunt.nbMaxParticipants)} joueurs)`;
}

// "upcoming": listed but greyed until it opens; "closed": hidden, the player could not finish it in time.
export type HuntState = "closed" | "open" | "upcoming";

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: "Facile",
  hard: "Expert",
  medium: "Intermédiaire",
};

const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;

export function huntState(hunt: Hunt, now: number): HuntState {
  if (!hunt.available) return "closed";
  if (now < Date.parse(hunt.dateStart)) return "upcoming";
  if (now + hunt.duration * MS_PER_SECOND > Date.parse(hunt.dateEnd)) return "closed";
  return "open";
}

export function formatDuration(seconds: number): string {
  const minutes = Math.round(seconds / SECONDS_PER_MINUTE);
  if (minutes < MINUTES_PER_HOUR) return `~${String(minutes)} min`;
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const rest = minutes % MINUTES_PER_HOUR;
  return `~${String(hours)}h${rest === 0 ? "" : String(rest).padStart(2, "0")}`;
}

export function formatOpeningDate(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(new Date(date));
}
