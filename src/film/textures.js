/*
 * Canvas-drawn UI for the film: every screen, card and label is drawn in code at high resolution,
 * so text stays crisp at any size (no video, no blurry screenshots).
 */
import * as THREE from 'three';

export const INK = {
  bg: '#0b0e0d', card: '#141917', card2: '#1a201d', line: 'rgba(238,242,239,0.09)', text: '#eef2ef',
  muted: '#8d9792', lime: '#d2ff3a', limeDim: 'rgba(210,255,58,0.14)', coral: '#ff6b5e', cyan: '#5fe3ff', yellow: '#ffe45c',
};
const SANS = '"General Sans", "IBM Plex Sans Arabic", system-ui, sans-serif';
const MONO = '"JetBrains Mono Variable", ui-monospace, monospace';
const LOGO = '"Clash Display", system-ui, sans-serif';

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

export function toTexture(c, renderer) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

export function rr(g, x, y, w, h, r) {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + k, y);
  g.arcTo(x + w, y, x + w, y + h, k);
  g.arcTo(x + w, y + h, x, y + h, k);
  g.arcTo(x, y + h, x, y, k);
  g.arcTo(x, y, x + w, y, k);
  g.closePath();
}

/** Direction-aware text: box [x0, x1]; start/end follow the language direction. */
function makeText(g, rtl) {
  return (str, x0, x1, y, { size = 28, weight = 500, color = INK.text, font = SANS, side = 'start' } = {}) => {
    g.font = `${weight} ${size}px ${font}`;
    g.fillStyle = color;
    g.textBaseline = 'alphabetic';
    const atStart = (side === 'start') !== rtl;
    g.textAlign = atStart ? 'left' : 'right';
    g.direction = rtl ? 'rtl' : 'ltr';
    g.fillText(str, atStart ? x0 : x1, y);
  };
}

function check(g, cx, cy, s, color) {
  g.strokeStyle = color; g.lineWidth = s * 0.16; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(cx - s * 0.35, cy); g.lineTo(cx - s * 0.08, cy + s * 0.28); g.lineTo(cx + s * 0.4, cy - s * 0.3); g.stroke();
}

function mark(g, x, y, s) {
  // the Akira mark, "Boussole": four A chevrons around a parcel (same paths as AkiraLogo.jsx)
  const chev = new Path2D('M32 2.5 43.6 22.6H36.9L32 14 27.1 22.6H20.4Z');
  g.save(); g.translate(x, y); g.scale(s / 64, s / 64);
  const grad = g.createLinearGradient(0, 2.5, 0, 22.6);
  grad.addColorStop(0, '#ecff9a'); grad.addColorStop(1, '#c2f224');
  [[0, 1, grad], [90, 0.42, INK.lime], [180, 0.24, INK.lime], [270, 0.42, INK.lime]].forEach(([deg, a, fill]) => {
    g.save(); g.translate(32, 32); g.rotate((deg * Math.PI) / 180); g.translate(-32, -32);
    g.globalAlpha = a; g.fillStyle = fill; g.fill(chev); g.restore();
  });
  g.fillStyle = '#f4f7f5'; g.fill(new Path2D('M32 24.2 39.8 32 32 39.8 24.2 32Z'));
  g.strokeStyle = INK.lime; g.lineWidth = 1.8; g.beginPath(); g.moveTo(28.1, 28.1); g.lineTo(35.9, 35.9); g.stroke();
  g.restore();
}

/** "akira" with the dot of the i drawn as a lime parcel, like the site's wordmark. */
function wordmark(g, x, y, size) {
  g.font = `600 ${size}px ${LOGO}`; g.fillStyle = INK.text; g.textAlign = 'left'; g.direction = 'ltr';
  g.fillText('ak\u0131ra', x, y);
  const before = g.measureText('ak').width;
  const iw = g.measureText('\u0131').width;
  const d = size * 0.19;
  g.save(); g.translate(x + before + iw / 2, y - size * 0.80); g.rotate(Math.PI / 4);
  g.fillStyle = INK.lime; g.fillRect(-d / 2, -d / 2, d, d); g.restore();
}

/* ---------------------------------------------------------------- the phone screen */
export function drawPhone(g, W, H, { score, s, rtl }) {
  const T = makeText(g, rtl);
  const u = W / 100; // the screen is 100 u wide and about 212 u tall (19.5:9)
  g.clearRect(0, 0, W, H);
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0b0f0d'); bg.addColorStop(0.3, '#070908'); bg.addColorStop(1, '#060807');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  statusBar(g, u, score);
  // the app sits under the status bar
  g.save(); g.translate(0, 8 * u);
  // header
  mark(g, 8 * u, 13 * u, 8 * u);
  wordmark(g, 17.5 * u, 19.6 * u, 5.4 * u);
  g.fillStyle = INK.card2; g.beginPath(); g.arc(87 * u, 16.4 * u, 4.4 * u, 0, Math.PI * 2); g.fill();
  g.font = `600 ${3 * u}px ${SANS}`; g.fillStyle = INK.text; g.textAlign = 'center'; g.fillText('MB', 87 * u, 17.5 * u);

  // notification card
  const ny = 27 * u;
  g.fillStyle = INK.card; rr(g, 6 * u, ny, 88 * u, 25 * u, 4 * u); g.fill();
  g.strokeStyle = 'rgba(210,255,58,0.35)'; g.lineWidth = 0.3 * u; rr(g, 6 * u, ny, 88 * u, 25 * u, 4 * u); g.stroke();
  g.fillStyle = INK.lime; g.beginPath(); g.arc(rtl ? 89 * u : 11 * u, ny + 6.6 * u, 1.3 * u, 0, Math.PI * 2); g.fill();
  T(s.newOrder, 14 * u, 86 * u, ny + 7.8 * u, { size: 3.3 * u, weight: 600, color: INK.lime });
  T('ORD-9849', 11 * u, 89 * u, ny + 15.4 * u, { size: 4.2 * u, weight: 600, font: MONO });
  T('7 250 DA', 11 * u, 89 * u, ny + 15.4 * u, { size: 4.2 * u, weight: 600, side: 'end' });
  T(s.customer, 11 * u, 89 * u, ny + 21.2 * u, { size: 3.3 * u, color: INK.muted });

  // score ring
  const cx = 50 * u, cy = 88 * u, R = 21 * u;
  g.font = `500 ${3.4 * u}px ${SANS}`; g.fillStyle = INK.muted; g.textAlign = 'center'; g.direction = rtl ? 'rtl' : 'ltr';
  g.fillText(s.scoreLabel, cx, cy - R - 6 * u);
  g.lineCap = 'round';
  g.strokeStyle = 'rgba(238,242,239,0.08)'; g.lineWidth = 3.6 * u;
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  const k = Math.max(0.001, score / 100);
  g.strokeStyle = INK.lime; g.shadowColor = 'rgba(210,255,58,0.65)'; g.shadowBlur = 4 * u;
  g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke();
  g.shadowBlur = 0;
  g.font = `600 ${16 * u}px ${SANS}`; g.fillStyle = INK.text; g.textAlign = 'center'; g.direction = 'ltr';
  g.fillText(String(Math.round(score)), cx, cy + 5.4 * u);
  g.font = `500 ${3.4 * u}px ${SANS}`; g.fillStyle = INK.muted; g.fillText('/ 100', cx, cy + 12.4 * u);

  // verdict chip
  const chipOn = score >= 75;
  g.fillStyle = chipOn ? INK.limeDim : 'rgba(238,242,239,0.06)';
  rr(g, 25 * u, 118 * u, 50 * u, 8 * u, 4 * u); g.fill();
  g.font = `600 ${3.4 * u}px ${SANS}`; g.fillStyle = chipOn ? INK.lime : INK.muted; g.textAlign = 'center'; g.direction = rtl ? 'rtl' : 'ltr';
  g.fillText(chipOn ? s.ship : s.scoring, 50 * u, 123.4 * u);

  // factors
  s.factors.forEach((f, i) => {
    const y = 141 * u + i * 10.4 * u;
    const on = score > 30 + i * 20;
    g.fillStyle = INK.card; rr(g, 6 * u, y - 5.8 * u, 88 * u, 8.6 * u, 2.6 * u); g.fill();
    if (on) check(g, rtl ? 88 * u : 12 * u, y - 1.6 * u, 3.4 * u, INK.lime);
    T(f, 17 * u, 83 * u, y, { size: 3.3 * u, color: on ? INK.text : INK.muted });
  });

  // action
  g.fillStyle = INK.lime; rr(g, 6 * u, 178 * u, 88 * u, 11 * u, 5.5 * u); g.fill();
  g.font = `600 ${3.7 * u}px ${SANS}`; g.fillStyle = '#0a0f05'; g.textAlign = 'center'; g.direction = rtl ? 'rtl' : 'ltr';
  g.fillText(s.confirm, 50 * u, 185 * u);
  g.restore();
  // home indicator
  g.fillStyle = 'rgba(238,242,239,0.82)'; rr(g, 32.5 * u, H - 4.2 * u, 35 * u, 1.35 * u, 0.7 * u); g.fill();
}

/** iOS status bar: time, the Dynamic Island running Akira's live activity (its ring is the score), signal, Wi-Fi, battery. */
function statusBar(g, u, score) {
  // Dynamic Island, compact live activity: Akira on the leading side, the score ring trailing
  const ix = 26 * u, iy = 2.8 * u, iw = 48 * u, ih = 9.4 * u;
  g.fillStyle = '#000'; rr(g, ix, iy, iw, ih, ih / 2); g.fill();
  const hl = g.createLinearGradient(0, iy, 0, iy + ih);
  hl.addColorStop(0, 'rgba(255,255,255,0.07)'); hl.addColorStop(0.5, 'rgba(255,255,255,0)');
  g.strokeStyle = hl; g.lineWidth = 0.25 * u; rr(g, ix + 0.15 * u, iy + 0.15 * u, iw - 0.3 * u, ih - 0.3 * u, ih / 2); g.stroke();
  const cy = iy + ih / 2;
  // front camera behind the glass, at the right of the hardware pill
  const lens = g.createRadialGradient(59.2 * u, cy - 0.4 * u, 0.1 * u, 59.5 * u, cy, 1.7 * u);
  lens.addColorStop(0, '#2a3346'); lens.addColorStop(0.35, '#0c1220'); lens.addColorStop(1, '#020305');
  g.fillStyle = lens; g.beginPath(); g.arc(59.5 * u, cy, 1.6 * u, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(140,170,255,0.35)'; g.beginPath(); g.arc(59 * u, cy - 0.55 * u, 0.32 * u, 0, Math.PI * 2); g.fill();
  mark(g, 28.6 * u, cy - 2.9 * u, 5.8 * u);
  const k = Math.max(0.001, Math.min(1, score / 100));
  g.lineCap = 'round'; g.lineWidth = 0.75 * u;
  g.strokeStyle = 'rgba(210,255,58,0.18)'; g.beginPath(); g.arc(69.3 * u, cy, 2.4 * u, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = INK.lime; g.beginPath(); g.arc(69.3 * u, cy, 2.4 * u, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke();
  g.lineCap = 'butt';

  // time, centred in the left ear
  g.font = `600 ${4.3 * u}px ${SANS}`; g.fillStyle = INK.text; g.textAlign = 'center'; g.direction = 'ltr';
  g.fillText('9:41', 13.2 * u, cy + 1.55 * u);

  // signal, Wi-Fi, battery, centred in the right ear
  const x0 = 77.6 * u, by = cy + 1.6 * u;
  g.fillStyle = INK.text;
  [1.3, 1.95, 2.6, 3.25].forEach((h, i) => { rr(g, x0 + i * 1.2 * u, by - h * u, 0.85 * u, h * u, 0.25 * u); g.fill(); });
  const wx = x0 + 7.7 * u, wy = by - 0.1 * u;
  g.strokeStyle = INK.text; g.lineWidth = 0.62 * u; g.lineCap = 'round';
  [3.4, 2.2].forEach((r) => { g.beginPath(); g.arc(wx, wy, r * u, -Math.PI * 0.75, -Math.PI * 0.25); g.stroke(); });
  g.beginPath(); g.arc(wx, wy - 0.3 * u, 0.55 * u, 0, Math.PI * 2); g.fill();
  g.lineCap = 'butt';
  const bx = x0 + 11.6 * u, bw = 6 * u, bh = 3 * u, bt = by - bh;
  g.strokeStyle = 'rgba(238,242,239,0.45)'; g.lineWidth = 0.32 * u; rr(g, bx, bt, bw, bh, 0.9 * u); g.stroke();
  g.fillStyle = INK.text; rr(g, bx + 0.55 * u, bt + 0.55 * u, (bw - 1.1 * u) * 0.8, bh - 1.1 * u, 0.45 * u); g.fill();
  g.fillStyle = 'rgba(238,242,239,0.45)'; rr(g, bx + bw + 0.35 * u, bt + 0.95 * u, 0.5 * u, 1.1 * u, 0.25 * u); g.fill();
}

/* ---------------------------------------------------------------- the score card (exploded layer) */
export function drawScoreCard(g, W, H, { s, rtl }) {
  const T = makeText(g, rtl);
  const u = W / 100;
  g.clearRect(0, 0, W, H);
  g.fillStyle = INK.card; rr(g, 0, 0, W, H, 5 * u); g.fill();
  g.strokeStyle = INK.line; g.lineWidth = 0.25 * u; rr(g, 0.2 * u, 0.2 * u, W - 0.4 * u, H - 0.4 * u, 5 * u); g.stroke();
  T(s.scoreLabel, 7 * u, 93 * u, 11 * u, { size: 4 * u, color: INK.muted });
  T('ORD-9849', 7 * u, 93 * u, 11 * u, { size: 3.6 * u, font: MONO, color: INK.muted, side: 'end' });
  g.font = `600 ${22 * u}px ${SANS}`; g.fillStyle = INK.text; g.textAlign = rtl ? 'right' : 'left'; g.direction = 'ltr';
  g.fillText('88', rtl ? 93 * u : 7 * u, 36 * u);
  g.font = `500 ${5 * u}px ${SANS}`; g.fillStyle = INK.muted;
  g.fillText('/ 100', rtl ? 63 * u : 34 * u, 36 * u);
  g.fillStyle = 'rgba(238,242,239,0.08)'; rr(g, 7 * u, 42 * u, 86 * u, 2 * u, 1 * u); g.fill();
  g.fillStyle = INK.lime; rr(g, rtl ? (93 - 75.7) * u : 7 * u, 42 * u, 75.7 * u, 2 * u, 1 * u); g.fill();
  s.factors.forEach((f, i) => {
    const y = 54 * u + i * 6.4 * u;
    check(g, rtl ? 91 * u : 9 * u, y - 1.2 * u, 3 * u, INK.lime);
    T(f, 14 * u, 86 * u, y, { size: 3.6 * u });
  });
}

/* ---------------------------------------------------------------- WhatsApp */
export function drawChat(g, W, H, { n, typing, s, rtl }) {
  const T = makeText(g, rtl);
  const u = W / 100;
  g.clearRect(0, 0, W, H);
  g.fillStyle = '#0b1310'; rr(g, 0, 0, W, H, 5 * u); g.fill();
  // header
  g.save(); rr(g, 0, 0, W, H, 5 * u); g.clip();
  g.fillStyle = '#101d18'; g.fillRect(0, 0, W, 17 * u);
  g.restore();
  g.fillStyle = '#25d366'; g.beginPath(); g.arc(rtl ? 89 * u : 11 * u, 8.5 * u, 4.6 * u, 0, Math.PI * 2); g.fill();
  g.font = `600 ${3.4 * u}px ${SANS}`; g.fillStyle = '#062012'; g.textAlign = 'center'; g.direction = 'ltr';
  g.fillText('RB', rtl ? 89 * u : 11 * u, 9.8 * u);
  T(s.chatName, 19 * u, 81 * u, 8 * u, { size: 3.8 * u, weight: 600 });
  T(s.chatSub, 19 * u, 81 * u, 12.6 * u, { size: 2.9 * u, color: INK.muted });
  // subtle wallpaper dots
  g.fillStyle = 'rgba(238,242,239,0.025)';
  for (let y = 22; y < 110; y += 4) for (let x = 3 + (y % 8 ? 2 : 0); x < 100; x += 4) { g.beginPath(); g.arc(x * u, y * u, 0.25 * u, 0, Math.PI * 2); g.fill(); }
  T(s.chatDay, 0, W, 24 * u, { size: 2.8 * u, color: INK.muted, side: 'start' });

  const bubbles = s.chat; // [{me:true|false, t:'...'}]
  let y = 29 * u;
  g.font = `500 ${3.3 * u}px ${SANS}`;
  bubbles.slice(0, n).forEach((b) => {
    const maxW = 66 * u;
    const words = b.t.split(' ');
    const lines = [];
    let line = '';
    words.forEach((w) => {
      const tryL = line ? `${line} ${w}` : w;
      if (g.measureText(tryL).width > maxW - 7 * u && line) { lines.push(line); line = w; } else line = tryL;
    });
    lines.push(line);
    const bw = Math.min(maxW, Math.max(...lines.map((l) => g.measureText(l).width)) + 8 * u);
    const bh = lines.length * 4.7 * u + 7.6 * u;
    const right = b.me !== rtl;
    const x = right ? W - 5 * u - bw : 5 * u;
    g.fillStyle = b.me ? '#1f4a35' : '#1a2420';
    rr(g, x, y, bw, bh, 2.6 * u); g.fill();
    g.fillStyle = INK.text; g.textAlign = rtl ? 'right' : 'left'; g.direction = rtl ? 'rtl' : 'ltr';
    lines.forEach((l, i) => g.fillText(l, rtl ? x + bw - 4 * u : x + 4 * u, y + 6 * u + i * 4.7 * u));
    g.font = `500 ${2.4 * u}px ${SANS}`; g.fillStyle = INK.muted; g.textAlign = 'right'; g.direction = 'ltr';
    g.fillText(b.me ? '09:12  ✓✓' : '09:13', x + bw - 3 * u, y + bh - 2 * u);
    g.font = `500 ${3.3 * u}px ${SANS}`;
    y += bh + 3 * u;
  });
  if (typing) {
    const right = !rtl ? false : true;
    const x = right ? W - 5 * u - 16 * u : 5 * u;
    g.fillStyle = '#1a2420'; rr(g, x, y, 16 * u, 7.4 * u, 2.6 * u); g.fill();
    [0, 1, 2].forEach((i) => { g.fillStyle = `rgba(238,242,239,${0.35 + 0.2 * i})`; g.beginPath(); g.arc(x + 4.6 * u + i * 3.4 * u, y + 3.7 * u, 1 * u, 0, Math.PI * 2); g.fill(); });
  }
  // input
  g.fillStyle = '#101d18'; rr(g, 4 * u, H - 13 * u, 78 * u, 9 * u, 4.5 * u); g.fill();
  T(s.chatPh, 9 * u, 77 * u, H - 7.2 * u, { size: 3 * u, color: INK.muted });
  g.fillStyle = '#25d366'; g.beginPath(); g.arc(rtl ? 9 * u : 90 * u, H - 8.5 * u, 4.5 * u, 0, Math.PI * 2); g.fill();
}

/* ---------------------------------------------------------------- the shipping label */
export function drawLabel(g, W, H, { s }) {
  const u = W / 100;
  g.clearRect(0, 0, W, H);
  g.fillStyle = '#f4f3ee'; rr(g, 0, 0, W, H, 2.4 * u); g.fill();
  g.fillStyle = '#121212';
  g.font = `600 ${5 * u}px ${SANS}`; g.textAlign = 'left'; g.direction = 'ltr';
  g.fillText('Yalidine Express', 5 * u, 10 * u);
  g.font = `500 ${3.2 * u}px ${MONO}`; g.textAlign = 'right';
  g.fillText('YAL-DZ-902377', 95 * u, 9.6 * u);
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(5 * u, 14 * u, 90 * u, 0.25 * u);
  // barcode
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  let x = 5 * u;
  g.fillStyle = '#121212';
  while (x < 95 * u) { const w = (0.25 + rnd() * 0.9) * u; if (rnd() > 0.35) g.fillRect(x, 18 * u, w, 15 * u); x += w + (0.2 + rnd() * 0.6) * u; }
  g.font = `500 ${2.8 * u}px ${MONO}`; g.textAlign = 'center';
  g.fillText('9 0 2 3 7 7 1 6 3 0 0 5', 50 * u, 37.5 * u);
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(5 * u, 41 * u, 90 * u, 0.25 * u);
  g.fillStyle = '#5f5f5a'; g.font = `500 ${3 * u}px ${SANS}`; g.textAlign = 'left';
  g.fillText(s.cod, 5 * u, 48 * u);
  g.fillStyle = '#121212'; g.font = `600 ${8 * u}px ${SANS}`;
  g.fillText('7 250 DA', 5 * u, 58 * u);
  g.fillStyle = '#5f5f5a'; g.font = `500 ${3 * u}px ${SANS}`; g.textAlign = 'right';
  g.fillText(s.to, 95 * u, 48 * u);
  g.fillStyle = '#121212'; g.font = `600 ${3.8 * u}px ${SANS}`;
  g.fillText('Rachid B.', 95 * u, 54 * u);
  g.font = `500 ${3.2 * u}px ${SANS}`;
  g.fillText(s.desk, 95 * u, 58.6 * u);
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(5 * u, 62.5 * u, 90 * u, 0.25 * u);
  g.fillStyle = '#5f5f5a'; g.font = `500 ${2.8 * u}px ${SANS}`; g.textAlign = 'left';
  g.fillText(s.from, 5 * u, H - 4 * u);
  // QR-ish block
  seed = 3;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (rnd() > 0.5 || i % 8 === 0 || j % 8 === 0) { g.fillStyle = '#121212'; g.fillRect((80 + i * 1.6) * u, (66 + j * 1.6) * u, 1.6 * u, 1.6 * u); }
}

/* ---------------------------------------------------------------- cardboard */
export function drawCardboard(g, W, H) {
  g.fillStyle = '#b98d5c'; g.fillRect(0, 0, W, H);
  const img = g.getImageData(0, 0, W, H);
  const d = img.data;
  let seed = 11;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const n = (seed / 2147483647 - 0.5) * 18;
    const y = Math.floor(i / 4 / W);
    const fib = Math.sin(y * 0.9) * 3;
    d[i] += n + fib; d[i + 1] += n * 0.85 + fib; d[i + 2] += n * 0.6;
  }
  g.putImageData(img, 0, 0);
  // tape strip
  g.fillStyle = 'rgba(232,214,170,0.55)'; g.fillRect(W * 0.42, 0, W * 0.16, H);
  g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(W * 0.43, 0, W * 0.02, H);
}

/** A soft round glow for sprites. */
export function glowTexture() {
  const [c, g] = canvas(128, 128);
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.18, 'rgba(255,255,255,.55)');
  r.addColorStop(0.5, 'rgba(255,255,255,.12)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
