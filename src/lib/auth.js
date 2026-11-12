/**
 * Neon Auth (Better Auth) in the browser. Loaded on demand, so visitors of the public site never
 * download it. The session JWT (15 min, refreshed by getSession) is what the API checks.
 */
import { createAuthClient } from '@neon/neon-js/auth';

const URL_ = import.meta.env.VITE_NEON_AUTH_URL
  || 'https://ep-noisy-leaf-bdy065bd.neonauth.c-8.us-east-2.aws.neon.tech/neondb/auth';

export const authClient = createAuthClient(URL_);

/** Turns Better Auth's { data, error } into a value or a thrown error with a code the UI can read. */
const unwrap = (res) => {
  if (res?.error) {
    const e = new Error(res.error.message || res.error.statusText || 'auth_error');
    e.code = res.error.code || '';
    e.status = res.error.status || 0;
    throw e;
  }
  return res?.data ?? null;
};

export async function getSession() {
  try {
    return unwrap(await authClient.getSession());
  } catch {
    return null;
  }
}

export async function getToken() {
  const s = await getSession();
  return s?.session?.token || null;
}

export const signUp = async ({ name, email, password }) => unwrap(await authClient.signUp.email({ name, email, password }));
export const signIn = async ({ email, password }) => unwrap(await authClient.signIn.email({ email, password }));
export const signInGoogle = async (callbackURL) => unwrap(await authClient.signIn.social({ provider: 'google', callbackURL }));
export const signOut = async () => { try { await authClient.signOut(); } catch { /* already out */ } };
export const requestPasswordReset = async (email, redirectTo) => {
  const fn = authClient.requestPasswordReset || authClient.forgetPassword;
  return unwrap(await fn({ email, redirectTo }));
};
