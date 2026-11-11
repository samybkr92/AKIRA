/**
 * Product UI drawn with Canvas 2D, shown as textures in the overlay pass.
 * Layout in "u" units (u = width / 100) so the same drawing works at any resolution.
 */
import * as THREE from 'three';

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

export function toTexture(c, renderer) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

/** Rounded rectangle path. */
export function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

const RTL_CHARS = /[֐-׿؀-ۿݐ-ݿ]/;

/**
 * Text writer for a layout that may be RTL.
 *   const T = makeText(g, rtl);
 *   T('ORD-9849', 11*u, 89*u, y, { size: 4*u, side: 'start' })   // start side = left in LTR, right in RTL
 * Strings without RTL letters (prices, codes, Latin names) keep LTR order inside an RTL layout.
 */
export function makeText(g, rtl, defaults = { font: '"Inter", system-ui, sans-serif', color: '#eef2ef' }) {
  return (str, x0, x1, y, { size = 28, weight = 500, color = defaults.color, font = defaults.font, side = 'start' } = {}) => {
    g.font = `${weight} ${size}px ${font}`;
    g.fillStyle = color;
    g.textBaseline = 'alphabetic';
    const atStart = (side === 'start') !== rtl;
    g.textAlign = atStart ? 'left' : 'right';
    g.direction = rtl && RTL_CHARS.test(str) ? 'rtl' : 'ltr';
    g.fillText(str, atStart ? x0 : x1, y);
  };
}

/**
 * A surface that redraws only when its state changes, and at most `fps` times per second
 * while it animates (big textures are expensive to upload).
 *   const screen = surface(1280, 2720, renderer, (g, W, H, s) => drawScreen(g, W, H, s), 25);
 *   screen.set({ score: 42 });   // in the frame loop
 */
export function surface(w, h, renderer, draw, fps = 25) {
  const [c, g] = canvas(w, h);
  const tex = toTexture(c, renderer);
  let key = '';
  let at = 0;
  return {
    canvas: c, tex,
    set(s, { force = false } = {}) {
      const k = JSON.stringify(s);
      if (k === key) return;
      const now = performance.now();
      if (!force && now - at < 1000 / fps) return;
      key = k; at = now;
      draw(g, w, h, s);
      tex.needsUpdate = true;
    },
  };
}

/** A soft round sprite for glows and dust. */
export function glowTexture(size = 128) {
  const [c, g] = canvas(size, size);
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
