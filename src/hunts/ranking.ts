export interface RankingPlayer {
  firstName: string;
  id?: number;
  lastName: string;
}

export interface RankingEntry {
  malus: number;
  player: RankingPlayer;
  rank: number;
  score: number;
  time: number;
}

const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;
const PODIUM_SIZE = 3;

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function formatTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / SECONDS_PER_HOUR);
  const minutes = Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
  const seconds = totalSeconds % SECONDS_PER_MINUTE;
  if (hours > 0) return `${String(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
  if (minutes > 0) return `${String(minutes)}m ${pad(seconds)}s`;
  return `${String(seconds)}s`;
}

export function sortByTime(entries: RankingEntry[]): RankingEntry[] {
  const sorted = [...entries].sort((first, second) => first.time - second.time);
  return sorted.map((entry) => ({ ...entry, rank: sorted.findIndex((other) => other.time === entry.time) + 1 }));
}

export function playerInitials(player: RankingPlayer): string {
  return `${player.firstName.charAt(0)}${player.lastName.charAt(0)}`.toUpperCase();
}

export function isPodium(entry: { rank: number }): boolean {
  return entry.rank <= PODIUM_SIZE;
}

export function rankingRowClassName(entry: { rank: number }, isMe: boolean): string {
  const classes = ["ranking__row"];
  if (isPodium(entry)) classes.push(`ranking__row--podium ranking__row--rank-${String(entry.rank)}`);
  if (isMe) classes.push("ranking__row--me");
  return classes.join(" ");
}

export function isSamePlayer(player: RankingPlayer, user: { firstName: string; lastName: string } | null): boolean {
  return user !== null && player.firstName === user.firstName && player.lastName === user.lastName;
}
