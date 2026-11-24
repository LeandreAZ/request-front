const TOKEN_KEY = "request_token";
const REFRESH_TOKEN_KEY = "request_refresh_token";

export interface Session {
  refreshToken: string | null;
  remember: boolean;
  token: string;
}

function readFrom(storage: Storage, remember: boolean): Session | null {
  const token = storage.getItem(TOKEN_KEY);
  if (token === null) {
    return null;
  }

  return { refreshToken: storage.getItem(REFRESH_TOKEN_KEY), remember, token };
}

export function clearSession() {
  for (const storage of [localStorage, sessionStorage]) {
    storage.removeItem(TOKEN_KEY);
    storage.removeItem(REFRESH_TOKEN_KEY);
  }
}

export function readSession(): Session | null {
  return readFrom(localStorage, true) ?? readFrom(sessionStorage, false);
}

export function saveSession(session: Session) {
  clearSession();
  const storage = session.remember ? localStorage : sessionStorage;
  storage.setItem(TOKEN_KEY, session.token);
  if (session.refreshToken !== null) {
    storage.setItem(REFRESH_TOKEN_KEY, session.refreshToken);
  }
}
