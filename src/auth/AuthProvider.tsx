import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AuthContext, type CurrentUser, InvalidCredentialsError } from "./AuthContext";
import { decodeToken, isExpired, type TokenPayload } from "./decodeToken";

const STORAGE_KEY = "request_token";
const API_URL = import.meta.env.VITE_API_URL;

function readStoredToken(): string | null {
  const token = localStorage.getItem(STORAGE_KEY);
  if (token === null) return null;
  const payload = decodeToken(token);
  if (payload === null || isExpired(payload)) {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
  return token;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [initialToken] = useState(readStoredToken);
  const tokenRef = useRef<string | null>(initialToken);
  const [payload, setPayload] = useState<TokenPayload | null>(initialToken ? decodeToken(initialToken) : null);
  const [user, setUser] = useState<CurrentUser | null>(null);

  const login = useCallback(async (email: string, password: string) => {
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
    const { token } = (await response.json()) as { token: string };
    tokenRef.current = token;
    localStorage.setItem(STORAGE_KEY, token);
    setPayload(decodeToken(token));
  }, []);

  const logout = useCallback(() => {
    tokenRef.current = null;
    localStorage.removeItem(STORAGE_KEY);
    setPayload(null);
    setUser(null);
  }, []);

  const authenticatedFetch = useCallback(
    async (path: string, init: RequestInit = {}) => {
      if (tokenRef.current === null) {
        return new Response(null, { status: 401 });
      }
      const headers = new Headers(init.headers);
      headers.set("Authorization", `Bearer ${tokenRef.current}`);
      const response = await fetch(`${API_URL}${path}`, { ...init, headers });
      if (response.status === 401) {
        logout();
      }
      return response;
    },
    [logout],
  );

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

  const value = useMemo(
    () => ({ authenticatedFetch, isAuthenticated: payload !== null, login, logout, payload, updateUser: setUser, user }),
    [payload, user, login, logout, authenticatedFetch],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
