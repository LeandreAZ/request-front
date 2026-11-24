import { createContext } from "react";
import type { TokenPayload } from "./decodeToken";

export interface CurrentUser {
  createdAt: string;
  email: string;
  firstName: string;
  id: number;
  image: string | null;
  lastName: string;
}

export interface AuthContextValue {
  isAuthenticated: boolean;
  payload: TokenPayload | null;
  user: CurrentUser | null;
  login: (email: string, password: string, remember: boolean) => Promise<void>;
  logout: () => void;
  updateUser: (user: CurrentUser) => void;
  authenticatedFetch: (path: string, init?: RequestInit) => Promise<Response>;
}

// Thrown only when the server refuses the credentials, so a server failure is not reported as a wrong password.
export class InvalidCredentialsError extends Error {}

export const AuthContext = createContext<AuthContextValue | null>(null);
