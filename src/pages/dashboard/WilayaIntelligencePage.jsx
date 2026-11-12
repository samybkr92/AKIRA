import React, { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Download, Search, Plus, Minus, Maximize2, ScanSearch, Truck, Clock, Lightbulb } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { ALGERIA_WILAYAS, SAMPLE_COMMUNES } from '../../data/algeriaWilayas';
import { byWilaya } from '../../data/analytics';
import { PageHeader, Panel, Segmented, fmt, fmtDZD, pct, compact, pick, downloadCSV } from '../../components/ui/kit';
import '../../styles/wilayas.css';

/* ==========================================================================
   Wilayas: a choropleth of the 69 real boundaries (OpenStreetMap, ODbL),
   the selected wilaya in detail, and the full ranking as a table.
   ========================================================================== */

const RANGES = [7, 30, 90];

/** Numbers and units read left to right, also inside Arabic text. */
const N = ({ children }) => <span dir="ltr" className="wi-num">{children}</span>;

const ZONES = {
  Capital: ['Grand Alger', 'Greater Algiers', 'الجزائر الكبرى'],
  North: ['Nord', 'North', 'الشمال'],
  East: ['Est', 'East', 'الشرق'],
  West: ['Ouest', 'West', 'الغرب'],
  Highlands: ['Hauts Plateaux', 'Highlands', 'الهضاب العليا'],
  South: ['Sud', 'South', 'الجنوب'],
  'Deep South': ['Grand Sud', 'Far South', 'الجنوب الكبير'],
};

/* Sequential ramps, one hue each, dark (low) to bright (high), stepped for the graphite surface. */
const RAMPS = {
  lime: ['#26310f', '#3f5614', '#62861a', '#98c624', '#d2ff3a'],
  coral: ['#2a1513', '#47201b', '#6e2e27', '#9e4035', '#d55a4d'],
  cyan: ['#0f2228', '#133d48', '#1b6576', '#2b9db4', '#5fe3ff'],
};

const METRICS = {
  orders: { short: ['Commandes', 'Orders', 'الطلبيات'], long: ['Commandes', 'Orders', 'الطلبيات'], ramp: 'lime', get: (w) => w.orders, f: (v) => fmt(v) },
  rate: { short: ['Livraison', 'Delivery', 'التسليم'], long: ['Taux de livraison', 'Delivery rate', 'نسبة التسليم'], ramp: 'lime', get: (w) => w.rate, f: (v) => pct(v) },
  returns: { short: ['Retours', 'Returns', 'المرتجعات'], long: ['Taux de retour', 'Return rate', 'نسبة المرتجعات'], ramp: 'coral', get: (w) => w.returnRate, f: (v) => pct(v) },
  revenue: { short: ['Revenu', 'Revenue', 'الإيرادات'], long: ['Revenu net', 'Net revenue', 'صافي الإيرادات'], ramp: 'lime', get: (w) => w.revenue, f: (v) => `${compact(v)} DZD` },
  cost: { short: ['Frais', 'Shipping', 'الشحن'], long: ['Frais à domicile', 'Home delivery fee', 'رسوم التوصيل للمنزل'], ramp: 'cyan', get: (w) => w.homeCost, f: (v) => fmtDZD(v) },
};

/* ---------------------------------------------------------------- data */
const code2 = (c) => String(Number(c)).padStart(2, '0');

function buildRows(range, orders) {
  const base = Object.fromEntries(byWilaya(range, orders || undefined).map((x) => [x.code, x]));
  return ALGERIA_WILAYAS.map((w) => {
    const c = Number(w.code);
    const b = base[w.code] || { orders: 0, rate: 0.9 };
    const returned = Math.round(b.orders * (1 - b.rate));
    const delivered = b.orders - returned;
    const basket = 6200 + ((c * 53) % 9) * 160;
    const north = w.zone === 'North' || w.zone === 'Capital';
    const raw = [
      { id: 'yalidine', name: 'Yalidine', share: 0.58, rate: b.rate + (((c * 13) % 5) - 1.6) / 100 },
      { id: 'zr', name: 'ZR Express', share: 0.31, rate: b.rate + (((c * 7) % 5) - 2.4) / 100 },
      ...(north ? [{ id: 'maystro', name: 'Maystro', share: 0.11, rate: b.rate + (((c * 3) % 5) - 2.8) / 100 }] : []),
    ];
    const shareSum = raw.reduce((s, x) => s + x.share, 0);
    const couriers = raw.map((x) => ({ ...x, rate: Math.min(0.99, Math.max(0.6, x.rate)), parcels: Math.round((b.orders * x.share) / shareSum) }));
    return {
      ...w,
      orders: b.orders,
      rate: b.rate,
      returnRate: 1 - b.rate,
      delivered,
      returned,
      revenue: delivered * basket,
      couriers,
    };
  });
}

/** Quantile classes (or one class per value when there are five values or fewer). */
function classify(values) {
  const s = [...values].sort((a, b) => a - b);
  const uniq = [...new Set(s)];
  const discrete = uniq.length <= 5;
  const th = discrete ? uniq.slice(1) : [...new Set([1, 2, 3, 4].map((i) => s[Math.floor((i * s.length) / 5)]))];
  const k = th.length + 1;
  const binOf = (v) => th.filter((t) => v >= t).length;
  const step = (i) => (k === 1 ? 4 : Math.round((i * 4) / (k - 1)));
  const ranges = Array.from({ length: k }, (_, i) => (discrete ? [uniq[i], uniq[i]] : [i === 0 ? s[0] : th[i - 1], i === k - 1 ? s[s.length - 1] : th[i]]));
  return { k, binOf, step, ranges, discrete };
}

/* ---------------------------------------------------------------- geometry
   Same projection as the 3D film: x = (lon - 2.6) cos 28°, y = -(lat - 28.2). One unit is about 111 km. */
const U = 10;
const KX = Math.cos((28 * Math.PI) / 180);
const px = (lon) => (lon - 2.6) * KX * U;
const py = (lat) => -(lat - 28.2) * U;
const KM_PER_UNIT = 111.3 / U;
const BOUNDS = { x0: px(-9.4), x1: px(12.7), y0: py(38.3), y1: py(18.3) };
BOUNDS.w = BOUNDS.x1 - BOUNDS.x0;
BOUNDS.h = BOUNDS.y1 - BOUNDS.y0;
const BASE = { x: BOUNDS.x0, y: BOUNDS.y0, w: BOUNDS.w, h: BOUNDS.h };

function buildShapes(geo) {
  return geo.map((g) => {
    let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity;
    const d = g.p.map((ring) => {
      let s = '';
      for (let i = 0; i < ring.length; i += 2) {
        const x = px(ring[i]); const y = py(ring[i + 1]);
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        s += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return `${s}Z`;
    }).join('');
    return { code: code2(g.c), d, cx: px(g.k[0]), cy: py(g.k[1]), box: { x0, y0, x1, y1 } };
  });
}

const NEIGHBOURS = [
  { lon: -5.6, lat: 31.6, t: ['Maroc', 'Morocco', 'المغرب'] },
  { lon: 9.85, lat: 34.2, t: ['Tunisie', 'Tunisia', 'تونس'] },
  { lon: 11.4, lat: 27.2, t: ['Libye', 'Libya', 'ليبيا'] },
  { lon: 8.6, lat: 19.3, t: ['Niger', 'Niger', 'النيجر'] },
  { lon: -1.2, lat: 19.0, t: ['Mali', 'Mali', 'مالي'] },
  { lon: -7.3, lat: 23.9, t: ['Mauritanie', 'Mauritania', 'موريتانيا'] },
];

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function clampView(v) {
  const w = Math.min(BASE.w, Math.max(BASE.w / 8, v.w));
  const h = (w * BASE.h) / BASE.w;
  const x = Math.min(BASE.x + BASE.w - w, Math.max(BASE.x, v.x));
  const y = Math.min(BASE.y + BASE.h - h, Math.max(BASE.y, v.y));
  return { x, y, w, h };
}

function fitView(box, pad = 1.35, maxZoom = 6) {
  const bw = Math.max(1, box.x1 - box.x0) * pad;
  const bh = Math.max(1, box.y1 - box.y0) * pad;
  const z = Math.max(1, Math.min(maxZoom, BASE.w / bw, BASE.h / bh));
  const w = BASE.w / z;
  const h = BASE.h / z;
  return clampView({ x: (box.x0 + box.x1) / 2 - w / 2, y: (box.y0 + box.y1) / 2 - h / 2, w, h });
}

const NORTH = { x0: px(-2.3), x1: px(8.9), y0: py(37.2), y1: py(33.9) };

/* ---------------------------------------------------------------- map */
const WilayaMap = memo(function WilayaMap({ shapes, rows, metric, cls, selected, onSelect, lang, flyTo }) {
  const L = (fr, en, ar) => pick(lang, fr, en, ar);
  const li = lang === 'ar' ? 2 : lang === 'en' ? 1 : 0;
  const m = METRICS[metric];
  const ramp = RAMPS[m.ramp];
  const byCode = useMemo(() => Object.fromEntries(rows.map((r) => [r.code, r])), [rows]);
  const shapeOf = useMemo(() => Object.fromEntries(shapes.map((s) => [s.code, s])), [shapes]);

  const wrap = useRef(null);
  const tip = useRef(null);
  const [view, setView] = useState(BASE);
  const viewRef = useRef(BASE);
  const [width, setWidth] = useState(600);
  const [hover, setHover] = useState(null);
  const [hint, setHint] = useState(false);
  const anim = useRef(0);
  const drag = useRef(null);

  const commit = useCallback((v) => { viewRef.current = v; setView(v); }, []);
  const animateTo = useCallback((target) => {
    cancelAnimationFrame(anim.current);
    const from = viewRef.current;
    const to = clampView(target);
    if (reduced()) { commit(to); return; }
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / 650);
      const e = ease(t);
      commit({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w + (to.w - from.w) * e, h: from.h + (to.h - from.h) * e });
      if (t < 1) anim.current = requestAnimationFrame(tick);
    };
    anim.current = requestAnimationFrame(tick);
  }, [commit]);
  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  // fly to a wilaya picked outside the map (table, search)
  useEffect(() => {
    if (!flyTo || !shapeOf[flyTo.code]) return;
    animateTo(fitView(shapeOf[flyTo.code].box, 2.8, 5));
  }, [flyTo, shapeOf, animateTo]);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth || 600));
    ro.observe(el);
    setWidth(el.clientWidth || 600);
    return () => ro.disconnect();
  }, []);

  const ppu = width / view.w; // screen px per map unit
  const zoom = BASE.w / view.w;
  const zoomed = zoom > 1.02;

  const toUnits = (clientX, clientY) => {
    const r = wrap.current.getBoundingClientRect();
    const v = viewRef.current;
    return { ux: v.x + ((clientX - r.left) / r.width) * v.w, uy: v.y + ((clientY - r.top) / r.height) * v.h, fx: (clientX - r.left) / r.width, fy: (clientY - r.top) / r.height };
  };
  const zoomAt = (factor, clientX, clientY, animated) => {
    const v = viewRef.current;
    const w = Math.min(BASE.w, Math.max(BASE.w / 8, v.w / factor));
    const h = (w * BASE.h) / BASE.w;
    let nx; let ny;
    if (clientX == null) { nx = v.x + v.w / 2 - w / 2; ny = v.y + v.h / 2 - h / 2; } else {
      const { ux, uy, fx, fy } = toUnits(clientX, clientY);
      nx = ux - fx * w; ny = uy - fy * h;
    }
    const next = clampView({ x: nx, y: ny, w, h });
    if (animated) animateTo(next); else { cancelAnimationFrame(anim.current); commit(next); }
  };

  // ctrl / cmd + wheel (and trackpad pinch) zooms; a plain wheel scrolls the page and shows a hint
  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    let t;
    const onWheel = (e) => {
      if (!(e.ctrlKey || e.metaKey)) { setHint(true); clearTimeout(t); t = setTimeout(() => setHint(false), 1400); return; }
      e.preventDefault();
      zoomAt(Math.exp(-e.deltaY * 0.0035), e.clientX, e.clientY, false);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => { el.removeEventListener('wheel', onWheel); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const codeAt = (target) => (target && target.dataset ? target.dataset.code : null);
  const placeTip = (clientX, clientY) => {
    const el = tip.current;
    if (!el || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const x = clientX - r.left; const y = clientY - r.top;
    const flip = x > r.width - 200;
    el.style.transform = `translate(${flip ? x - 196 : x + 16}px, ${Math.max(8, Math.min(r.height - 120, y - 20))}px)`;
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, v: viewRef.current, code: codeAt(e.target), moved: false, type: e.pointerType };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (d && d.id === e.pointerId) {
      const dx = e.clientX - d.x; const dy = e.clientY - d.y;
      if (!d.moved && Math.hypot(dx, dy) > 5 && zoomed) {
        d.moved = true;
        wrap.current.setPointerCapture(e.pointerId);
        setHover(null);
      }
      if (d.moved) {
        const r = wrap.current.getBoundingClientRect();
        cancelAnimationFrame(anim.current);
        commit(clampView({ ...d.v, x: d.v.x - (dx / r.width) * d.v.w, y: d.v.y - (dy / r.height) * d.v.h }));
        return;
      }
    }
    if (e.pointerType === 'touch') return;
    const c = codeAt(e.target);
    if (c !== hover) setHover(c);
    if (c) placeTip(e.clientX, e.clientY);
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    if (d.moved) { try { wrap.current.releasePointerCapture(e.pointerId); } catch { /* not captured */ } return; }
    if (!d.code) return;
    onSelect(d.code, 'map');
    // a wilaya too small to read at this zoom: bring it closer
    const s = shapeOf[d.code];
    const size = Math.max(s.box.x1 - s.box.x0, s.box.y1 - s.box.y0) * (width / viewRef.current.w);
    if (size < 34) animateTo(fitView(s.box, 2.4, 5));
  };

  const sel = shapeOf[selected];
  const hov = hover && hover !== selected ? shapeOf[hover] : null;
  const hoverRow = hover ? byCode[hover] : null;
  const hoverBin = hoverRow ? cls.binOf(m.get(hoverRow)) : -1;
  const pos = (x, y) => ({ left: `${((x - view.x) / view.w) * 100}%`, top: `${((y - view.y) / view.h) * 100}%` });

  // scale bar: the round distance that draws closest to 90 px
  const kmPerPx = KM_PER_UNIT / ppu;
  const km = [10, 20, 50, 100, 200, 500, 1000].reduce((b, k) => (Math.abs(k / kmPerPx - 90) < Math.abs(b / kmPerPx - 90) ? k : b), 200);

  const fs = 11 / ppu; // 11 screen px, whatever the zoom
  // labels, biggest wilayas first; a label that would overlap one already placed drops to its code, then to nothing
  const labels = useMemo(() => {
    const placed = [];
    const hit = (r) => placed.some((q) => r.x0 < q.x1 && r.x1 > q.x0 && r.y0 < q.y1 && r.y1 > q.y0);
    const out = [];
    const vx0 = view.x; const vy0 = view.y;
    const order = [...shapes].sort((a, b) => (b.box.x1 - b.box.x0) * (b.box.y1 - b.box.y0) - (a.box.x1 - a.box.x0) * (a.box.y1 - a.box.y0));
    const H = (width * BASE.h) / BASE.w;
    // keep clear of the selected pin and of the controls drawn over the map
    if (sel) placed.push({ x0: (sel.cx - vx0) * ppu - 70, x1: (sel.cx - vx0) * ppu + 70, y0: (sel.cy - vy0) * ppu - 46, y1: (sel.cy - vy0) * ppu + 4 });
    placed.push({ x0: 0, x1: Math.min(200, width * 0.5), y0: 0, y1: 52 }, { x0: width - 56, x1: width, y0: H - 128, y1: H }, { x0: 0, x1: 120, y0: H - 40, y1: H });
    const inside = (r) => r.x0 > 4 && r.x1 < width - 4 && r.y0 > 4 && r.y1 < H - 4;
    for (const s of order) {
      const bw = (s.box.x1 - s.box.x0) * ppu;
      const bh = (s.box.y1 - s.box.y0) * ppu;
      if (Math.min(bw, bh) < 18 || s.code === selected) continue;
      const sx = (s.cx - vx0) * ppu; const sy = (s.cy - vy0) * ppu;
      const r = byCode[s.code];
      const name = lang === 'ar' ? r.ar : r.name;
      const val = m.f(m.get(r));
      const tw = Math.max(name.length, val.length) * 7.3 + 12;
      const big = { x0: sx - tw / 2, x1: sx + tw / 2, y0: sy - 15, y1: sy + 15 };
      const small = { x0: sx - 12, x1: sx + 12, y0: sy - 9, y1: sy + 9 };
      let named = false;
      if (bw > 70 && bh > 32 && inside(big) && !hit(big)) { named = true; placed.push(big); } else if (inside(small) && !hit(small)) placed.push(small); else continue;
      out.push({ s, r, name, val, named, dark: cls.step(cls.binOf(m.get(r))) >= 3 });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shapes, byCode, view, width, metric, cls, lang, selected]);

  return (
    <div className="wi-map-shell">
      <div
        ref={wrap}
        className={`wi-map${zoomed ? ' is-zoomed' : ''}${drag.current?.moved ? ' is-dragging' : ''}`}
        style={{ aspectRatio: `${BASE.w} / ${BASE.h}` }}
        dir="ltr"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null; }}
        onPointerLeave={(e) => { if (e.pointerType !== 'touch') setHover(null); }}
        onDoubleClick={(e) => zoomAt(2, e.clientX, e.clientY, true)}
      >
        <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={L('Carte des 69 wilayas', 'Map of the 69 wilayas', 'خريطة الولايات 69')}>
          <defs>
            <radialGradient id="wi-sea" cx="50%" cy="0%" r="80%">
              <stop offset="0%" stopColor="#5fe3ff" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#5fe3ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x={BASE.x} y={BASE.y} width={BASE.w} height={py(36.6) - BASE.y} fill="url(#wi-sea)" />
          <g className="wi-grat">
            {[-5, 0, 5, 10].map((lon) => <line key={`o${lon}`} x1={px(lon)} x2={px(lon)} y1={BASE.y} y2={BASE.y + BASE.h} />)}
            {[20, 25, 30, 35].map((lat) => <line key={`a${lat}`} x1={BASE.x} x2={BASE.x + BASE.w} y1={py(lat)} y2={py(lat)} />)}
          </g>
          <g className="wi-ctx" fontSize={10 / ppu}>
            <text x={px(8.1)} y={py(37.75)} className="is-sea">{L('Mer Méditerranée', 'Mediterranean Sea', 'البحر الأبيض المتوسط')}</text>
            {NEIGHBOURS.map((n) => <text key={n.t[1]} x={px(n.lon)} y={py(n.lat)}>{n.t[li]}</text>)}
          </g>
          {/* the country's outline, drawn under the wilayas */}
          <g className="wi-halo">{shapes.map((s) => <path key={s.code} d={s.d} />)}</g>
          <g className="wi-fill">
            {shapes.map((s) => {
              const r = byCode[s.code];
              const fill = ramp[cls.step(cls.binOf(m.get(r)))];
              return <path key={s.code} d={s.d} data-code={s.code} style={{ fill }} />;
            })}
          </g>
          {sel && <path className="wi-sel" d={sel.d} />}
          {hov && <path className="wi-hov" d={hov.d} />}
          <g className="wi-labels" fontSize={fs} strokeWidth={2.4 / ppu}>
            {labels.map(({ s, name, val, dark, named }) => (
              <text key={s.code} x={s.cx} y={s.cy} className={dark ? 'is-dark' : ''}>
                {named ? (
                  <>
                    <tspan x={s.cx} dy={-0.55 * fs}>{name}</tspan>
                    <tspan x={s.cx} dy={1.2 * fs} className="is-val">{val}</tspan>
                  </>
                ) : s.code}
              </text>
            ))}
          </g>
        </svg>

        {sel && byCode[selected] && (
          <div className={`wi-pin${(sel.cy - view.y) * ppu < 52 ? ' is-below' : ''}`} style={pos(sel.cx, sel.cy)} aria-hidden="true">
            <i />
            <span><b>{lang === 'ar' ? byCode[selected].ar : byCode[selected].name}</b><em><N>{m.f(m.get(byCode[selected]))}</N></em></span>
          </div>
        )}

        <div ref={tip} className={`ui-tooltip wi-tip${hoverRow ? ' is-on' : ''}`} role="presentation">
          {hoverRow && (
            <>
              <b>{hoverRow.code} · {lang === 'ar' ? hoverRow.ar : hoverRow.name}</b>
              <span><i style={{ background: ramp[cls.step(hoverBin)] }} />{m.long[li]}<em><N>{m.f(m.get(hoverRow))}</N></em></span>
              {metric !== 'orders' && <span>{L('Commandes', 'Orders', 'الطلبيات')}<em><N>{fmt(hoverRow.orders)}</N></em></span>}
              {metric !== 'rate' && <span>{L('Livraison', 'Delivery', 'التسليم')}<em><N>{pct(hoverRow.rate)}</N></em></span>}
            </>
          )}
        </div>

        <div className="wi-ctrl" onPointerDown={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => zoomAt(1.8, null, null, true)} aria-label={L('Zoomer', 'Zoom in', 'تكبير')} title={L('Zoomer', 'Zoom in', 'تكبير')}><Plus size={16} /></button>
          <button type="button" onClick={() => zoomAt(1 / 1.8, null, null, true)} disabled={!zoomed} aria-label={L('Dézoomer', 'Zoom out', 'تصغير')} title={L('Dézoomer', 'Zoom out', 'تصغير')}><Minus size={16} /></button>
          <button type="button" onClick={() => animateTo(BASE)} disabled={!zoomed} aria-label={L('Tout le pays', 'Whole country', 'كل البلاد')} title={L('Tout le pays', 'Whole country', 'كل البلاد')}><Maximize2 size={15} /></button>
        </div>
        <button type="button" className="wi-north" onPointerDown={(e) => e.stopPropagation()} onClick={() => animateTo(fitView(NORTH, 1.08, 6))}>
          <ScanSearch size={15} />{L('Zoom sur le Nord', 'Zoom to the North', 'تكبير الشمال')}
        </button>

        <div className="wi-scale" aria-hidden="true"><i style={{ width: km / kmPerPx }} /><span>{fmt(km)} km</span></div>
        <div className={`wi-hint${hint ? ' is-on' : ''}`} aria-hidden="true">{L('Ctrl + molette pour zoomer', 'Ctrl + scroll to zoom', 'Ctrl + العجلة للتكبير')}</div>
      </div>

      <div className="wi-legend">
        <span className="wi-legend-title">{m.long[li]}</span>
        <ol>
          {cls.ranges.map((rg, i) => (
            <li key={i} className={hoverBin === i ? 'is-on' : ''}>
              <i style={{ background: ramp[cls.step(i)] }} />
              <N>{cls.discrete ? m.f(rg[0]) : i === 0 ? `< ${m.f(rg[1])}` : i === cls.k - 1 ? `≥ ${m.f(rg[0])}` : `${m.f(rg[0])} – ${m.f(rg[1])}`}</N>
            </li>
          ))}
        </ol>
        <small>{L('Limites © OpenStreetMap (ODbL)', 'Boundaries © OpenStreetMap (ODbL)', 'الحدود © OpenStreetMap (ODbL)')}</small>
      </div>
    </div>
  );
});

/* ---------------------------------------------------------------- page */
export default function WilayaIntelligencePage() {
  const { language, isLive, orders } = useAkira();
  const lang = language;
  const li = lang === 'ar' ? 2 : lang === 'en' ? 1 : 0;
  const L = (fr, en, ar) => pick(lang, fr, en, ar);

  const [range, setRange] = useState(30);
  const [metric, setMetric] = useState('rate');
  const [selected, setSelected] = useState('16');
  const [flyTo, setFlyTo] = useState(null);
  const [query, setQuery] = useState('');
  const [zone, setZone] = useState('all');
  const [shapes, setShapes] = useState(null);
  const mapRef = useRef(null);

  useEffect(() => {
    let live = true;
    import('../../data/algeriaGeo.json').then((mod) => { if (live) setShapes(buildShapes(mod.default)); });
    return () => { live = false; };
  }, []);

  const rows = useMemo(() => buildRows(range, isLive ? orders : null), [range, isLive, orders]);
  const m = METRICS[metric];
  const cls = useMemo(() => classify(rows.map(m.get)), [rows, m]);

  const ranked = useMemo(() => [...rows].sort((a, b) => m.get(b) - m.get(a)), [rows, m]);
  const rateRank = useMemo(() => Object.fromEntries([...rows].sort((a, b) => b.rate - a.rate).map((r, i) => [r.code, i + 1])), [rows]);
  const q = query.trim().toLowerCase();
  const shown = ranked.filter((w) => (zone === 'all' || w.zone === zone || (zone === 'South' && w.zone === 'Deep South'))
    && (!q || w.name.toLowerCase().includes(q) || w.code.includes(q) || w.ar.includes(query.trim())));

  const tot = useMemo(() => {
    const orders = rows.reduce((s, r) => s + r.orders, 0);
    const delivered = rows.reduce((s, r) => s + r.orders * r.rate, 0);
    const risky = rows.filter((r) => r.rate < 0.85).length;
    const fee = orders ? rows.reduce((s, r) => s + r.homeCost * r.orders, 0) / orders : 0;
    const best = [...rows].sort((a, b) => b.rate - a.rate)[0];
    return { orders, rate: orders ? delivered / orders : 0, risky, fee, best };
  }, [rows]);

  const w = rows.find((r) => r.code === selected) || rows[0];
  const sample = SAMPLE_COMMUNES[w.code];
  const sampleSum = sample ? sample.reduce((s, c) => s + c.orders, 0) : 1;
  const communes = sample
    ? sample.map((c) => ({ name: c.name, orders: Math.round((c.orders / sampleSum) * w.orders), rate: c.deliveryRate / 100 })).sort((a, b) => b.orders - a.orders)
    : [
      { name: L(`${w.name} (chef-lieu)`, `${w.name} (capital)`, `${w.ar} (المقر)`), orders: Math.round(w.orders * 0.58), rate: Math.min(0.99, w.rate + 0.02) },
      { name: L('Communes urbaines', 'Urban communes', 'البلديات الحضرية'), orders: Math.round(w.orders * 0.27), rate: w.rate - 0.015 },
      { name: L('Communes rurales', 'Rural communes', 'البلديات الريفية'), orders: Math.round(w.orders * 0.15), rate: Math.max(0.6, w.rate - 0.06) },
    ];
  const bestCourier = [...w.couriers].sort((a, b) => b.rate - a.rate)[0];
  const tip = w.rate >= 0.92
    ? L('Wilaya saine. Gardez la livraison à domicile et la confirmation automatique.', 'A healthy wilaya. Keep home delivery and automatic confirmation.', 'ولاية سليمة. حافظ على التوصيل للمنزل والتأكيد التلقائي.')
    : w.rate >= 0.85
      ? L(`À surveiller : confirmez sur WhatsApp avant l'envoi et privilégiez ${bestCourier.name} (${pct(bestCourier.rate)}).`, `Keep an eye on it: confirm on WhatsApp before shipping and prefer ${bestCourier.name} (${pct(bestCourier.rate)}).`, `تحت المراقبة: أكّد عبر واتساب قبل الشحن وفضّل ${bestCourier.name} (${pct(bestCourier.rate)}).`)
      : L(`À risque : passez en stop-desk, exigez la confirmation et expédiez avec ${bestCourier.name} (${pct(bestCourier.rate)}).`, `At risk: switch to stop-desk, require confirmation and ship with ${bestCourier.name} (${pct(bestCourier.rate)}).`, `ولاية خطرة: انتقل إلى التسليم في المكتب، اشترط التأكيد واشحن مع ${bestCourier.name} (${pct(bestCourier.rate)}).`);
  const tone = w.rate >= 0.92 ? 'ok' : w.rate >= 0.85 ? 'warn' : 'bad';

  const select = useCallback((code, from) => {
    setSelected(code);
    if (from !== 'map') {
      setFlyTo({ code, t: Date.now() });
      mapRef.current?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const exportCsv = () => {
    downloadCSV(`akira-wilayas-${range}j.csv`, [
      ['code', 'wilaya', 'arabe', 'zone', 'commandes', 'livrees', 'retournees', 'taux_livraison', 'stop_desk_dzd', 'domicile_dzd', 'delai_jours', 'revenu_net_dzd'],
      ...ranked.map((r) => [r.code, r.name, r.ar, r.zone, r.orders, r.delivered, r.returned, (r.rate * 100).toFixed(1), r.stopDeskCost, r.homeCost, r.avgDays, r.revenue]),
    ]);
  };

  const sortHead = (id, label, num = true, extra = '') => (
    <th className={`${num ? 'is-num ' : ''}${metric === id ? 'is-sorted ' : ''}${extra}`} aria-sort={metric === id ? 'descending' : 'none'}>
      <button type="button" onClick={() => setMetric(id)}>{label}{metric === id && <span aria-hidden="true">↓</span>}</button>
    </th>
  );

  return (
    <div className="ui-page wi">
      <PageHeader
        title={L('Wilayas', 'Wilayas', 'الولايات')}
        sub={L(
          `Livraison, retours et frais de port sur les 69 wilayas · ${range} derniers jours${isLive ? '' : ' · données de démonstration'}`,
          `Delivery, returns and shipping fees across the 69 wilayas · last ${range} days${isLive ? '' : ' · demo data'}`,
          `التسليم والمرتجعات ورسوم الشحن في 69 ولاية · آخر ${range} يوماً${isLive ? '' : ' · بيانات تجريبية'}`,
        )}
        actions={(
          <>
            <Segmented label={L('Période', 'Range', 'الفترة')} value={range} onChange={setRange} options={RANGES.map((r) => ({ id: r, label: L(`${r} j`, `${r}d`, `${r} يوم`) }))} />
            <button type="button" className="ui-btn" onClick={exportCsv}><Download size={15} />{L('Exporter', 'Export', 'تصدير')}</button>
          </>
        )}
      />

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        <div className="ui-kpi">
          <span className="ui-kpi-label">{L('Commandes', 'Orders', 'الطلبيات')}</span>
          <span className="ui-kpi-value"><N>{fmt(tot.orders)}</N></span>
          <span className="ui-kpi-note">{L('sur 69 wilayas', 'across 69 wilayas', 'في 69 ولاية')}</span>
        </div>
        <div className="ui-kpi">
          <span className="ui-kpi-label">{L('Taux de livraison national', 'National delivery rate', 'نسبة التسليم الوطنية')}</span>
          <span className="ui-kpi-value"><N>{pct(tot.rate)}</N></span>
          <span className="ui-kpi-note">{L('Meilleure', 'Best', 'الأفضل')} : {lang === 'ar' ? tot.best.ar : tot.best.name} · <N>{pct(tot.best.rate)}</N></span>
        </div>
        <div className="ui-kpi">
          <span className="ui-kpi-label">{L('Wilayas à risque', 'Wilayas at risk', 'ولايات خطرة')}</span>
          <span className={`ui-kpi-value${tot.risky ? ' wi-warn' : ''}`}><N>{tot.risky}<small>/ 69</small></N></span>
          <span className="ui-kpi-note">{L('livraison sous 85 %', 'delivery below 85 %', 'تسليم أقل من')}{lang === 'ar' && <> <N>85 %</N></>}</span>
        </div>
        <div className="ui-kpi">
          <span className="ui-kpi-label">{L('Frais à domicile moyens', 'Average home delivery fee', 'متوسط رسوم التوصيل')}</span>
          <span className="ui-kpi-value"><N>{fmt(tot.fee)}<small>DZD</small></N></span>
          <span className="ui-kpi-note">{L('pondérés par les commandes', 'weighted by orders', 'مرجّحة بالطلبيات')}</span>
        </div>
      </section>

      <div className="wi-grid">
        <div ref={mapRef} className="wi-map-anchor">
          <Panel
            title={L('Carte des 69 wilayas', 'Map of the 69 wilayas', 'خريطة الولايات 69')}
            sub={L('Survolez pour comparer, cliquez pour le détail.', 'Hover to compare, click for details.', 'مرّر للمقارنة، اضغط للتفاصيل.')}
            className="wi-panel"
          >
            <div className="wi-metrics">
              <Segmented label={L('Indicateur', 'Metric', 'المؤشر')} value={metric} onChange={setMetric} options={Object.entries(METRICS).map(([id, x]) => ({ id, label: x.short[li] }))} />
            </div>
            {shapes ? (
              <WilayaMap shapes={shapes} rows={rows} metric={metric} cls={cls} selected={selected} onSelect={select} lang={lang} flyTo={flyTo} />
            ) : (
              <div className="wi-map wi-map--loading" style={{ aspectRatio: `${BASE.w} / ${BASE.h}` }} aria-busy="true" />
            )}
          </Panel>
        </div>

        <aside className="ui-panel wi-detail" aria-live="polite">
          <div className="wi-d-head">
            <span className="wi-d-code">{w.code}</span>
            <div>
              <h2>{lang === 'ar' ? w.ar : w.name}{lang !== 'ar' && <span lang="ar">{w.ar}</span>}</h2>
              <p>{ZONES[w.zone]?.[li] || w.zone} · {L(`${rateRank[w.code]}${rateRank[w.code] === 1 ? 're' : 'e'} sur 69 en livraison`, `#${rateRank[w.code]} of 69 for delivery`, `المرتبة ${rateRank[w.code]} من 69 في التسليم`)}</p>
            </div>
          </div>

          <div className="wi-d-stats">
            <div><span>{L('Commandes', 'Orders', 'الطلبيات')}</span><b><N>{fmt(w.orders)}</N></b></div>
            <div><span>{L('Taux de livraison', 'Delivery rate', 'نسبة التسليم')}</span><b className={`is-${tone}`}><N>{pct(w.rate)}</N></b></div>
            <div><span>{L('Taux de retour', 'Return rate', 'نسبة المرتجعات')}</span><b><N>{pct(w.returnRate)}</N></b></div>
            <div><span>{L('Revenu net', 'Net revenue', 'صافي الإيرادات')}</span><b><N>{compact(w.revenue)}<small>DZD</small></N></b></div>
          </div>

          <div className="wi-d-fees">
            <div><Truck size={15} /><span>{L('Stop-desk', 'Stop-desk', 'المكتب')}</span><b><N>{fmtDZD(w.stopDeskCost)}</N></b></div>
            <div><Truck size={15} /><span>{L('Domicile', 'Home', 'المنزل')}</span><b><N>{fmtDZD(w.homeCost)}</N></b></div>
            <div><Clock size={15} /><span>{L('Délai moyen', 'Average time', 'متوسط المدة')}</span><b><N>{fmt(w.avgDays, 1)}</N> {L('j', 'd', 'يوم')}</b></div>
          </div>

          <div className="wi-d-block">
            <h3>{L('Transporteurs', 'Couriers', 'شركات التوصيل')}</h3>
            <ul className="wi-bars">
              {w.couriers.map((c) => (
                <li key={c.id}>
                  <span className="wi-bars-name">{c.name}</span>
                  <span className="wi-bars-track"><i style={{ width: `${Math.max(4, ((c.rate - 0.6) / 0.4) * 100)}%` }} className={c.id === bestCourier.id ? 'is-best' : ''} /></span>
                  <b><N>{pct(c.rate)}</N></b>
                  <small>{fmt(c.parcels)} {L('colis', c.parcels === 1 ? 'parcel' : 'parcels', 'طرد')}</small>
                </li>
              ))}
            </ul>
          </div>

          <div className="wi-d-block">
            <h3>{L('Communes', 'Communes', 'البلديات')}</h3>
            <ul className="wi-communes">
              {communes.slice(0, 5).map((c) => (
                <li key={c.name}><span>{c.name}</span><small>{fmt(c.orders)}</small><b><N>{pct(c.rate)}</N></b></li>
              ))}
            </ul>
          </div>

          <p className={`wi-advice is-${tone}`}><Lightbulb size={16} /><span>{tip}</span></p>
        </aside>
      </div>

      <Panel
        flush
        title={L('Classement des 69 wilayas', 'Ranking of the 69 wilayas', 'ترتيب الولايات 69')}
        sub={L(`Trié par ${m.long[0].toLowerCase()} · cliquez une ligne pour la voir sur la carte`, `Sorted by ${m.long[1].toLowerCase()} · click a row to see it on the map`, `مرتبة حسب ${m.long[2]} · اضغط على سطر لرؤيته على الخريطة`)}
        actions={(
          <div className="wi-filters">
            <label className="ui-input"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={L('Rechercher une wilaya', 'Search a wilaya', 'ابحث عن ولاية')} aria-label={L('Rechercher une wilaya', 'Search a wilaya', 'ابحث عن ولاية')} /></label>
            <select className="ui-select" value={zone} onChange={(e) => setZone(e.target.value)} aria-label={L('Zone', 'Zone', 'المنطقة')}>
              <option value="all">{L('Toutes les zones', 'All zones', 'كل المناطق')}</option>
              {['Capital', 'North', 'East', 'West', 'Highlands', 'South'].map((z) => <option key={z} value={z}>{z === 'South' ? L('Sud et Grand Sud', 'South and Far South', 'الجنوب والجنوب الكبير') : ZONES[z][li]}</option>)}
            </select>
          </div>
        )}
      >
        <div className="ui-table-wrap wi-table">
          <table className="ui-table">
            <thead>
              <tr>
                <th className="is-tight">#</th>
                <th>{L('Wilaya', 'Wilaya', 'الولاية')}</th>
                {sortHead('orders', L('Commandes', 'Orders', 'الطلبيات'))}
                {sortHead('rate', L('Livraison', 'Delivery', 'التسليم'))}
                {sortHead('returns', L('Retours', 'Returns', 'المرتجعات'))}
                <th className="is-num wi-hide-sm">{L('Stop-desk', 'Stop-desk', 'المكتب')}</th>
                {sortHead('cost', L('Domicile', 'Home', 'المنزل'), true, 'wi-hide-sm')}
                <th className="is-num wi-hide-sm">{L('Délai', 'Time', 'المدة')}</th>
                {sortHead('revenue', L('Revenu net', 'Net revenue', 'صافي الإيرادات'), true, 'wi-hide-sm')}
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.code} className={r.code === selected ? 'is-selected' : ''} onClick={() => select(r.code, 'table')}>
                  <td className="is-tight ui-mono">{ranked.indexOf(r) + 1}</td>
                  <td>
                    <span className="wi-cell">
                      <i style={{ background: RAMPS[m.ramp][cls.step(cls.binOf(m.get(r)))] }} />
                      <span className="ui-mono">{r.code}</span>
                      <span className="ui-cell"><b>{lang === 'ar' ? r.ar : r.name}</b><small>{ZONES[r.zone]?.[li] || r.zone}</small></span>
                    </span>
                  </td>
                  <td className="is-num">{fmt(r.orders)}</td>
                  <td className="is-num">
                    <span className={`wi-rate is-${r.rate >= 0.92 ? 'ok' : r.rate >= 0.85 ? 'warn' : 'bad'}`}><i><em style={{ width: `${((r.rate - 0.6) / 0.4) * 100}%` }} /></i><N>{pct(r.rate)}</N></span>
                  </td>
                  <td className="is-num"><N>{pct(r.returnRate)}</N></td>
                  <td className="is-num wi-hide-sm">{fmt(r.stopDeskCost)}</td>
                  <td className="is-num wi-hide-sm">{fmt(r.homeCost)}</td>
                  <td className="is-num wi-hide-sm"><N>{fmt(r.avgDays, 1)}</N> {L('j', 'd', 'ي')}</td>
                  <td className="is-num wi-strong wi-hide-sm"><N>{compact(r.revenue)}</N></td>
                </tr>
              ))}
              {shown.length === 0 && (
                <tr className="wi-none"><td colSpan={9}>{L('Aucune wilaya ne correspond.', 'No wilaya matches.', 'لا توجد ولاية مطابقة.')}</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="ui-table-foot">
          <span>{L(`${shown.length} wilayas affichées`, `${shown.length} wilayas shown`, `${shown.length} ولاية معروضة`)}</span>
          <span>{L('Montants en DZD', 'Amounts in DZD', 'المبالغ بالدينار')}</span>
        </div>
      </Panel>
    </div>
  );
}

