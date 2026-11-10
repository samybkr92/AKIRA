import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, Check, CheckCheck } from 'lucide-react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion';

export const FILM_FRAMES = 60;
const src = (i) => `/film/f${String(i).padStart(3, '0')}.webp`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));

/**
 * Hero: a pre-rendered 3D film scrubbed frame-by-frame with the scroll position.
 * The parcel is scanned, sealed, then opens into gold while the copy changes beat by beat.
 */
export default function ScrollFilm({ c, isAr }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const frames = useRef([]);
  const progress = useRef(0);
  const [tick, setTick] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, last = -1, alive = true;

    const ok = (k) => { const f = frames.current[k]; return f && f.complete && f.naturalWidth ? f : null; };
    const paint = (img, alpha) => {
      const iw = img.naturalWidth, ih = img.naturalHeight;
      const portrait = W / H < 0.9;
      // landscape: cover the viewport. portrait: frame the parcel (it sits right of centre in the footage)
      const s = portrait ? W / (iw * 0.52) : Math.max(W / iw, H / ih);
      const dw = iw * s, dh = ih * s;
      const dx = portrait ? W / 2 - dw * 0.665 : (W - dw) / 2 + W * 0.012;
      const dy = portrait ? H * 0.33 - dh / 2 : (H - dh) / 2;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.globalAlpha = 1;
    };
    const draw = (force) => {
      const pos = progress.current * (FILM_FRAMES - 1);
      const key = Math.round(pos * 8);
      if (!force && key === last) return;
      const lo = Math.floor(pos), frac = pos - lo;
      let a = ok(lo);
      if (!a) {
        // nearest decoded frame while the sequence is still streaming in
        for (let d = 1; d < FILM_FRAMES && !a; d++) a = ok(lo - d) || ok(lo + d);
        if (!a) return;
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
        paint(a, 1);
        return;
      }
      last = key;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      paint(a, 1);
      // cross-dissolve into the next frame so the scrub reads as continuous motion
      const b2 = frac > 0.02 ? ok(lo + 1) : null;
      if (b2) paint(b2, frac);
      if (W / H < 0.9) {
        // portrait: melt the lower edge of the footage into the page
        const dh = (a.naturalHeight * W) / (a.naturalWidth * 0.52);
        const y1 = H * 0.33 + dh / 2;
        const g = ctx.createLinearGradient(0, y1 - dh * 0.3, 0, y1);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000');
        ctx.fillStyle = g; ctx.fillRect(0, y1 - dh * 0.3, W, dh * 0.3 + 2);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(true);
    };

    // load order: first frame, then a coarse pass, then the rest — scrubbing works immediately
    const order = [0];
    for (const step of [10, 5, 2, 1]) for (let i = 0; i < FILM_FRAMES; i += step) if (!order.includes(i)) order.push(i);
    let cursor = 0;
    const pump = () => {
      if (!alive || cursor >= order.length) return;
      const i = order[cursor++];
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => { if (i === 0) setReady(true); draw(true); pump(); };
      img.onerror = pump;
      img.src = src(i + 1);
      frames.current[i] = img;
    };
    for (let k = 0; k < 6; k++) pump();

    resize();
    window.addEventListener('resize', resize);

    const gctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: prefersReducedMotion() ? '+=120%' : '+=520%',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          progress.current = self.progress;
          draw(false);
          setTick(Math.round(self.progress * 300));
        },
      });
    }, root);

    return () => {
      alive = false;
      window.removeEventListener('resize', resize);
      gctx.revert();
    };
  }, []);

  const p = tick / 300;
  const beat = p < 0.15 ? 0 : p < 0.39 ? 1 : p < 0.58 ? 2 : 3;
  const heroOut = seg(p, 0.02, 0.13);
  const score = Math.round(94 * (1 - Math.pow(1 - seg(p, 0.18, 0.36), 3)));
  const on = (a) => (p >= a ? ' is-on' : '');

  return (
    <section className={`lp-film${ready ? ' is-ready' : ''}`} ref={rootRef} data-beat={beat}>
      <canvas ref={canvasRef} className="lp-film-canvas" aria-hidden="true" />
      <div className="lp-film-shade" />

      {/* beat 0 — headline */}
      <div className="lp-film-hero" style={{ opacity: 1 - heroOut, transform: `translate3d(0, ${-heroOut * 70}px, 0)`, pointerEvents: heroOut > 0.6 ? 'none' : 'auto' }}>
        <span className="ak-kicker" data-in>{c.kicker}</span>
        <h1 className="lp-lines lp-hero-title">
          {c.heroLines.map((l, i) => (
            <span className="lp-line" key={l}><span className={i === c.heroLines.length - 1 ? 'is-accent' : ''}>{l}</span></span>
          ))}
        </h1>
        <p data-in>{c.heroLede}</p>
        <div className="lp-hero-actions" data-in>
          <Link to="/register" className="ak-btn">{c.ctaPrimary} <ArrowUpRight size={17} /></Link>
          <a href="#produit" className="ak-btn ak-btn--ghost">{c.ctaSecondary}</a>
        </div>
        <ul className="lp-hero-meta" data-in>{c.heroMeta.map((m) => <li key={m}><Check size={14} />{m}</li>)}</ul>
      </div>

      {/* beats 1–3 — story captions */}
      {c.chapters.slice(1).map((ch, i) => (
        <div className={`lp-beat${beat === i + 1 ? ' is-on' : ''}`} key={ch.t}>
          <span className="lp-beat-n">0{i + 1}<i>/03</i></span>
          <h2>{ch.t}</h2>
          <p>{ch.d}</p>
        </div>
      ))}

      {/* floating product chips that react to the film */}
      <div className="lp-chips" dir={isAr ? 'rtl' : 'ltr'}>
        <div className={`lp-chip ak-glass lp-chip-score${beat === 1 ? ' is-on' : ''}`}>
          <span className="lp-chip-label">{c.film.score}</span>
          <div className="lp-chip-big" dir="ltr"><b className="ak-gradtext">{score}</b><i>/100</i></div>
          <div className="lp-chip-bar"><span style={{ transform: `scaleX(${score / 100})` }} /></div>
          <ul>
            {c.film.checks.map((t, k) => <li key={t} className={`lp-chip-check${on(0.2 + k * 0.04)}`}><Check size={13} />{t}</li>)}
          </ul>
        </div>

        <div className={`lp-chip ak-glass lp-chip-chat${beat === 2 ? ' is-on' : ''}`}>
          <span className="lp-chip-label">WhatsApp · Akira</span>
          <p className={`lp-bubble${on(0.4)}`}>{c.film.chat[0]}</p>
          <p className={`lp-bubble lp-bubble--me${on(0.45)}`}>{c.film.chat[1]} <CheckCheck size={13} /></p>
          <p className={`lp-bubble lp-bubble--sys${on(0.51)}`}>{c.film.chat[2]}</p>
        </div>

        <div className={`lp-chip ak-glass lp-chip-cash${p > 0.74 ? ' is-on' : ''}`}>
          <span className="lp-chip-label">{c.film.delivered}</span>
          <div className="lp-chip-big" dir="ltr"><b className="ak-gradtext">+11 950</b><i> DZD</i></div>
          <div className="lp-chip-row" dir="ltr"><span>ZR-EXP-440129</span><span>Alger → Oran · 26 h</span></div>
        </div>
      </div>

      <div className="lp-film-rail" dir="ltr">
        {[0, 1, 2, 3].map((i) => {
          const edges = [0, 0.15, 0.39, 0.58, 1];
          return <span key={i} className={beat === i ? 'is-on' : ''}><i style={{ transform: `scaleX(${seg(p, edges[i], edges[i + 1])})` }} /></span>;
        })}
      </div>
      <span className="lp-scroll" style={{ opacity: 1 - heroOut }}>{c.scroll} <ArrowDown size={14} /></span>
    </section>
  );
}
