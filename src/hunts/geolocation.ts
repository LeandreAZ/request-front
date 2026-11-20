// Why the browser could not give the position: each reason gets its own message for the player.
export type LocationFailure = "denied" | "unavailable" | "unsupported";

export class LocationError extends Error {
  public readonly reason: LocationFailure;

  public constructor(reason: LocationFailure) {
    super(`Localisation impossible (${reason})`);
    this.reason = reason;
  }
}

export const LOCATION_MESSAGES: Record<LocationFailure, string> = {
  denied: "Tu as refusé la localisation. Elle est obligatoire pour jouer.",
  unavailable: "Ta position n'a pas pu être trouvée. Vérifie que la localisation de ton appareil est activée.",
  unsupported: "Ton navigateur ne permet pas la localisation.",
};

const LOCATION_TIMEOUT_MS = 15_000;

// Asks the browser for the position. The browser shows its own permission prompt the first time.
export function requestPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new LocationError("unsupported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      resolve,
      (error) => {
        reject(new LocationError(error.code === error.PERMISSION_DENIED ? "denied" : "unavailable"));
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: LOCATION_TIMEOUT_MS },
    );
  });
}
