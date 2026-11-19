import { useEffect, useEffectEvent, useState } from "react";
import { LOCATION_MESSAGES, LocationError, requestPosition } from "../hunts/geolocation";
import type { Answer, AnswerResult } from "../hunts/riddle";

interface GpsAnswerProps {
  send: (answer: Answer) => Promise<AnswerResult | null>;
}

// Time between two checks while the player walks to the place.
const CHECK_INTERVAL_MS = 10_000;

export default function GpsAnswer({ send }: GpsAnswerProps) {
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkPosition = useEffectEvent(async () => {
    if (isChecking) {
      return;
    }

    setIsChecking(true);
    try {
      const { coords } = await requestPosition();
      setLocationError(null);
      await send({ latitude: coords.latitude, longitude: coords.longitude });
    } catch (caught) {
      if (caught instanceof LocationError) {
        setLocationError(LOCATION_MESSAGES[caught.reason]);
      }
    } finally {
      setIsChecking(false);
    }
  });

  useEffect(() => {
    checkPosition().catch(() => null);
    const interval = setInterval(() => {
      checkPosition().catch(() => null);
    }, CHECK_INTERVAL_MS);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="riddle-answer__form">
      <p className="riddle-answer__hint">Rends-toi sur le lieu... L'énigme sera validée automatiquement dès lors ton arrivée sur les lieux.</p>

      {locationError !== null && (
        <p className="riddle-answer__error" role="alert">
          {locationError}
        </p>
      )}
    </div>
  );
}
