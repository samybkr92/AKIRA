/**
 * Small fetch wrapper for /api. Merchant calls carry the Neon Auth JWT; public storefront calls don't.
 * Errors come back as Error objects with `.status` and `.code` (the API's `error` field).
 */
let tokenCache = { value: null, at: 0 };

export async function authToken(force = false) {
  // The JWT lives 15 minutes; asking again every 5 keeps it fresh without a request per call.
  if (!force && tokenCache.value && Date.now() - tokenCache.at < 5 * 60 * 1000) return tokenCache.value;
  const { getToken } = await import('./auth');
  const value = await getToken();
  tokenCache = { value, at: Date.now() };
  return value;
}

export const cachedToken = () => tokenCache.value;
export const clearToken = () => { tokenCache = { value: null, at: 0 }; };

export async function api(path, { method = 'GET', body, auth = true, keepalive = false, signal } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const send = async (force) => {
    if (auth) {
      const t = await authToken(force);
      if (!t) { const e = new Error('Not signed in'); e.status = 401; e.code = 'unauthenticated'; throw e; }
      headers.Authorization = `Bearer ${t}`;
    }
    return fetch(`/api/${path.replace(/^\//, '')}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), keepalive, signal });
  };
  let res = await send(false);
  if (res.status === 401 && auth) res = await send(true); // token expired between two refreshes
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  if (!res.ok) {
    const e = new Error(data?.message || data?.error || `HTTP ${res.status}`);
    e.status = res.status;
    e.code = data?.error || '';
    throw e;
  }
  return data;
}

/** True when the browser has signed in before: only then is the auth client loaded on start. */
export const LIVE_HINT = 'akira_live';
export const hasLiveHint = () => { try { return localStorage.getItem(LIVE_HINT) === '1'; } catch { return false; } };
export const setLiveHint = (on) => { try { if (on) localStorage.setItem(LIVE_HINT, '1'); else localStorage.removeItem(LIVE_HINT); } catch { /* private mode */ } };
