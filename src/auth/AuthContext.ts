import { createContext } from "react";
import type { TokenPayload } from "./decodeToken";

export interface AuthContextValue {
  isAuthenticated: boolean;
  payload: TokenPayload | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
