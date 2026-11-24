import type { Session } from "./tokenStorage";

const API_URL = import.meta.env.VITE_API_URL;
const JSON_HEADERS = { "Content-Type": "application/json" };
const REFRESH_TOKEN_FIELD = "refresh_token";

export interface TokensResponse {
  refresh_token?: string;
  token: string;
}

function refreshTokenBody(refreshToken: string): string {
  return JSON.stringify({ [REFRESH_TOKEN_FIELD]: refreshToken });
}

export function toSession(tokens: TokensResponse, remember: boolean): Session {
  return { refreshToken: tokens.refresh_token ?? null, remember, token: tokens.token };
}

// A new JWT and a new refresh token, or null when the refresh token is missing, expired or already used.
export async function requestRenewedSession(session: Session | null): Promise<Session | null> {
  const refreshToken = session?.refreshToken ?? null;
  if (session === null || refreshToken === null) {
    return null;
  }

  const response = await fetch(`${API_URL}/api/token/refresh`, {
    body: refreshTokenBody(refreshToken),
    headers: JSON_HEADERS,
    method: "POST",
  });
  if (!response.ok) {
    return null;
  }

  return toSession((await response.json()) as TokensResponse, session.remember);
}

export function invalidateRefreshToken(refreshToken: string) {
  fetch(`${API_URL}/api/token/invalidate`, {
    body: refreshTokenBody(refreshToken),
    headers: JSON_HEADERS,
    method: "POST",
  }).catch(() => null);
}
