import { createContext } from "react";
import type { TokenPayload } from "./decodeToken";

export interface AuthContextValue {
  isAuthenticated: boolean;
  payload: TokenPayload | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  authenticatedFetch: (path: string, init?: RequestInit) => Promise<Response>;
}

// Thrown only when the server refuses the credentials, so a server failure is not reported as a wrong password.
export class InvalidCredentialsError extends Error {}

export const AuthContext = createContext<AuthContextValue | null>(null);
