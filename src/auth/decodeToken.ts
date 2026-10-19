export interface TokenPayload {
  username: string;
  roles: string[];
  iat: number;
  exp: number;
}

export function decodeToken(token: string): TokenPayload | null {
  try {
    const [, part] = token.split(".");
    const base64 = part.replace(/-/gu, "+").replace(/_/gu, "/");
    return JSON.parse(atob(base64)) as TokenPayload;
  } catch {
    return null;
  }
}

export function isExpired(payload: TokenPayload): boolean {
  return payload.exp * 1000 <= Date.now();
}
