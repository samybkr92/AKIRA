/**
 * AKIRA API: one Web-standard handler (Request -> Response) used by the Vercel function in /api
 * and by the Vite dev server. Data lives in Neon Postgres; merchants sign in with Neon Auth and
 * send its JWT as a Bearer token. Public storefront routes need no token but never trust the client
 * for prices, stock or the anti-return score.
 */
import { neon } from '@neondatabase/serverless';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { ALGERIA_WILAYAS } from '../src/data/algeriaWilayas.js';
import { SUBSCRIPTION_PLANS } from '../src/data/mockData.js';
import { chargilyReady, chargilyLive, createCheckout, getCheckout, verifySignature } from './chargily.js';

const DEFAULT_AUTH_URL = 'https://ep-noisy-leaf-bdy065bd.neonauth.c-8.us-east-2.aws.neon.tech/neondb/auth';
const AUTH_URL = () => (process.env.NEON_AUTH_BASE_URL || process.env.VITE_NEON_AUTH_URL || DEFAULT_AUTH_URL).replace(/\/$/, '');
const DOC_KINDS = ['suppliers', 'purchaseOrders', 'stockHistory', 'teamMembers', 'recoveryCampaigns', 'usage', 'aiChat', 'onboardingSteps'];
const PLAN_IDS = ['starter', 'pro', 'business'];
const PHONE = /^0[5-7]\d{8}$/;
const RESERVED_SLUGS = new Set(['dzair-tech', 'demo', 'admin', 'api', 'store', 'akira', 'dashboard', 'login', 'register']);
const MAX_ROWS = 500;

let sqlFn = null;
const db = () => {
  if (!process.env.DATABASE_URL) throw httpError(503, 'database_not_configured', 'DATABASE_URL is not set');
  if (!sqlFn) sqlFn = neon(process.env.DATABASE_URL);
  return sqlFn;
};

// The tables from db/schema.sql, created on first use if this database does not have them yet
// (additive only: CREATE ... IF NOT EXISTS). One cheap check per warm instance.
const SCHEMA = [
  `create table if not exists stores (id uuid primary key default gen_random_uuid(), owner_id text not null unique, slug text not null unique, name text not null, phone text, plan_id text not null default 'pro', billing_cycle text not null default 'monthly', trial_ends_at timestamptz not null default now() + interval '14 days', plan_paid_until timestamptz, profile jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create table if not exists products (store_id uuid not null references stores(id) on delete cascade, id text not null, data jsonb not null, updated_at timestamptz not null default now(), primary key (store_id, id))`,
  `create index if not exists products_store_updated on products (store_id, updated_at)`,
  `create table if not exists orders (store_id uuid not null references stores(id) on delete cascade, id text not null, status text, phone text, total integer, data jsonb not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), primary key (store_id, id))`,
  `create index if not exists orders_store_updated on orders (store_id, updated_at)`,
  `create index if not exists orders_store_created on orders (store_id, created_at desc)`,
  `create index if not exists orders_store_phone on orders (store_id, phone)`,
  `create table if not exists abandoned_checkouts (store_id uuid not null references stores(id) on delete cascade, id text not null, status text, phone text, data jsonb not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), primary key (store_id, id))`,
  `create index if not exists carts_store_updated on abandoned_checkouts (store_id, updated_at)`,
  `create index if not exists carts_store_phone on abandoned_checkouts (store_id, phone)`,
  `create table if not exists blacklist (store_id uuid not null references stores(id) on delete cascade, id text not null, phone text, data jsonb not null, updated_at timestamptz not null default now(), primary key (store_id, id))`,
  `create index if not exists blacklist_store_phone on blacklist (store_id, phone)`,
  `create table if not exists workspace_docs (store_id uuid not null references stores(id) on delete cascade, kind text not null, data jsonb not null, updated_at timestamptz not null default now(), primary key (store_id, kind))`,
  `create table if not exists payments (id uuid primary key default gen_random_uuid(), store_id uuid not null references stores(id) on delete cascade, provider text not null default 'chargily', checkout_id text unique, plan_id text not null, billing_cycle text not null, amount integer not null, currency text not null default 'dzd', method text not null, status text not null default 'pending', checkout_url text, invoice_number text unique, livemode boolean not null default false, paid_at timestamptz, raw jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create index if not exists payments_store_created on payments (store_id, created_at desc)`,
];
let schemaReady = null;
function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = db();
      const [row] = await sql`select to_regclass('public.payments') is not null as ok`;
      if (!row.ok) await sql.transaction(SCHEMA.map((q) => sql.query(q)));
    })().catch((e) => { schemaReady = null; throw e; });
  }
  return schemaReady;
}
const dbEndpoint = () => { try { return new URL(process.env.DATABASE_URL).hostname.split('.')[0].replace(/-pooler$/, ''); } catch { return null; } };

let jwks = null;
let jwksFor = '';

/* ---------------- helpers ---------------- */

function httpError(status, code, message) {
  const e = new Error(message || code);
  e.status = status;
  e.code = code;
  return e;
}

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
});

async function readJson(request, limit = 3_500_000) {
  const text = await request.text();
  if (text.length > limit) throw httpError(413, 'payload_too_large');
  if (!text) return {};
  try { return JSON.parse(text); } catch { throw httpError(400, 'invalid_json'); }
}

const str = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const int = (v, d = 0) => (Number.isFinite(Number(v)) ? Math.round(Number(v)) : d);
const isoOrNull = (v) => { const t = v ? Date.parse(v) : NaN; return Number.isFinite(t) ? new Date(t).toISOString() : null; };
const rand = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join('');

export function slugify(name) {
  const s = String(name || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  return s.length >= 3 ? s : `boutique-${s || rand(4)}`.replace(/-+$/, '');
}

function originOf(request) {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, '');
  const u = new URL(request.url);
  const host = request.headers.get('x-forwarded-host') || u.host;
  const proto = request.headers.get('x-forwarded-proto') || u.protocol.replace(':', '');
  return `${proto}://${host}`;
}

/* ---------------- auth ---------------- */

async function requireUser(request) {
  const h = request.headers.get('authorization') || '';
  const token = h.startsWith('Bearer ') ? h.slice(7).trim() : '';
  if (!token) throw httpError(401, 'unauthenticated');
  const base = AUTH_URL();
  if (!jwks || jwksFor !== base) { jwks = createRemoteJWKSet(new URL(`${base}/.well-known/jwks.json`)); jwksFor = base; }
  try {
    const { payload } = await jwtVerify(token, jwks, { issuer: new URL(base).origin });
    if (!payload.sub) throw new Error('no sub');
    return { id: String(payload.sub), email: payload.email || '', name: payload.name || '' };
  } catch {
    throw httpError(401, 'invalid_token');
  }
}

async function storeOf(userId) {
  const rows = await db()`select * from stores where owner_id = ${userId}`;
  return rows[0] || null;
}

async function requireStore(request) {
  const user = await requireUser(request);
  const store = await storeOf(user.id);
  if (!store) throw httpError(404, 'no_store');
  return { user, store };
}

/** What the app calls `user`: the merchant and their plan, worked out from the store row. */
function merchantView(store, user) {
  const now = Date.now();
  const paidUntil = store.plan_paid_until ? new Date(store.plan_paid_until).getTime() : 0;
  const trialEnd = new Date(store.trial_ends_at).getTime();
  const paid = paidUntil > now;
  const trial = !paid && trialEnd > now;
  return {
    id: store.owner_id,
    name: user?.name || store.profile?.ownerName || store.name,
    email: user?.email || store.profile?.email || '',
    role: 'merchant_owner',
    businessName: store.name,
    phone: store.phone || '',
    planId: store.plan_id,
    billingCycle: store.billing_cycle,
    isTrialActive: trial,
    trialDaysRemaining: trial ? Math.ceil((trialEnd - now) / 86400000) : 0,
    trialEndsAt: store.trial_ends_at,
    planPaidUntil: store.plan_paid_until,
    planActive: paid || trial,
    storeSlug: store.slug,
    storeId: store.id,
    legal: store.profile?.legal || {},
    referralCode: store.profile?.referralCode || '',
    referralEarningsDZD: 0,
    referralCount: 0,
    live: true,
  };
}

function invoiceView(p) {
  const plan = SUBSCRIPTION_PLANS.find((x) => x.id === p.plan_id);
  return {
    id: p.invoice_number || p.id,
    date: new Date(p.paid_at || p.created_at).toISOString().slice(0, 10),
    plan: `${plan?.name || p.plan_id} Plan (${p.billing_cycle === 'annual' ? 'Annual' : 'Monthly'})`,
    amountDZD: p.amount,
    status: 'Paid',
    paymentMethod: p.method === 'cib' ? 'CIB · Chargily Pay' : 'Edahabia · Chargily Pay',
    transactionId: p.checkout_id,
    livemode: p.livemode,
  };
}

/* ---------------- merchant routes ---------------- */

async function createStore(request) {
  const user = await requireUser(request);
  const existing = await storeOf(user.id);
  if (existing) return json({ store: existing, user: merchantView(existing, user) });
  const body = await readJson(request);
  const name = str(body.businessName, 80) || (user.name ? `Boutique ${user.name}` : 'Ma boutique');
  const phone = str(body.phone, 20).replace(/\s+/g, '');
  const profile = { ownerName: str(body.name, 80) || user.name, email: user.email, referralCode: `AK-${rand(5)}` };
  const base = slugify(name);
  for (let i = 0; i < 6; i += 1) {
    const slug = i === 0 && !RESERVED_SLUGS.has(base) ? base : `${base.slice(0, 34)}-${rand(4)}`;
    const rows = await db()`
      insert into stores (owner_id, slug, name, phone, profile)
      values (${user.id}, ${slug}, ${name}, ${phone || null}, ${JSON.stringify(profile)}::jsonb)
      on conflict do nothing returning *`;
    if (rows[0]) return json({ store: rows[0], user: merchantView(rows[0], user) }, 201);
    const again = await storeOf(user.id);
    if (again) return json({ store: again, user: merchantView(again, user) });
  }
  throw httpError(409, 'slug_taken');
}

async function me(request) {
  const user = await requireUser(request);
  const store = await storeOf(user.id);
  return json({ authUser: user, store, user: store ? merchantView(store, user) : null });
}

async function workspace(request) {
  const user = await requireUser(request);
  const store = await storeOf(user.id);
  if (!store) return json({ store: null }); // signed in, store not created yet
  const sql = db();
  const [products, orders, carts, blacklist, docs, payments, counts, now] = await sql.transaction([
    sql`select data from products where store_id = ${store.id} order by updated_at desc`,
    sql`select data from orders where store_id = ${store.id} order by created_at desc limit 5000`,
    sql`select data from abandoned_checkouts where store_id = ${store.id} order by created_at desc limit 2000`,
    sql`select data from blacklist where store_id = ${store.id} order by updated_at desc`,
    sql`select kind, data from workspace_docs where store_id = ${store.id}`,
    sql`select * from payments where store_id = ${store.id} and status = 'paid' order by paid_at desc`,
    sql`select count(*)::int as n from orders where store_id = ${store.id} and created_at >= date_trunc('month', now())`,
    sql`select now() as now`,
  ], { readOnly: true });
  return json({
    store,
    user: merchantView(store, user),
    products: products.map((r) => r.data),
    orders: orders.map((r) => r.data),
    carts: carts.map((r) => r.data),
    blacklist: blacklist.map((r) => r.data),
    docs: Object.fromEntries(docs.map((r) => [r.kind, r.data])),
    invoices: payments.map(invoiceView),
    ordersThisMonth: counts[0].n,
    cursor: now[0].now,
  });
}

async function changes(request) {
  const { user, store } = await requireStore(request);
  const since = isoOrNull(new URL(request.url).searchParams.get('since')) || new Date(0).toISOString();
  const sql = db();
  const [orders, products, carts, payments, counts, now] = await sql.transaction([
    sql`select data from orders where store_id = ${store.id} and updated_at > ${since}::timestamptz - interval '3 seconds' order by created_at desc limit 1000`,
    sql`select data from products where store_id = ${store.id} and updated_at > ${since}::timestamptz - interval '3 seconds'`,
    sql`select data from abandoned_checkouts where store_id = ${store.id} and updated_at > ${since}::timestamptz - interval '3 seconds' limit 1000`,
    sql`select * from payments where store_id = ${store.id} and status = 'paid' order by paid_at desc`,
    sql`select count(*)::int as n from orders where store_id = ${store.id} and created_at >= date_trunc('month', now())`,
    sql`select now() as now`,
  ], { readOnly: true });
  return json({
    user: merchantView(store, user),
    orders: orders.map((r) => r.data),
    products: products.map((r) => r.data),
    carts: carts.map((r) => r.data),
    invoices: payments.map(invoiceView),
    ordersThisMonth: counts[0].n,
    cursor: now[0].now,
  });
}

/** Rows coming from the app: keep objects with an id, cap the batch, pull out the columns we index. */
function cleanRows(list, kind) {
  if (!Array.isArray(list)) return [];
  if (list.length > MAX_ROWS) throw httpError(413, 'too_many_rows', `At most ${MAX_ROWS} ${kind} per request`);
  return list
    .filter((r) => r && typeof r === 'object' && typeof r.id === 'string' && r.id.length > 0 && r.id.length <= 80)
    .map((r) => ({
      id: r.id,
      status: typeof r.status === 'string' ? r.status.slice(0, 60) : null,
      phone: typeof r.phone === 'string' ? r.phone.replace(/\s+/g, '').slice(0, 20) : null,
      total: Number.isFinite(Number(r.total)) ? Math.round(Number(r.total)) : null,
      created: isoOrNull(r.createdAt || r.abandonedAt),
      data: r,
    }));
}
const cleanIds = (list) => (Array.isArray(list) ? list.filter((x) => typeof x === 'string' && x.length <= 80).slice(0, MAX_ROWS) : []);

async function sync(request) {
  const { user, store } = await requireStore(request);
  const body = await readJson(request);
  const sql = db();
  const sid = store.id;
  const q = [];

  const products = cleanRows(body.products?.upsert, 'products');
  if (products.length) {
    q.push(sql.query(`insert into products (store_id, id, data, updated_at)
      select $1, r.id, r.data, now() from jsonb_to_recordset($2::jsonb) as r(id text, data jsonb)
      on conflict (store_id, id) do update set data = excluded.data, updated_at = now()`, [sid, JSON.stringify(products)]));
  }
  const orders = cleanRows(body.orders?.upsert, 'orders');
  if (orders.length) {
    q.push(sql.query(`insert into orders (store_id, id, status, phone, total, data, created_at, updated_at)
      select $1, r.id, r.status, r.phone, r.total, r.data, coalesce(r.created, now()), now()
      from jsonb_to_recordset($2::jsonb) as r(id text, status text, phone text, total int, created timestamptz, data jsonb)
      on conflict (store_id, id) do update set status = excluded.status, phone = excluded.phone, total = excluded.total,
        data = excluded.data, updated_at = now()`, [sid, JSON.stringify(orders)]));
  }
  const carts = cleanRows(body.carts?.upsert, 'carts');
  if (carts.length) {
    q.push(sql.query(`insert into abandoned_checkouts (store_id, id, status, phone, data, created_at, updated_at)
      select $1, r.id, r.status, r.phone, r.data, coalesce(r.created, now()), now()
      from jsonb_to_recordset($2::jsonb) as r(id text, status text, phone text, created timestamptz, data jsonb)
      on conflict (store_id, id) do update set status = excluded.status, phone = excluded.phone, data = excluded.data, updated_at = now()`,
    [sid, JSON.stringify(carts)]));
  }
  const black = cleanRows(body.blacklist?.upsert, 'blacklist');
  if (black.length) {
    q.push(sql.query(`insert into blacklist (store_id, id, phone, data, updated_at)
      select $1, r.id, r.phone, r.data, now() from jsonb_to_recordset($2::jsonb) as r(id text, phone text, data jsonb)
      on conflict (store_id, id) do update set phone = excluded.phone, data = excluded.data, updated_at = now()`, [sid, JSON.stringify(black)]));
  }
  for (const [table, key] of [['products', 'products'], ['orders', 'orders'], ['abandoned_checkouts', 'carts'], ['blacklist', 'blacklist']]) {
    const ids = cleanIds(body[key]?.delete);
    if (ids.length) q.push(sql.query(`delete from ${table} where store_id = $1 and id = any($2::text[])`, [sid, ids]));
  }
  if (body.docs && typeof body.docs === 'object') {
    const docs = Object.fromEntries(Object.entries(body.docs).filter(([k, v]) => DOC_KINDS.includes(k) && v !== undefined));
    if (Object.keys(docs).length) {
      q.push(sql.query(`insert into workspace_docs (store_id, kind, data, updated_at)
        select $1, d.key, d.value, now() from jsonb_each($2::jsonb) as d
        on conflict (store_id, kind) do update set data = excluded.data, updated_at = now()`, [sid, JSON.stringify(docs)]));
    }
  }
  // Profile fields only. The plan never comes from the browser: it changes when a payment is confirmed.
  let slugTaken = false;
  if (body.profile && typeof body.profile === 'object') {
    const p = body.profile;
    const name = str(p.businessName, 80) || store.name;
    const phone = p.phone === undefined ? store.phone : (str(p.phone, 20).replace(/\s+/g, '') || null);
    let slug = store.slug;
    if (typeof p.storeSlug === 'string' && p.storeSlug !== store.slug) {
      const wanted = slugify(p.storeSlug);
      const clash = RESERVED_SLUGS.has(wanted) ? [1] : await sql`select 1 from stores where slug = ${wanted} and id <> ${sid}`;
      if (clash.length) slugTaken = true; else slug = wanted;
    }
    const ownerName = str(p.name, 80);
    const extra = ownerName ? { ownerName } : {};
    if (p.legal && typeof p.legal === 'object') extra.legal = { rc: str(p.legal.rc, 60), nif: str(p.legal.nif, 60), address: str(p.legal.address, 200) };
    q.push(sql`update stores set name = ${name}, phone = ${phone}, slug = ${slug},
      profile = profile || ${JSON.stringify(extra)}::jsonb, updated_at = now() where id = ${sid}`);
  }
  q.push(sql`select now() as now`);
  q.push(sql`select * from stores where id = ${sid}`);
  const out = await sql.transaction(q);
  const fresh = out[out.length - 1][0];
  return json({ ok: true, cursor: out[out.length - 2][0].now, user: merchantView(fresh, user), slugTaken });
}

/* ---------------- public storefront ---------------- */

async function storeBySlug(slug) {
  const rows = await db()`select id, slug, name, phone, plan_id, trial_ends_at, plan_paid_until from stores where slug = ${String(slug).slice(0, 60)}`;
  if (!rows[0]) throw httpError(404, 'store_not_found');
  return rows[0];
}

const PUBLIC_PRODUCT = ['id', 'name', 'price', 'category', 'description', 'availableStock', 'minThreshold', 'image', 'status', 'compareAtPrice'];
const publicProduct = (d) => Object.fromEntries(PUBLIC_PRODUCT.filter((k) => d[k] !== undefined).map((k) => [k, d[k]]));

async function publicStore(slug) {
  const store = await storeBySlug(slug);
  const rows = await db()`select data from products where store_id = ${store.id} order by updated_at desc`;
  return json({
    store: { slug: store.slug, name: store.name },
    products: rows.map((r) => publicProduct(r.data)).filter((p) => p.status !== 'Archivé' && p.status !== 'Archived'),
  }, 200, { 'Cache-Control': 'public, max-age=15' });
}

function scoreOrder({ phone, deliveryType, address, delivered, returned, blacklisted }) {
  let score = 85;
  score += PHONE.test(phone) ? 5 : -30;
  if (deliveryType === 'Stop-Desk') score += 6;
  else if (address.length < 8) score -= 15;
  score += Math.min(8, delivered * 4);
  score -= returned * 18;
  if (blacklisted) score = 10;
  score = Math.min(99, Math.max(10, score));
  return { antiRetourScore: score, riskLevel: score > 80 ? 'Low' : score > 50 ? 'Medium' : 'High' };
}

async function publicOrder(slug, request) {
  const store = await storeBySlug(slug);
  const body = await readJson(request, 20_000);
  const phone = str(body.phone, 20).replace(/\s+/g, '');
  const customerName = str(body.customerName, 80);
  const deliveryType = body.deliveryType === 'Home' ? 'Home' : 'Stop-Desk';
  const address = str(body.address, 200);
  const wilaya = ALGERIA_WILAYAS.find((w) => w.code === String(body.wilayaCode));
  if (!PHONE.test(phone)) throw httpError(422, 'invalid_phone');
  if (customerName.length < 2) throw httpError(422, 'invalid_name');
  if (!wilaya) throw httpError(422, 'invalid_wilaya');
  if (deliveryType === 'Home' && address.length < 6) throw httpError(422, 'invalid_address');
  const merged = new Map();
  (Array.isArray(body.items) ? body.items : []).slice(0, 20).forEach((i) => {
    const id = str(i?.productId, 80);
    if (id) merged.set(id, Math.min(50, (merged.get(id) || 0) + Math.max(1, int(i?.qty, 1))));
  });
  const wanted = [...merged].map(([productId, qty]) => ({ productId, qty }));
  if (!wanted.length) throw httpError(422, 'empty_cart');

  const sql = db();
  const [products, history, blocked, recent] = await sql.transaction([
    sql`select id, data from products where store_id = ${store.id} and id = any(${wanted.map((i) => i.productId)}::text[])`,
    sql`select count(*) filter (where status = 'Delivered')::int as delivered, count(*) filter (where status = 'Returned')::int as returned
        from orders where store_id = ${store.id} and phone = ${phone}`,
    sql`select 1 from blacklist where store_id = ${store.id} and phone = ${phone} limit 1`,
    sql`select count(*)::int as n from orders where store_id = ${store.id} and phone = ${phone} and created_at > now() - interval '1 hour'`,
  ], { readOnly: true });
  if (recent[0].n >= 5) throw httpError(429, 'too_many_orders');

  const items = wanted.map((w) => {
    const p = products.find((r) => r.id === w.productId)?.data;
    if (!p) throw httpError(422, 'unknown_product');
    if ((Number(p.availableStock) || 0) < w.qty) throw httpError(409, 'out_of_stock', p.name);
    return { productId: w.productId, name: p.name, qty: w.qty, price: Math.max(0, int(p.price)) };
  });
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shippingCost = deliveryType === 'Stop-Desk' ? wilaya.stopDeskCost : wilaya.homeCost;
  const score = scoreOrder({ phone, deliveryType, address, delivered: history[0].delivered, returned: history[0].returned, blacklisted: blocked.length > 0 });
  const createdAt = new Date().toISOString();

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const order = {
      id: `ORD-${rand(6)}`,
      customerName,
      phone,
      wilayaCode: wilaya.code,
      wilayaName: wilaya.name,
      commune: str(body.commune, 80) || wilaya.name,
      address: deliveryType === 'Home' ? address : `Stop-desk ${wilaya.name}`,
      items,
      subtotal,
      shippingCost,
      total: subtotal + shippingCost,
      deliveryType,
      courier: deliveryType === 'Stop-Desk' ? 'ZR Express' : 'Yalidine',
      trackingId: '',
      status: 'Pending',
      ...score,
      blacklisted: blocked.length > 0,
      source: 'storefront',
      createdAt,
    };
    // One statement: the order, the stock it reserves and the cart it closes all happen, or none do.
    const rows = await sql`
      with o as (
        insert into orders (store_id, id, status, phone, total, data, created_at)
        values (${store.id}, ${order.id}, 'Pending', ${phone}, ${order.total}, ${JSON.stringify(order)}::jsonb, ${createdAt})
        on conflict do nothing returning id
      ), s as (
        update products p set data = p.data || jsonb_build_object(
            'availableStock', greatest(0, coalesce((p.data->>'availableStock')::int, 0) - r.qty),
            'reservedStock', coalesce((p.data->>'reservedStock')::int, 0) + r.qty),
          updated_at = now()
        from jsonb_to_recordset(${JSON.stringify(items.map((i) => ({ id: i.productId, qty: i.qty })))}::jsonb) as r(id text, qty int)
        where p.store_id = ${store.id} and p.id = r.id and exists (select 1 from o)
        returning p.id
      ), c as (
        delete from abandoned_checkouts where store_id = ${store.id} and phone = ${phone}
          and status = 'pending_recovery' and created_at > now() - interval '6 hours' and exists (select 1 from o)
        returning id
      )
      select (select id from o) as id, (select count(*) from s)::int as reserved`;
    if (rows[0]?.id) {
      return json({ order: { id: order.id, customerName, total: order.total, deliveryType, wilayaCode: wilaya.code, wilayaName: wilaya.name } }, 201);
    }
  }
  throw httpError(503, 'try_again');
}

async function publicCart(slug, request) {
  const store = await storeBySlug(slug);
  const body = await readJson(request, 20_000);
  const phone = str(body.phone, 20).replace(/\s+/g, '');
  if (!PHONE.test(phone)) throw httpError(422, 'invalid_phone');
  const wilaya = ALGERIA_WILAYAS.find((w) => w.code === String(body.wilayaCode)) || ALGERIA_WILAYAS.find((w) => w.code === '16');
  const sql = db();
  const ids = (Array.isArray(body.items) ? body.items : []).slice(0, 20).map((i) => str(i?.productId, 80)).filter(Boolean);
  const products = ids.length ? await sql`select id, data from products where store_id = ${store.id} and id = any(${ids}::text[])` : [];
  const items = (body.items || []).slice(0, 20).map((i) => {
    const p = products.find((r) => r.id === i?.productId)?.data;
    return p ? { productId: p.id, name: p.name, qty: Math.min(50, Math.max(1, int(i.qty, 1))), price: int(p.price) } : null;
  }).filter(Boolean);
  if (!items.length) return json({ ok: true });
  const cart = {
    id: `AB-${Date.now().toString(36).toUpperCase()}${rand(2)}`,
    customerName: str(body.name, 80) || 'Client boutique',
    phone,
    wilayaCode: wilaya.code,
    wilayaName: wilaya.name,
    commune: str(body.commune, 80) || wilaya.name,
    items,
    cartValue: items.reduce((s, i) => s + i.price * i.qty, 0),
    stage: 'Ready_30m',
    messagesSent: 0,
    status: 'pending_recovery',
    consentGiven: body.consent !== false,
    abandonedAt: new Date().toISOString(),
  };
  // One open cart per phone: refresh it instead of piling up duplicates.
  const open = await sql`select id, data from abandoned_checkouts where store_id = ${store.id} and phone = ${phone} and status = 'pending_recovery' limit 1`;
  if (open[0]) {
    const merged = { ...open[0].data, ...cart, id: open[0].id, messagesSent: open[0].data.messagesSent || 0 };
    await sql`update abandoned_checkouts set data = ${JSON.stringify(merged)}::jsonb, updated_at = now() where store_id = ${store.id} and id = ${open[0].id}`;
  } else {
    await sql`insert into abandoned_checkouts (store_id, id, status, phone, data) values (${store.id}, ${cart.id}, 'pending_recovery', ${phone}, ${JSON.stringify(cart)}::jsonb)`;
  }
  return json({ ok: true });
}

/* ---------------- payments (Chargily Pay) ---------------- */

const planPrice = (planId, cycle) => {
  const p = SUBSCRIPTION_PLANS.find((x) => x.id === planId);
  if (!p) return 0;
  return cycle === 'annual' ? p.priceAnnual : p.priceMonthly;
};

async function startCheckout(request) {
  const { store } = await requireStore(request);
  if (!chargilyReady()) throw httpError(503, 'payments_not_configured', 'Online payment is not switched on yet');
  const body = await readJson(request, 5_000);
  const planId = PLAN_IDS.includes(body.planId) ? body.planId : null;
  const cycle = body.cycle === 'annual' ? 'annual' : 'monthly';
  const method = body.method === 'cib' ? 'cib' : 'edahabia';
  const locale = ['ar', 'en', 'fr'].includes(body.locale) ? body.locale : 'fr';
  if (!planId) throw httpError(422, 'invalid_plan');
  const amount = planPrice(planId, cycle);
  const sql = db();
  const [payment] = await sql`insert into payments (store_id, plan_id, billing_cycle, amount, method, livemode)
    values (${store.id}, ${planId}, ${cycle}, ${amount}, ${method}, ${chargilyLive()}) returning *`;
  const origin = originOf(request);
  const back = `${origin}/dashboard/billing?payment=${payment.id}`;
  try {
    const plan = SUBSCRIPTION_PLANS.find((x) => x.id === planId);
    const checkout = await createCheckout({
      amount,
      method,
      successUrl: `${back}&result=success`,
      failureUrl: `${back}&result=failed`,
      webhookUrl: `${origin}/api/pay/webhook`,
      description: `AKIRA ${plan.name} · ${cycle === 'annual' ? '12 mois' : '1 mois'} · ${store.name}`.slice(0, 250),
      locale,
      metadata: { payment_id: payment.id, store_id: store.id, plan_id: planId, cycle },
    });
    await sql`update payments set checkout_id = ${checkout.id}, checkout_url = ${checkout.checkout_url}, raw = ${JSON.stringify(checkout)}::jsonb, updated_at = now() where id = ${payment.id}`;
    return json({ paymentId: payment.id, checkoutUrl: checkout.checkout_url, livemode: chargilyLive() }, 201);
  } catch (e) {
    await sql`update payments set status = 'failed', raw = ${JSON.stringify({ error: e.message, details: e.details || null })}::jsonb, updated_at = now() where id = ${payment.id}`;
    throw httpError(502, 'chargily_error', e.message);
  }
}

/** Marks the payment paid and moves the plan forward, once: a second call changes nothing. */
async function settlePaid(paymentId, raw) {
  const sql = db();
  const rows = await sql`
    with p as (
      update payments set status = 'paid', paid_at = now(), updated_at = now(), raw = ${JSON.stringify(raw)}::jsonb,
        invoice_number = coalesce(invoice_number, 'INV-' || to_char(now(), 'YYYY') || '-' || upper(substr(replace(id::text, '-', ''), 1, 8)))
      where id = ${paymentId} and status <> 'paid' returning *
    )
    update stores s set plan_id = p.plan_id, billing_cycle = p.billing_cycle,
      plan_paid_until = greatest(coalesce(s.plan_paid_until, now()), now())
        + case when p.billing_cycle = 'annual' then interval '1 year' else interval '1 month' end,
      updated_at = now()
    from p where s.id = p.store_id returning s.id`;
  return rows.length > 0;
}

async function settleFailed(paymentId, status, raw) {
  await db()`update payments set status = ${status}, raw = ${JSON.stringify(raw)}::jsonb, updated_at = now()
    where id = ${paymentId} and status not in ('paid')`;
}

async function webhook(request) {
  const raw = await request.text();
  if (!verifySignature(raw, request.headers.get('signature'))) return json({ error: 'invalid_signature' }, 403);
  let event;
  try { event = JSON.parse(raw); } catch { return json({ error: 'invalid_json' }, 400); }
  const checkout = event?.data || {};
  const rows = await db()`select id, amount from payments where checkout_id = ${String(checkout.id || '')}`;
  const payment = rows[0];
  if (!payment) return json({ ok: true, ignored: 'unknown_checkout' });
  if (event.type === 'checkout.paid') {
    if (Number(checkout.amount) !== payment.amount) return json({ error: 'amount_mismatch' }, 400);
    await settlePaid(payment.id, event);
  } else if (event.type === 'checkout.failed' || event.type === 'checkout.canceled' || event.type === 'checkout.expired') {
    await settleFailed(payment.id, event.type.split('.')[1], event);
  }
  return json({ ok: true });
}

async function paymentStatus(request, id) {
  const { user, store } = await requireStore(request);
  if (!/^[0-9a-f-]{36}$/.test(id)) throw httpError(404, 'not_found');
  const sql = db();
  let [p] = await sql`select * from payments where id = ${id} and store_id = ${store.id}`;
  if (!p) throw httpError(404, 'not_found');
  // If the webhook has not arrived yet, ask Chargily directly.
  if (p.status === 'pending' && p.checkout_id && chargilyReady()) {
    try {
      const c = await getCheckout(p.checkout_id);
      if (c.status === 'paid' && Number(c.amount) === p.amount) await settlePaid(p.id, { source: 'status_check', checkout: c });
      else if (['failed', 'canceled', 'expired'].includes(c.status)) await settleFailed(p.id, c.status, { source: 'status_check', checkout: c });
      [p] = await sql`select * from payments where id = ${id}`;
    } catch { /* keep the stored status */ }
  }
  const fresh = await storeOf(user.id);
  return json({
    status: p.status,
    planId: p.plan_id,
    cycle: p.billing_cycle,
    amount: p.amount,
    method: p.method,
    invoice: p.status === 'paid' ? invoiceView(p) : null,
    user: merchantView(fresh, user),
  });
}

/* ---------------- router ---------------- */

export async function handle(request) {
  const url = new URL(request.url);
  const path = (url.searchParams.get('path') || url.pathname.replace(/^\/api\/?/, '')).replace(/^\/+|\/+$/g, '');
  const parts = path.split('/').filter(Boolean);
  const m = request.method.toUpperCase();
  try {
    if (m === 'OPTIONS') return new Response(null, { status: 204 });
    if (parts[0] === 'health') {
      let schema = false;
      try { if (process.env.DATABASE_URL) { await ensureSchema(); schema = true; } } catch { schema = false; }
      return json({ ok: true, db: !!process.env.DATABASE_URL, dbEndpoint: dbEndpoint(), authHost: (() => { try { return new URL(AUTH_URL()).hostname.split('.')[0]; } catch { return null; } })(), schema, payments: chargilyReady(), livePayments: chargilyLive() });
    }
    if (process.env.DATABASE_URL) await ensureSchema();
    if (parts[0] === 'me' && m === 'GET') return await me(request);
    if (parts[0] === 'stores' && parts.length === 1 && m === 'POST') return await createStore(request);
    if (parts[0] === 'workspace' && m === 'GET') return await workspace(request);
    if (parts[0] === 'changes' && m === 'GET') return await changes(request);
    if (parts[0] === 'sync' && m === 'POST') return await sync(request);
    if (parts[0] === 'public' && parts[1] === 'stores' && parts[2]) {
      if (parts.length === 3 && m === 'GET') return await publicStore(parts[2]);
      if (parts[3] === 'orders' && m === 'POST') return await publicOrder(parts[2], request);
      if (parts[3] === 'carts' && m === 'POST') return await publicCart(parts[2], request);
    }
    if (parts[0] === 'pay') {
      if (parts[1] === 'checkout' && m === 'POST') return await startCheckout(request);
      if (parts[1] === 'webhook' && m === 'POST') return await webhook(request);
      if (parts[1] && parts.length === 2 && m === 'GET') return await paymentStatus(request, parts[1]);
    }
    return json({ error: 'not_found' }, 404);
  } catch (e) {
    const status = e.status || 500;
    if (status >= 500) console.error('[api]', path, e);
    // Only our own errors carry a status; database and network errors stay generic for the client.
    const ours = Boolean(e.status);
    return json({ error: ours ? (e.code || 'error') : 'server_error', message: ours ? e.message : 'Something went wrong' }, status);
  }
}
