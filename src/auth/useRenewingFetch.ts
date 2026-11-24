import { type RefObject, useCallback, useRef } from "react";
import { requestRenewedSession } from "./sessionApi";
import type { Session } from "./tokenStorage";

const API_URL = import.meta.env.VITE_API_URL;

interface RenewingFetchOptions {
  logout: () => void;
  sessionRef: RefObject<Session | null>;
  startSession: (session: Session) => void;
}

// fetch with the JWT; on a 401 the JWT is renewed once with the refresh token and the request is sent again.
export function useRenewingFetch({ logout, sessionRef, startSession }: RenewingFetchOptions) {
  const renewalRef = useRef<Promise<boolean> | null>(null);

  // Requests that fail at the same time share one renewal: a refresh token only works once.
  const renew = useCallback(async () => {
    renewalRef.current ??= requestRenewedSession(sessionRef.current)
      .catch(() => null)
      .then((renewed) => {
        if (renewed === null) {
          logout();
          return false;
        }

        startSession(renewed);
        return true;
      })
      .finally(() => {
        renewalRef.current = null;
      });

    return renewalRef.current;
  }, [logout, sessionRef, startSession]);

  return useCallback(
    async (path: string, init: RequestInit = {}) => {
      const send = async () => {
        const headers = new Headers(init.headers);
        headers.set("Authorization", `Bearer ${sessionRef.current?.token ?? ""}`);
        return fetch(`${API_URL}${path}`, { ...init, headers });
      };

      if (sessionRef.current === null) {
        return new Response(null, { status: 401 });
      }

      const response = await send();
      if (response.status !== 401) {
        return response;
      }

      const isRenewed = await renew();
      return isRenewed ? send() : response;
    },
    [renew, sessionRef],
  );
}
