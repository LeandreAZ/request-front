import type { ParticipationStatus } from "../profile/profile";

export type RiddleType = "gps" | "multiple_choice" | "qr_code" | "text";

export interface Choice {
  id: number;
  label: string;
}

export interface Riddle {
  // empty unless the riddle is a multiple choice.
  choices: Choice[];
  // false for the riddles that can't be guessed (QR code, GPS for example)
  hasPenalty: boolean;
  id: number;
  locationImage: string | null;
  locationText: string | null;
  // seconds added to the time after a wrong answer, 0 when the riddle has no penalty.
  malus: number;
  title: string;
  type: RiddleType;
}

export type Answer = { answer: string } | { choiceId: number } | { latitude: number; longitude: number };

export interface AnswerResult {
  correct: boolean;
  currentMalus: number;
  currentRiddle: number;
  currentTime: number;
  participationStatus: ParticipationStatus;
  score: number;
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
