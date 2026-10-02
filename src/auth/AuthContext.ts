import { createContext } from "react";
import type { TokenPayload } from "./decodeToken";

export interface AuthContextValue {
  isAuthenticated: boolean;
  payload: TokenPayload | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  authenticatedFetch: (path: string, init?: RequestInit) => Promise<Response>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
