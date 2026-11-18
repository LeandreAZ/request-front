import { faStopwatch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { formatPlayTime } from "../profile/profile";

const TICK_MS = 1000;

interface RiddleTimerProps {
  // Seconds already played, penalties included, when this component appears. The page remounts it with a new key when the server sends new numbers.
  baseSeconds: number;
}

// Shown only while the clock runs. It counts from the server's figure and the browser clock: closing the tab does not matter, the next load starts from the server again.
export default function RiddleTimer({ baseSeconds }: RiddleTimerProps) {
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(startedAt);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, TICK_MS);
    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const seconds = baseSeconds + Math.floor((now - startedAt) / TICK_MS);

  return (
    <p className="riddle-timer" role="timer" aria-label="Temps écoulé, malus compris">
      <FontAwesomeIcon icon={faStopwatch} aria-hidden="true" /> {formatPlayTime(seconds)}
    </p>
  );
}
