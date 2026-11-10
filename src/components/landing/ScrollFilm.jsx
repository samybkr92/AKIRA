import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion';

export const FILM_FRAMES = 45;
const INTRO = 0.13; // the first seconds of the film play on arrival, the scroll drives the rest
const EDGES = [0, 0.22, 0.48, 0.74, 1];
const src = (i) => `/film/f${String(i).padStart(3, '0')}.webp`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Hero: one continuous pre-rendered film (Algeria as a chocolate slab, the delivery network
 * lighting up) scrubbed by the scroll. Copy stays in the DOM; only the canvas follows the scroll.
 */
export default function ScrollFilm({ c }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const railRef = useRef(null);
  const frames = useRef([]);
  const [beat, setBeat] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    const state = { intro: reduced ? 1 : 0, scroll: 0 };
    let W = 0, H = 0, last = -1, alive = true, ground = '#0b0807', lastBeat = 0;

    const total = () => (reduced ? 1 : state.intro * INTRO + (1 - state.intro * INTRO) * state.scroll);
    const ok = (k) => { const f = frames.current[k]; return f && f.complete && f.naturalWidth ? f : null; };

    const paint = (img, alpha) => {
      const iw = img.naturalWidth, ih = img.naturalHeight;
      const portrait = W / H < 0.9;
      // landscape covers the viewport; portrait frames the map, which sits right of centre in the footage
      const s = portrait ? (H * 0.6) / ih : Math.max(W / iw, H / ih);
      const dw = iw * s, dh = ih * s;
      const dx = portrait ? W / 2 - dw * 0.66 : (W - dw) / 2;
      const dy = portrait ? H * 0.06 : (H - dh) / 2;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.globalAlpha = 1;
      return { dy, dh };
    };

    const draw = (force) => {
      const p = total();
      const pos = p * (FILM_FRAMES - 1);
      const key = Math.round(pos * 8);
      if (force || key !== last) {
        const lo = Math.floor(pos), frac = pos - lo;
        let a = ok(lo), exact = !!a;
        for (let d = 1; d < FILM_FRAMES && !a; d++) a = ok(lo - d) || ok(lo + d);
        if (a) {
          if (exact) last = key;
          ctx.fillStyle = ground;
          ctx.fillRect(0, 0, W, H);
          const box = paint(a, 1);
          const b = exact && frac > 0.02 ? ok(lo + 1) : null;
          // short cross-dissolve between neighbours: most of the time a single crisp frame is shown
          if (b) paint(b, frac * frac * (3 - 2 * frac));
          if (W / H < 0.9) {
            const y1 = box.dy + box.dh;
            const g = ctx.createLinearGradient(0, y1 - box.dh * 0.35, 0, y1);
            g.addColorStop(0, 'rgba(11,8,7,0)');
            g.addColorStop(1, ground);
            ctx.fillStyle = g;
            ctx.fillRect(0, y1 - box.dh * 0.35, W, box.dh * 0.35 + 2);
          }
        }
      }
      // copy and progress rail follow the same value, outside React
      const hero = heroRef.current;
      if (hero && !reduced) {
        const out = clamp((p - 0.15) / 0.07);
        hero.style.opacity = String(1 - out);
        hero.style.transform = `translate3d(0, ${-out * 48}px, 0)`;
        hero.style.pointerEvents = out > 0.5 ? 'none' : '';
      }
      const rail = railRef.current;
      if (rail) {
        for (let i = 0; i < 4; i++) rail.children[i].firstChild.style.transform = `scaleX(${clamp((p - EDGES[i]) / (EDGES[i + 1] - EDGES[i]))})`;
      }
      const nb = reduced ? 0 : p < EDGES[1] ? 0 : p < EDGES[2] ? 1 : p < EDGES[3] ? 2 : 3;
      if (nb !== lastBeat) { lastBeat = nb; setBeat(nb); }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(true);
    };

    // first frame, then a coarse pass, then the rest: scrubbing works before everything has loaded
    const order = [0];
    for (const step of [10, 5, 2, 1]) for (let i = 0; i < FILM_FRAMES; i += step) if (!order.includes(i)) order.push(i);
    if (reduced) order.splice(0, order.length, FILM_FRAMES - 1);
    let cursor = 0, intro = null;
    const pump = () => {
      if (!alive || cursor >= order.length) return;
      const i = order[cursor++];
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (!alive) return;
        if (i === order[0]) {
          try {
            const px = document.createElement('canvas');
            px.width = px.height = 1;
            const pc = px.getContext('2d');
            pc.drawImage(img, 0, 0, 1, 1, 0, 0, 1, 1);
            const d = pc.getImageData(0, 0, 1, 1).data;
            ground = `rgb(${d[0]},${d[1]},${d[2]})`;
            (root.closest('.lp') || root).style.setProperty('--film-ground', ground);
          } catch { /* keep default */ }
          setReady(true);
          if (!reduced) intro = gsap.to(state, { intro: 1, duration: 2.4, delay: 0.5, ease: 'power2.inOut', onUpdate: () => draw(false) });
        }
        draw(true);
        pump();
      };
      img.onerror = pump;
      img.src = src(i + 1);
      frames.current[i] = img;
    };
    for (let k = 0; k < 6; k++) pump();

    resize();
    window.addEventListener('resize', resize);

    const gctx = gsap.context(() => {
      if (reduced) return;
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => { state.scroll = self.progress; draw(false); },
      });
      gsap.from('.lp-hero-title .lp-line > span', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.15 });
      gsap.from('.lp-film-hero [data-in]', { y: 22, duration: 1, ease: 'expo.out', stagger: 0.07, delay: 0.3 });
    }, root);

    return () => {
      alive = false;
      if (intro) intro.kill();
      window.removeEventListener('resize', resize);
      gctx.revert();
    };
  }, []);

  return (
    <section className={`lp-film${ready ? ' is-ready' : ''}`} ref={rootRef}>
      <div className="lp-film-stage">
        <canvas ref={canvasRef} className="lp-film-canvas" aria-hidden="true" />
        <div className="lp-film-shade" />

        <div className="lp-film-copy lp-film-hero" ref={heroRef}>
          <h1 className="lp-hero-title">
            {c.hero.title.map((l, i) => (
              <span className="lp-line" key={l}><span className={i === 1 ? 'is-soft' : ''}>{l}</span></span>
            ))}
          </h1>
          <p data-in>{c.hero.sub}</p>
          <div className="lp-hero-actions" data-in>
            <Link to="/register" className="ak-btn lp-cta-hero">{c.cta.start}<span><ArrowUpRight size={16} /></span></Link>
            <Link to="/dashboard" className="lp-cta-demo">{c.cta.demo}</Link>
          </div>
        </div>

        {c.beats.map((b, i) => (
          <div className={`lp-film-copy lp-beat${beat === i + 1 ? ' is-on' : ''}`} key={b.t} aria-hidden={beat !== i + 1}>
            <h2>{b.t}</h2>
            <p>{b.d}</p>
          </div>
        ))}

        <div className="lp-film-rail" dir="ltr" ref={railRef} aria-hidden="true">
          <span><i /></span><span><i /></span><span><i /></span><span><i /></span>
        </div>
      </div>
    </section>
  );
}
