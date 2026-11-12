import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

/* ==========================================================================
   Akira app kit: the small set of primitives every app screen is built from.
   Styles live in src/styles/ui.css (prefix ui-).
   ========================================================================== */

export const fmt = (n, d = 0) =>
  (d ? Number(n).toFixed(d) : Math.round(n)).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ | /g, ' ');
export const fmtDZD = (n) => `${fmt(n)} DZD`;
export const pct = (v, d = 1) => `${fmt(v * 100, d)} %`;
export const compact = (n) => (n >= 1e6 ? `${fmt(n / 1e6, 1)} M` : n >= 1e4 ? `${fmt(n / 1e3, 0)} k` : fmt(n));

const LOCALE = { fr: 'fr-FR', en: 'en-GB', ar: 'ar-DZ' };
export const dateShort = (iso, lang = 'fr') => new Date(iso).toLocaleDateString(LOCALE[lang] || 'fr-FR', { day: 'numeric', month: 'short' });
export const dateTime = (iso, lang = 'fr') => new Date(iso).toLocaleString(LOCALE[lang] || 'fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
export const pick = (lang, fr, en, ar) => (lang === 'ar' ? ar : lang === 'en' ? en : fr);

/* ---------- layout ---------- */
export function PageHeader({ title, sub, actions, children }) {
  return (
    <header className="ui-head">
      <div className="ui-head-row">
        <div className="ui-head-txt">
          <h1>{title}</h1>
          {sub && <p>{sub}</p>}
        </div>
        {actions && <div className="ui-head-actions">{actions}</div>}
      </div>
      {children}
    </header>
  );
}

export function Panel({ title, sub, actions, children, flush = false, className = '' }) {
  return (
    <section className={`ui-panel${flush ? ' is-flush' : ''} ${className}`}>
      {(title || actions) && (
        <div className="ui-panel-head">
          <div>
            {title && <h2>{title}</h2>}
            {sub && <p>{sub}</p>}
          </div>
          {actions && <div className="ui-panel-actions">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function Segmented({ value, onChange, options, label }) {
  return (
    <div className="ui-seg" role="tablist" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="tab" aria-selected={value === o.id} className={value === o.id ? 'is-on' : ''} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Tabs({ value, onChange, items }) {
  return (
    <div className="ui-tabs" role="tablist">
      {items.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={value === t.id} className={value === t.id ? 'is-on' : ''} onClick={() => onChange(t.id)}>
          <span>{t.label}</span>
          {t.count != null && <i>{t.count}</i>}
        </button>
      ))}
    </div>
  );
}

/* ---------- status & scores ---------- */
const STATUS = {
  Pending: ['warn', 'À confirmer', 'To confirm', 'للتأكيد'],
  Shipped: ['info', 'En transit', 'In transit', 'في الطريق'],
  'In Transit': ['info', 'En transit', 'In transit', 'في الطريق'],
  Delivered: ['ok', 'Livrée', 'Delivered', 'تم التسليم'],
  Returned: ['bad', 'Retournée', 'Returned', 'مرتجعة'],
  Cancelled: ['off', 'Annulée', 'Cancelled', 'ملغاة'],
};
export const statusLabel = (s, lang) => {
  const x = STATUS[s] || STATUS.Pending;
  return pick(lang, x[1], x[2], x[3]);
};
export function Status({ status, lang = 'fr' }) {
  const x = STATUS[status] || STATUS.Pending;
  return <span className={`ui-status is-${x[0]}`}><i />{pick(lang, x[1], x[2], x[3])}</span>;
}

export const riskTier = (s) => (s >= 75 ? 'ok' : s >= 50 ? 'warn' : 'bad');
export function Risk({ score }) {
  return (
    <span className={`ui-risk is-${riskTier(score)}`} title={`${score}/100`}>
      <span className="ui-risk-bar"><i style={{ width: `${score}%` }} /></span>
      <b>{score}</b>
    </span>
  );
}

export function Delta({ value, kind = 'pct', inverse = false }) {
  if (value == null || !isFinite(value)) return null;
  const good = inverse ? value < 0 : value > 0;
  const txt = kind === 'pts' ? `${value > 0 ? '+' : ''}${fmt(value * 100, 1)} pts` : `${value > 0 ? '+' : ''}${fmt(value * 100, 1)} %`;
  return <span className={`ui-delta ${Math.abs(value) < 0.0005 ? '' : good ? 'is-up' : 'is-down'}`}>{txt}</span>;
}

/* ---------- charts (SVG, dark-validated palette) ---------- */
export const CHART = { ok: '#73a012', info: '#2e96c0', bad: '#d14e45', line: '#d2ff3a' };

export function Sparkline({ data, height = 36, color = CHART.line }) {
  const id = useMemo(() => `sp${Math.random().toString(36).slice(2, 8)}`, []);
  const pts = data.map((v, i) => [i, v]).filter(([, v]) => v != null);
  if (pts.length < 2) return null;
  const W = 120;
  const ys = pts.map((p) => p[1]);
  const lo = Math.min(...ys), hi = Math.max(...ys);
  const x = (i) => (i / (data.length - 1)) * (W - 6) + 3;
  const y = (v) => height - 5 - ((v - lo) / (hi - lo || 1)) * (height - 10);
  const line = pts.map(([i, v], k) => `${k ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const last = pts[pts.length - 1];
  return (
    <svg className="ui-spark" viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity=".18" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line}L${x(last[0])},${height}L${x(pts[0][0])},${height}Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function niceMax(v) {
  if (v <= 0) return 10;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

/** Stacked columns per day, one shared axis, 2px surface gaps, hover tooltip per day. */
export function StackedColumns({ data, series, lang = 'fr', height = 240 }) {
  const wrap = useRef(null);
  const [w, setW] = useState(720);
  const [hover, setHover] = useState(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const padL = 40, padB = 26, padT = 8;
  const plotW = w - padL, plotH = height - padB - padT;
  const totals = data.map((d) => series.reduce((s, k) => s + d[k.key], 0));
  const step = niceMax((Math.max(...totals) * 1.05) / 4);
  const max = step * Math.ceil((Math.max(...totals) * 1.05) / step);
  const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step);
  const slot = plotW / data.length;
  const bw = Math.max(3, Math.min(24, slot * 0.62));
  const y = (v) => padT + plotH - (v / max) * plotH;
  const labelEvery = Math.ceil(data.length / 7);
  return (
    <div className="ui-chart" ref={wrap}>
      <svg width={w} height={height} role="img" aria-label={series.map((s) => s.label).join(', ')}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={w} y1={y(t)} y2={y(t)} className="ui-grid" />
            <text x={padL - 10} y={y(t) + 4} textAnchor="end" className="ui-tick">{compact(t)}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = padL + slot * i + slot / 2;
          let acc = 0;
          const segs = series.map((s, k) => {
            const v = d[s.key];
            const y0 = y(acc), y1 = y(acc + v);
            acc += v;
            const top = k === series.length - 1 || series.slice(k + 1).every((n) => d[n.key] === 0);
            const h = Math.max(0, y0 - y1 - (acc > v ? 2 : 0));
            if (v <= 0 || h <= 0) return null;
            const r = top ? Math.min(4, h, bw / 2) : 0;
            const x0 = cx - bw / 2, yy = y1;
            const path = r
              ? `M${x0},${yy + h}V${yy + r}Q${x0},${yy} ${x0 + r},${yy}H${x0 + bw - r}Q${x0 + bw},${yy} ${x0 + bw},${yy + r}V${yy + h}Z`
              : `M${x0},${yy}H${x0 + bw}V${yy + h}H${x0}Z`;
            return <path key={s.key} d={path} fill={s.color} />;
          });
          return (
            <g key={d.date} className={hover !== null && hover !== i ? 'is-dim' : ''}>
              {segs}
              {i % labelEvery === 0 && <text x={cx} y={height - 6} textAnchor="middle" className="ui-tick">{dateShort(d.date, lang)}</text>}
              <rect x={padL + slot * i} y={padT} width={slot} height={plotH} fill="transparent" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} />
            </g>
          );
        })}
        <line x1={padL} x2={w} y1={y(0)} y2={y(0)} className="ui-axis" />
      </svg>
      {hover !== null && (
        <div className="ui-tooltip" style={{ left: Math.min(w - 190, Math.max(0, padL + slot * hover + slot / 2 - 90)), top: 0 }}>
          <b>{dateShort(data[hover].date, lang)}</b>
          {series.slice().reverse().map((s) => (
            <span key={s.key}><i style={{ background: s.color }} />{s.label}<em>{fmt(data[hover][s.key])}</em></span>
          ))}
          <span className="ui-tooltip-tot">{pick(lang, 'Total', 'Total', 'المجموع')}<em>{fmt(totals[hover])}</em></span>
        </div>
      )}
    </div>
  );
}

/** Horizontal bars from a zero baseline, value at the tip, one colour for one series. */
export function BarList({ items, format = fmt, color = CHART.ok }) {
  const max = Math.max(...items.map((i) => i.value)) || 1;
  return (
    <ul className="ui-barlist">
      {items.map((it) => (
        <li key={it.key} title={it.title}>
          <span className="ui-barlist-label">{it.label}</span>
          <span className="ui-barlist-track">
            <i style={{ width: `${(it.value / max) * 100}%`, background: color }} />
            <b>{format(it.value)}</b>
          </span>
          {it.aside && <span className="ui-barlist-aside">{it.aside}</span>}
        </li>
      ))}
    </ul>
  );
}

export function Legend({ series }) {
  return (
    <div className="ui-legend">
      {series.map((s) => <span key={s.key}><i style={{ background: s.color }} />{s.label}</span>)}
    </div>
  );
}

/* ---------- inputs ---------- */
export function Toggle({ checked, onChange, label, hint }) {
  return (
    <label className="ui-toggle">
      <span className="ui-toggle-txt">
        <b>{label}</b>
        {hint && <small>{hint}</small>}
      </span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <i aria-hidden="true" />
    </label>
  );
}

/** Builds a UTF-8 CSV (with BOM so Excel reads Arabic and accents) and downloads it. */
export function downloadCSV(filename, rows) {
  const esc = (v) => {
    const s = v == null ? '' : String(v);
    return /[";\n,]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = rows.map((r) => r.map(esc).join(';')).join('\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- feedback ---------- */
export function Empty({ icon: Icon, title, text, action }) {
  return (
    <div className="ui-empty">
      {Icon && <span className="ui-empty-ic"><Icon size={20} /></span>}
      <b>{title}</b>
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}

export function Drawer({ open, onClose, title, sub, children, footer }) {
  // Rendered at the app root: the page's entrance animation leaves a transform on <main>, which would
  // make `position: fixed` relative to the page instead of the screen (the drawer vanished when scrolled).
  const [host, setHost] = useState(null);
  useEffect(() => { setHost(document.querySelector('.app') || document.body); }, []);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  const node = (
    <div className={`ui-drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
      <div className="ui-drawer-scrim" onClick={onClose} />
      <aside className="ui-drawer-panel" role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : undefined}>
        <header>
          <div>{title}{sub && <p>{sub}</p>}</div>
          <button type="button" className="ui-icon-btn" onClick={onClose} aria-label="Fermer"><X size={17} /></button>
        </header>
        <div className="ui-drawer-body">{children}</div>
        {footer && <footer>{footer}</footer>}
      </aside>
    </div>
  );
  return host ? createPortal(node, host) : node;
}
