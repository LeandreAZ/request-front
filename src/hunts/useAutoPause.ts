import { useCallback, useEffect, useRef } from "react";
import { useAuth } from "../auth/useAuth";
import { pauseParticipation, resumeParticipation } from "./pauseParticipation";

// Puts the participation on pause while the player is away from the "next riddle" screen,
// and resumes it as soon as they come back. Mount it only between two riddles.
export function useAutoPause(huntId: string) {
  const { authenticatedFetch } = useAuth();
  const isPaused = useRef(false);
  const isLeaving = useRef(false);
  // The requests are sent one after the other, so a quick leave and return cannot reach the server in the wrong order.
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const setPaused = useCallback(
    (paused: boolean) => {
      if (isPaused.current === paused || (paused && isLeaving.current)) return;
      isPaused.current = paused;
      const request = paused ? pauseParticipation : resumeParticipation;
      queue.current = queue.current.then(() => request(authenticatedFetch, huntId)).catch(() => null);
    },
    [authenticatedFetch, huntId],
  );

  useEffect(() => {
    const pause = () => {
      setPaused(true);
    };
    const onVisibilityChange = () => {
      setPaused(document.visibilityState === "hidden");
    };

    // Back on the screen after a pause (React can also unmount and mount again the same screen).
    setPaused(false);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", pause);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", pause);
      // Leaving the screen for another page of the site is also leaving between two riddles.
      pause();
    };
  }, [setPaused]);

  // Called before launching the next riddle: waits for a pending resume, and stops pausing once the riddle starts.
  const beforeNextRiddle = useCallback(async () => {
    isLeaving.current = true;
    await queue.current;
  }, []);

  // Called when the next riddle could not be launched: the player is still between two riddles.
  const stayBetween = useCallback(() => {
    isLeaving.current = false;
  }, []);

  return { beforeNextRiddle, stayBetween };
}
