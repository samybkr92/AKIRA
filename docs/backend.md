# Database, accounts and payments

## How it fits together

- **Accounts**: Neon Auth (email + password, Google). The browser gets a short-lived JWT; every `/api` call sends it and the server checks it against Neon Auth's public keys.
- **Data**: Neon Postgres, schema in `db/schema.sql` (additive, safe to re-run). One row per store; orders, products, carts and blacklist are rows; smaller lists (suppliers, team, campaigns…) are JSON documents per store.
- **API**: `server/api.js`, served by the Vercel function `api/index.js` (and by `npm run dev` locally). Public storefront routes need no account and compute prices, shipping, stock and the anti-return score on the server.
- **Demo**: anyone not signed in uses the sample shop stored in their browser, exactly as before. Signing in switches the app to the real account; signing out brings the demo back.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Where it comes from |
| --- | --- |
| `DATABASE_URL` | Added by the Neon integration |
| `NEON_AUTH_BASE_URL`, `VITE_NEON_AUTH_URL` | Added by the Neon integration |
| `CHARGILY_SECRET_KEY` | Chargily dashboard → Developers corner. `test_sk_…` = sandbox, `live_sk_…` = real money |
| `APP_URL` (optional) | Your public address, e.g. `https://akira.dz`, if payment links must use it |

Without `CHARGILY_SECRET_KEY` the billing page says online payment is not switched on yet; nothing else is affected.

## Getting paid on your Edahabia / CCP

1. Create an account at chargily.com (Chargily Pay) and verify it (ID + business documents). Until it is verified only test mode works.
2. In the Chargily dashboard, add your Algérie Poste account (CCP / Edahabia RIP) as the withdrawal account.
3. Copy the secret key into `CHARGILY_SECRET_KEY` in Vercel and redeploy. Start with the `test_` key, pay once with Chargily's test card, then switch to the `live_` key.
4. Merchants pay their plan by Edahabia or CIB; the money lands in your Chargily balance and you withdraw it to your CCP / Edahabia from the Chargily dashboard.

The plan only changes when Chargily confirms the payment: by the signed webhook (`/api/pay/webhook`, HMAC-SHA256 with the secret key) or, if the webhook is late, by asking Chargily directly when the merchant comes back. A confirmation is applied once, however many times it arrives, and the amount must match.

## Local development

Put `DATABASE_URL=…` in `.env.local` (never committed), then `npm run dev`. The API runs inside the Vite dev server.
