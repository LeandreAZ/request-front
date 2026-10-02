import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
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

  const login = useCallback(async (email: string, password: string) => {
    const response = await fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      throw new Error("Identifiants invalides");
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
  }, []);

  const value = useMemo(() => ({ isAuthenticated: payload !== null, payload, login, logout }), [payload, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
