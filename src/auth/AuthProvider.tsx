import { type ReactNode, useCallback, useMemo, useRef, useState } from "react";
import { AuthContext, InvalidCredentialsError } from "./AuthContext";
import { decodeToken, isExpired, type TokenPayload } from "./decodeToken";
import { invalidateRefreshToken, type TokensResponse, toSession } from "./sessionApi";
import { clearSession, readSession, saveSession, type Session } from "./tokenStorage";
import { useCurrentUser } from "./useCurrentUser";
import { useRenewingFetch } from "./useRenewingFetch";

const API_URL = import.meta.env.VITE_API_URL;

// An expired JWT is kept when it can be renewed: the first request renews it instead of logging out.
function readStoredSession(): Session | null {
  const session = readSession();
  if (session === null) {
    return null;
  }

  const payload = decodeToken(session.token);
  const canBeRenewed = session.refreshToken !== null;
  if (payload === null || (isExpired(payload) && !canBeRenewed)) {
    clearSession();
    return null;
  }

  return session;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [initialSession] = useState(readStoredSession);
  const sessionRef = useRef<Session | null>(initialSession);
  const [payload, setPayload] = useState<TokenPayload | null>(initialSession ? decodeToken(initialSession.token) : null);

  const startSession = useCallback((session: Session) => {
    sessionRef.current = session;
    saveSession(session);
    setPayload(decodeToken(session.token));
  }, []);

  const logout = useCallback(() => {
    const refreshToken = sessionRef.current?.refreshToken ?? null;
    if (refreshToken !== null) {
      invalidateRefreshToken(refreshToken);
    }

    sessionRef.current = null;
    clearSession();
    setPayload(null);
  }, []);

  const login = useCallback(
    async (email: string, password: string, remember: boolean) => {
      const response = await fetch(`${API_URL}/api/login`, {
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      if (response.status === 401) {
        throw new InvalidCredentialsError("Identifiants invalides");
      }
      if (!response.ok) {
        throw new Error(`Erreur serveur (${String(response.status)})`);
      }

      startSession(toSession((await response.json()) as TokensResponse, remember));
    },
    [startSession],
  );

  const authenticatedFetch = useRenewingFetch({ logout, sessionRef, startSession });
  const [user, setUser] = useCurrentUser(payload, authenticatedFetch);

  const value = useMemo(
    () => ({ authenticatedFetch, isAuthenticated: payload !== null, login, logout, payload, updateUser: setUser, user }),
    [payload, user, login, logout, authenticatedFetch, setUser],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
