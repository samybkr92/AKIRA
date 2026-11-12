/**
 * Chargily Pay V2: Edahabia (Algérie Poste) and CIB card payments.
 * The secret key decides the mode: keys starting with "test_" use the sandbox, "live_" takes real money.
 * Money lands in the Chargily balance and is withdrawn to the owner's CCP / Edahabia account from the
 * Chargily dashboard.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

const key = () => process.env.CHARGILY_SECRET_KEY || '';

export const chargilyReady = () => /^(test|live)_sk_/.test(key());
export const chargilyLive = () => key().startsWith('live_');

const base = () => process.env.CHARGILY_API_BASE
  || (chargilyLive() ? 'https://pay.chargily.net/api/v2' : 'https://pay.chargily.net/test/api/v2');

async function call(path, init = {}) {
  const res = await fetch(`${base()}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key()}`, 'Content-Type': 'application/json', Accept: 'application/json', ...(init.headers || {}) },
  });
  const text = await res.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = { message: text.slice(0, 300) }; }
  if (!res.ok) {
    const err = new Error(body?.message || `Chargily answered ${res.status}`);
    err.status = res.status;
    err.details = body?.errors || null;
    throw err;
  }
  return body;
}

/** Creates a hosted checkout and returns Chargily's checkout object (with checkout_url). */
export function createCheckout({ amount, method, successUrl, failureUrl, webhookUrl, description, locale, metadata }) {
  return call('/checkouts', {
    method: 'POST',
    body: JSON.stringify({
      amount,
      currency: 'dzd',
      payment_method: method,
      success_url: successUrl,
      failure_url: failureUrl,
      webhook_endpoint: webhookUrl,
      description,
      locale,
      metadata,
    }),
  });
}

export const getCheckout = (id) => call(`/checkouts/${encodeURIComponent(id)}`);

/** Chargily signs the raw webhook body with HMAC-SHA256 using the secret key, sent in the `signature` header. */
export function verifySignature(rawBody, signature) {
  if (!signature || !chargilyReady()) return false;
  const expected = createHmac('sha256', key()).update(rawBody).digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature).trim(), 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}
