import type { ParticipationStatus } from "../profile/profile";

type ApiFetch = (path: string, init?: RequestInit) => Promise<Response>;

function setParticipationStatus(apiFetch: ApiFetch, huntId: string, participationStatus: ParticipationStatus) {
  return apiFetch(`/api/hunts/${encodeURIComponent(huntId)}/participation`, {
    body: JSON.stringify({ participationStatus }),
    headers: { Accept: "application/ld+json", "Content-Type": "application/merge-patch+json" },
    // keepalive lets the request finish even when the tab is closing,
    // unlike sendBeacon it keeps the PATCH method and the Authorization header the server expects.
    keepalive: true,
    method: "PATCH",
  });
}

// The server only accepts the pause between two riddles: during a riddle the timer keeps running.
export function pauseParticipation(apiFetch: ApiFetch, huntId: string) {
  return setParticipationStatus(apiFetch, huntId, "paused");
}

// A paused participation cannot launch the next riddle, so it must be resumed first.
export function resumeParticipation(apiFetch: ApiFetch, huntId: string) {
  return setParticipationStatus(apiFetch, huntId, "in_progress");
}
