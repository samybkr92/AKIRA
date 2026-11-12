-- AKIRA database schema (Neon Postgres).
-- Additive and idempotent: safe to run again on a database that already has it.
-- Sign-in users live in the neon_auth schema (Neon Auth); stores.owner_id is their id.
-- Rows keep the app's own object shape in `data` so the front end and the database stay in step,
-- with the fields we query on copied into real columns.

create table if not exists stores (
  id              uuid primary key default gen_random_uuid(),
  owner_id        text not null unique,
  slug            text not null unique,
  name            text not null,
  phone           text,
  plan_id         text not null default 'pro',
  billing_cycle   text not null default 'monthly',
  trial_ends_at   timestamptz not null default now() + interval '14 days',
  plan_paid_until timestamptz,
  profile         jsonb not null default '{}'::jsonb,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table if not exists products (
  store_id   uuid not null references stores(id) on delete cascade,
  id         text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (store_id, id)
);
create index if not exists products_store_updated on products (store_id, updated_at);

create table if not exists orders (
  store_id   uuid not null references stores(id) on delete cascade,
  id         text not null,
  status     text,
  phone      text,
  total      integer,
  data       jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (store_id, id)
);
create index if not exists orders_store_updated on orders (store_id, updated_at);
create index if not exists orders_store_created on orders (store_id, created_at desc);
create index if not exists orders_store_phone on orders (store_id, phone);

create table if not exists abandoned_checkouts (
  store_id   uuid not null references stores(id) on delete cascade,
  id         text not null,
  status     text,
  phone      text,
  data       jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (store_id, id)
);
create index if not exists carts_store_updated on abandoned_checkouts (store_id, updated_at);
create index if not exists carts_store_phone on abandoned_checkouts (store_id, phone);

create table if not exists blacklist (
  store_id   uuid not null references stores(id) on delete cascade,
  id         text not null,
  phone      text,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (store_id, id)
);
create index if not exists blacklist_store_phone on blacklist (store_id, phone);

-- Smaller lists that are always read and written whole: suppliers, purchase orders,
-- stock history, team, campaigns, usage counters, assistant chat, onboarding.
create table if not exists workspace_docs (
  store_id   uuid not null references stores(id) on delete cascade,
  kind       text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (store_id, kind)
);

-- Subscription payments through Chargily Pay (Edahabia / CIB).
create table if not exists payments (
  id             uuid primary key default gen_random_uuid(),
  store_id       uuid not null references stores(id) on delete cascade,
  provider       text not null default 'chargily',
  checkout_id    text unique,
  plan_id        text not null,
  billing_cycle  text not null,
  amount         integer not null,
  currency       text not null default 'dzd',
  method         text not null,
  status         text not null default 'pending',
  checkout_url   text,
  invoice_number text unique,
  livemode       boolean not null default false,
  paid_at        timestamptz,
  raw            jsonb,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists payments_store_created on payments (store_id, created_at desc);
