import { ALGERIA_WILAYAS } from './algeriaWilayas';

/**
 * Demo analytics for the merchant dashboard. Deterministic (seeded) so screens are stable
 * between reloads. Everything here is sample data for the demo store.
 */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const END = new Date('2026-11-09T12:00:00Z');
const DAYS = 120;

function buildDaily() {
  const r = rng(69);
  const out = [];
  for (let i = DAYS - 1; i >= 0; i--) {
    const d = new Date(END.getTime() - i * 86400000);
    const dow = d.getUTCDay(); // Friday (5) and Saturday (6) are the weekend in Algeria
    const t = (DAYS - 1 - i) / (DAYS - 1);
    const season = dow === 5 ? 0.62 : dow === 6 ? 0.82 : 1 + (dow === 0 ? 0.12 : 0);
    const orders = Math.round((19 + t * 11) * season * (0.86 + r() * 0.28));
    const returnRate = 0.17 - t * 0.075 + (r() - 0.5) * 0.03; // returns trend down after setup
    const age = i; // days ago
    const transitShare = age <= 0 ? 0.62 : age === 1 ? 0.44 : age === 2 ? 0.27 : age === 3 ? 0.12 : age < 6 ? 0.05 : 0;
    const transit = Math.round(orders * transitShare);
    const settled = orders - transit;
    const returned = Math.round(settled * Math.max(0.05, returnRate));
    const delivered = settled - returned;
    const basket = 7400 + r() * 1300;
    out.push({
      date: d.toISOString().slice(0, 10),
      orders,
      delivered,
      transit,
      returned,
      revenue: Math.round((delivered * basket) / 50) * 50,
      returnCost: returned * 1100,
    });
  }
  return out;
}

export const DAILY = buildDaily();

/** The same daily rows, computed from a real account's orders (last `days` days, today included). */
export function dailyFromOrders(orders, days = 180) {
  const end = Date.now();
  const out = [];
  const idx = new Map();
  for (let i = days - 1; i >= 0; i -= 1) {
    const date = new Date(end - i * 86400000).toISOString().slice(0, 10);
    idx.set(date, out.length);
    out.push({ date, orders: 0, delivered: 0, transit: 0, returned: 0, revenue: 0, returnCost: 0 });
  }
  for (const o of orders || []) {
    const k = idx.get(String(o.createdAt || '').slice(0, 10));
    if (k === undefined || o.status === 'Cancelled') continue;
    const r = out[k];
    r.orders += 1;
    if (o.status === 'Delivered') { r.delivered += 1; r.revenue += Number(o.subtotal ?? (o.total - (o.shippingCost || 0))) || 0; }
    else if (o.status === 'Returned') { r.returned += 1; r.returnCost += Number(o.returnCost ?? o.shippingCost ?? 0) || 0; }
    else if (o.status === 'Shipped' || o.status === 'In Transit') r.transit += 1;
  }
  return out;
}

export function sliceDays(n, daily = DAILY) {
  return daily.slice(-n);
}

const sum = (rows, k) => rows.reduce((s, r) => s + r[k], 0);

export function kpis(n, daily = DAILY) {
  const cur = daily.slice(-n);
  const prev = daily.slice(-2 * n, -n);
  const rate = (rows) => {
    const del = sum(rows, 'delivered');
    const ret = sum(rows, 'returned');
    return del + ret ? del / (del + ret) : 0;
  };
  const delta = (a, b) => (b ? (a - b) / b : 0);
  return {
    revenue: { value: sum(cur, 'revenue'), delta: delta(sum(cur, 'revenue'), sum(prev, 'revenue')), series: cur.map((r) => r.revenue) },
    orders: { value: sum(cur, 'orders'), delta: delta(sum(cur, 'orders'), sum(prev, 'orders')), series: cur.map((r) => r.orders) },
    rate: { value: rate(cur), delta: rate(cur) - rate(prev), series: cur.map((r) => (r.delivered + r.returned ? r.delivered / (r.delivered + r.returned) : null)) },
    returnCost: { value: sum(cur, 'returnCost'), delta: delta(sum(cur, 'returnCost'), sum(prev, 'returnCost')), series: cur.map((r) => r.returnCost) },
  };
}

/** Orders and delivery rate per wilaya over the selected range (demo split of the daily totals). */
export function byWilaya(n, orders) {
  if (orders) {
    // Real account: count its orders per wilaya; the rate is its own once parcels have settled,
    // otherwise the network benchmark for that wilaya.
    const since = Date.now() - n * 86400000;
    const acc = new Map();
    for (const o of orders) {
      if (Date.parse(o.createdAt) < since || o.status === 'Cancelled') continue;
      const a = acc.get(o.wilayaCode) || { orders: 0, delivered: 0, returned: 0 };
      a.orders += 1;
      if (o.status === 'Delivered') a.delivered += 1;
      if (o.status === 'Returned') a.returned += 1;
      acc.set(o.wilayaCode, a);
    }
    return ALGERIA_WILAYAS.map((w) => {
      const a = acc.get(w.code) || { orders: 0, delivered: 0, returned: 0 };
      const settled = a.delivered + a.returned;
      const bench = Math.min(0.98, Math.max(0.74, 0.97 - (w.avgDays - 1.4) * 0.035));
      return { code: w.code, name: w.name, ar: w.ar, zone: w.zone, orders: a.orders, rate: settled ? a.delivered / settled : bench };
    });
  }
  const total = sum(DAILY.slice(-n), 'orders');
  const weights = ALGERIA_WILAYAS.map((w) => {
    const c = Number(w.code);
    const big = { 16: 9, 31: 5.5, 25: 4, 19: 3.6, 9: 3.4, 15: 2.8, 6: 2.6, 35: 2.4, 23: 2.2, 5: 2 }[c] || 1;
    const south = w.zone === 'South' ? 0.45 : 1;
    return { w, k: big * south * (0.7 + ((c * 37) % 11) / 18) };
  });
  const kSum = weights.reduce((s, x) => s + x.k, 0);
  return weights.map(({ w, k }) => {
    const c = Number(w.code);
    const jitter = ((c * 37) % 11) / 11;
    const rate = Math.min(0.98, Math.max(0.74, 0.97 - (w.avgDays - 1.4) * 0.035 - jitter * 0.03));
    return { code: w.code, name: w.name, ar: w.ar, zone: w.zone, orders: Math.round((total * k) / kSum), rate };
  });
}

export const COURIERS = [
  { id: 'yalidine', name: 'Yalidine', wilayas: 42, rate: 0.931, days: 1.9, share: 0.58 },
  { id: 'zr', name: 'ZR Express', wilayas: 19, rate: 0.914, days: 2.3, share: 0.31 },
  { id: 'maystro', name: 'Maystro', wilayas: 8, rate: 0.902, days: 2.1, share: 0.11 },
];
