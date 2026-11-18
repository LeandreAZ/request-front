import type { ParticipationStatus } from "../profile/profile";

export type RiddleType = "gps" | "multiple_choice" | "qr_code" | "text";

export interface Riddle {
  id: number;
  locationImage: string | null;
  locationText: string | null;
  title: string;
  type: RiddleType;
}

export interface HuntParticipation {
  currentMalus: number;
  currentRiddle: number;
  currentTime: number;
  elapsedTime: number;
  participationStatus: ParticipationStatus;
  riddleRunning: boolean;
  score: number;
}

export interface Snapshot {
  currentMalus: number;
  currentRiddle: number;
  elapsedTime: number;
}

export function riddleTypeLabel(type: RiddleType): string {
  switch (type) {
    case "gps":
      return "GPS";
    case "multiple_choice":
      return "QCM";
    case "qr_code":
      return "QR code";
    default:
      return "Texte";
  }
}
