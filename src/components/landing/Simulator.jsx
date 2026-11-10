import React, { useMemo, useState } from 'react';
import { Check, X, Minus } from 'lucide-react';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';

const OPERATORS = { '05': 'Ooredoo', '06': 'Mobilis', '07': 'Djezzy' };
const DEMO_BLACKLIST = ['0550123456', '0770987654', '0661234567'];

/** Deterministic demo scoring, the same family of rules as the in-app Anti-Retour engine. */
export function scorePhone(raw, wilayaCode, mode, r) {
  const phone = raw.replace(/\D/g, '');
  const reasons = [];
  if (!/^0[567]\d{8}$/.test(phone)) {
    return { score: 8, verdict: 'bad', reasons: [{ k: 'bad', t: r.format }] };
  }
  let score = 70;
  reasons.push({ k: 'ok', t: `${r.operator} (${OPERATORS[phone.slice(0, 2)]})` });
  score += 6;
  if (DEMO_BLACKLIST.includes(phone)) {
    score -= 58;
    reasons.push({ k: 'bad', t: r.black });
  }
  const body = phone.slice(2);
  const distinct = new Set(body).size;
  if (distinct <= 2 || /(\d)\1{4,}/.test(body) || '0123456789'.includes(body.slice(0, 6))) {
    score -= 34;
    reasons.push({ k: 'bad', t: r.pattern });
  }
  const hash = [...phone].reduce((a, ch, i) => (a + Number(ch) * (i + 3)) % 97, 0);
  const history = hash % 6;
  if (history > 1 && distinct > 2) {
    score += history * 2;
    reasons.push({ k: 'ok', t: `${history} ${r.history}` });
  }
  const w = ALGERIA_WILAYAS.find((x) => x.code === wilayaCode);
  if (w && w.zone === 'South') {
    score -= 9;
    reasons.push({ k: 'mid', t: r.south });
  } else {
    score += 4;
    reasons.push({ k: 'ok', t: r.north });
  }
  if (mode === 'desk') {
    score += 6;
    reasons.push({ k: 'ok', t: r.desk });
  } else {
    reasons.push({ k: 'mid', t: r.home });
  }
  score = Math.max(4, Math.min(99, score));
  return { score, verdict: score >= 75 ? 'ok' : score >= 50 ? 'mid' : 'bad', reasons };
}

const fmt = (n) => Math.round(n).toLocaleString('fr-FR').replace(/ | /g, ' ');

export default function Simulator({ c, isAr }) {
  const s = c.sim;
  const [phone, setPhone] = useState('0770 98 45 12');
  const [wilaya, setWilaya] = useState('31');
  const [mode, setMode] = useState('desk');
  const result = useMemo(() => scorePhone(phone, wilaya, mode, s.reasons), [phone, wilaya, mode, s]);

  const [orders, setOrders] = useState(600);
  const [rate, setRate] = useState(25);
  const [cost, setCost] = useState(1100);
  const [oneIn, setOneIn] = useState(3);
  const returns = (orders * rate) / 100;
  const lost = returns * cost;
  const saved = lost / oneIn;

  const C = 2 * Math.PI * 54;

  return (
    <div className="lp-sim">
      <div className="lp-sim-panel">
        <div className="lp-sim-form">
          <label>
            <span>{s.phone}</span>
            <input dir="ltr" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <div className="lp-sim-try">
            <span>{s.try}</span>
            {['0770 98 45 12', '0555 55 55 55', '0550 12 34 56', '021 45 67'].map((n) => (
              <button key={n} type="button" dir="ltr" onClick={() => setPhone(n)}>{n}</button>
            ))}
          </div>
          <div className="lp-sim-2">
            <label>
              <span>{s.wilaya}</span>
              <select value={wilaya} onChange={(e) => setWilaya(e.target.value)}>
                {ALGERIA_WILAYAS.map((w) => (
                  <option key={w.code} value={w.code}>{w.code} {isAr ? w.ar : w.name}</option>
                ))}
              </select>
            </label>
            <div className="lp-sim-field">
              <span>{s.mode}</span>
              <div className="lp-seg">
                <button type="button" className={mode === 'desk' ? 'is-on' : ''} onClick={() => setMode('desk')}>{s.desk}</button>
                <button type="button" className={mode === 'home' ? 'is-on' : ''} onClick={() => setMode('home')}>{s.home}</button>
              </div>
            </div>
          </div>
        </div>

        <div className={`lp-sim-result is-${result.verdict}`} aria-live="polite">
          <div className="lp-dial">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="54" className="lp-dial-val" strokeDasharray={C} strokeDashoffset={C * (1 - result.score / 100)} />
            </svg>
            <div><b>{result.score}</b><span>{s.score}</span></div>
          </div>
          <div className="lp-sim-out">
            <strong>{s.verdicts[result.verdict]}</strong>
            <ul>
              {result.reasons.map((x) => (
                <li key={x.t} className={`is-${x.k}`}>
                  {x.k === 'ok' ? <Check size={14} /> : x.k === 'bad' ? <X size={14} /> : <Minus size={14} />}
                  {x.t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="lp-sim-panel lp-sim-calc">
        <label className="lp-range">
          <span>{s.orders}<b dir="ltr">{fmt(orders)}</b></span>
          <input type="range" min="100" max="5000" step="50" value={orders} onChange={(e) => setOrders(+e.target.value)} />
        </label>
        <label className="lp-range">
          <span>{s.rate}<b dir="ltr">{rate} %</b></span>
          <input type="range" min="5" max="50" step="1" value={rate} onChange={(e) => setRate(+e.target.value)} />
        </label>
        <label className="lp-range">
          <span>{s.cost}<b dir="ltr">{fmt(cost)} DZD</b></span>
          <input type="range" min="400" max="2500" step="50" value={cost} onChange={(e) => setCost(+e.target.value)} />
        </label>
        <div className="lp-sim-field">
          <span>{s.avoided}</span>
          <div className="lp-seg lp-seg--3">
            {[4, 3, 2].map((n) => (
              <button key={n} type="button" className={oneIn === n ? 'is-on' : ''} onClick={() => setOneIn(n)}>{s.oneIn} {n}</button>
            ))}
          </div>
        </div>
        <div className="lp-calc-out" aria-live="polite">
          <div><span>{s.lost}</span><b dir="ltr">{fmt(lost)} <i>DZD</i></b></div>
          <div><span>{s.saved}</span><b dir="ltr" className="is-keep">{fmt(saved)} <i>DZD</i></b></div>
        </div>
        <p className="lp-sim-note">{s.note}</p>
      </div>
    </div>
  );
}
