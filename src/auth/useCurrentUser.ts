import { useEffect, useState } from "react";
import type { CurrentUser } from "./AuthContext";
import type { TokenPayload } from "./decodeToken";

type AuthenticatedFetch = (path: string, init?: RequestInit) => Promise<Response>;

// The profile of the logged-in player, loaded again each time the token changes.
export function useCurrentUser(payload: TokenPayload | null, authenticatedFetch: AuthenticatedFetch) {
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    let isCurrent = true;
    if (payload !== null) {
      authenticatedFetch("/api/me")
        .then(async (response) => (response.ok ? ((await response.json()) as CurrentUser) : null))
        .then((me) => {
          if (isCurrent) setUser(me);
        })
        .catch(() => {
          if (isCurrent) setUser(null);
        });
    }
    return () => {
      isCurrent = false;
    };
  }, [payload, authenticatedFetch]);

  return [user, setUser] as const;
}
