import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, CheckCheck } from 'lucide-react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';

const EDGES = [0, 0.14, 0.36, 0.58, 0.8, 1];
const LABELS = [[16, 'Alger'], [31, 'Oran'], [25, 'Constantine'], [30, 'Ouargla'], [8, 'Béchar'], [11, 'Tamanrasset'], [1, 'Adrar']];
const COURIERS = [
  { n: 'Yalidine', k: 'lime' },
  { n: 'ZR Express', k: 'cyan' },
  { n: 'Maystro', k: 'yellow' },
];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Hero: the real-time 3D map (mapScene.js) pinned for a long scroll. The scroll drives the
 * camera journey and the data states; copy, floating windows and labels sit in the DOM.
 */
export default function HeroMap({ c, isAr }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const railRef = useRef(null);
  const scoreRef = useRef(null);
  const barRef = useRef(null);
  const labelsRef = useRef(null);
  const [beat, setBeat] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [tip, setTip] = useState(null);
  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const reduced = prefersReducedMotion();
    let scene = null, alive = true, lastBeat = -1, gctx = null, io = null;
    const pos = { x: 0, y: 0, on: false };

    const tick = () => {
      if (!scene) return;
      const p = scene.state.p;
      // hero copy leaves as the journey starts
      const out = reduced ? 0 : clamp((p - 0.1) / 0.05);
      if (heroRef.current) {
        heroRef.current.style.opacity = String(1 - out);
        heroRef.current.style.transform = `translate3d(0, ${-out * 40}px, 0)`;
        heroRef.current.style.visibility = out > 0.99 ? 'hidden' : '';
      }
      const rail = railRef.current;
      if (rail) for (let i = 0; i < 5; i++) rail.children[i].firstChild.style.transform = `scaleX(${clamp((p - EDGES[i]) / (EDGES[i + 1] - EDGES[i]))})`;
      const nb = reduced ? 0 : EDGES.findIndex((e, i) => p >= e && p < (EDGES[i + 1] ?? 2));
      if (nb !== lastBeat) { lastBeat = nb; setBeat(nb); }
      // reliability score counts up while the scan passes
      const sc = Math.round(94 * (1 - Math.pow(1 - clamp((p - 0.15) / 0.17), 3)));
      if (scoreRef.current) scoreRef.current.textContent = String(sc);
      if (barRef.current) barRef.current.style.transform = `scaleX(${sc / 100})`;
      // labels follow their wilaya on screen
      const layer = labelsRef.current;
      if (layer) {
        const show = reduced ? 1 : (1 - clamp((p - 0.58) / 0.04)) + clamp((p - 0.84) / 0.06);
        layer.style.opacity = String(Math.min(1, show));
        for (let i = 0; i < LABELS.length; i++) {
          const el = layer.children[i];
          if (!scene.screenOf(LABELS[i][0], pos) || !pos.on) { el.style.visibility = 'hidden'; continue; }
          el.style.visibility = '';
          el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
        }
      }
    };

    (async () => {
      try {
        const [{ createMapScene }, geoMod] = await Promise.all([
          import('./mapScene.js'),
          import('../../data/algeriaGeo.json'),
        ]);
        if (!alive) return;
        scene = createMapScene(canvas, { geo: geoMod.default, meta: ALGERIA_WILAYAS, reduced, onHover: setTip });
        setCounts(scene.courierCounts);
        const onResize = () => scene.resize();
        window.addEventListener('resize', onResize);
        io = new IntersectionObserver(([e]) => scene.setVisible(e.isIntersecting), { rootMargin: '100px' });
        io.observe(root);
        const onVis = () => scene.setVisible(!document.hidden);
        document.addEventListener('visibilitychange', onVis);
        gsap.ticker.add(tick);
        scene.start();
        requestAnimationFrame(() => setReady(true));

        gctx = gsap.context(() => {
          if (reduced) return;
          gsap.to(scene.state, { intro: 1, duration: 2.8, delay: 0.15, ease: 'power2.out' });
          ScrollTrigger.create({
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
            onUpdate: (self) => { scene.state.p = self.progress; },
          });
          gsap.from('.lp-hero-title .lp-line > span', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.25 });
          gsap.from('.lp-film-hero [data-in]', { y: 22, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.07, delay: 0.45 });
        }, root);

        scene.cleanup = () => {
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVis);
        };
      } catch (err) {
        console.warn('3D map unavailable, showing still image', err);
        setFailed(true);
      }
    })();

    return () => {
      alive = false;
      gsap.ticker.remove(tick);
      if (gctx) gctx.revert();
      if (io) io.disconnect();
      if (scene) { scene.cleanup && scene.cleanup(); scene.dispose(); }
    };
  }, []);

  const h = c.hud;
  const name = (w) => (isAr ? w.ar : w.name);
  return (
    <section className={`lp-film${ready ? ' is-ready' : ''}${failed ? ' is-failed' : ''}`} ref={rootRef} data-beat={beat}>
      <div className="lp-film-stage">
        <canvas ref={canvasRef} className="lp-film-canvas" aria-label={c.hero.title.join(' ')} role="img" />
        {failed && <img className="lp-film-still" src="/hero-still.webp" alt="" />}
        <div className="lp-film-shade" />

        <div className="lp-labels" ref={labelsRef} aria-hidden="true" dir="ltr">
          {LABELS.map(([code, n]) => (
            <span key={code} className={code === 16 ? 'is-hub' : ''}><i>{String(code).padStart(2, '0')}</i>{n}</span>
          ))}
        </div>

        {tip && (
          <div className="lp-tip" style={{ transform: `translate3d(${tip.x + 16}px, ${tip.y + 16}px, 0)` }} aria-hidden="true">
            <span className="lp-tip-code" dir="ltr">{String(tip.code).padStart(2, '0')}</span>
            <b>{name(tip)}</b>
            <span className="lp-tip-row"><span>{h.rate}</span><b dir="ltr">{Math.round(tip.rate * 1000) / 10} %</b></span>
            <span className="lp-tip-row"><span>{COURIERS[tip.courier].n}</span><i className={`is-${COURIERS[tip.courier].k}`} /></span>
            <small>{h.demo}</small>
          </div>
        )}

        <div className="lp-film-copy lp-film-hero" ref={heroRef}>
          <h1 className="lp-hero-title">
            {c.hero.title.map((l, i) => (
              <span className="lp-line" key={l}><span className={i === 1 ? 'is-hl' : ''}>{l}</span></span>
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
            <span className="lp-beat-n" dir="ltr">0{i + 1}<i> / 04</i></span>
            <h2>{b.t}</h2>
            <p>{b.d}</p>
          </div>
        ))}

        {/* floating windows, one per chapter */}
        <div className="lp-hud" dir={isAr ? 'rtl' : 'ltr'} aria-hidden="true">
          <div className={`lp-win lp-win-order${beat === 0 && ready ? ' is-on' : ''}`}>
            <div className="lp-win-head"><span className="lp-live"><i />{h.live}</span><span>{h.order}</span></div>
            <div className="lp-win-row" dir="ltr"><b>ORD-9842</b><span>11 950 DZD</span></div>
            <strong>Karim Hadjadj</strong>
            <div className="lp-win-row" dir="ltr"><span>0770 98 45 12</span><span>31 Oran</span></div>
          </div>

          <div className={`lp-win lp-win-score${beat === 1 ? ' is-on' : ''}`}>
            <div className="lp-win-head"><span>{h.score}</span><span dir="ltr">ORD-9842</span></div>
            <div className="lp-win-big" dir="ltr"><b ref={scoreRef}>0</b><i>/100</i></div>
            <div className="lp-win-bar"><span ref={barRef} /></div>
            <ul>{h.checks.map((t, k) => <li key={t} style={{ '--d': `${k * 120}ms` }}><Check size={13} />{t}</li>)}</ul>
          </div>

          <div className={`lp-win lp-win-chat${beat === 2 ? ' is-on' : ''}`}>
            <div className="lp-win-head"><span>WhatsApp</span><span className="lp-live"><i />Akira</span></div>
            <p className="lp-bubble" style={{ '--d': '150ms' }}>{h.chat[0]}</p>
            <p className="lp-bubble lp-bubble--me" style={{ '--d': '900ms' }}>{h.chat[1]} <CheckCheck size={13} /></p>
            <p className="lp-bubble lp-bubble--sys" style={{ '--d': '1600ms' }}>{h.chat[2]}</p>
          </div>

          <div className={`lp-win lp-win-couriers${beat === 3 ? ' is-on' : ''}`}>
            <div className="lp-win-head"><span>{h.couriers}</span><span dir="ltr">69</span></div>
            {COURIERS.map((k, i) => (
              <div className="lp-cour" key={k.n} style={{ '--d': `${i * 140}ms` }}>
                <i className={`is-${k.k}`} />
                <span>{k.n}</span>
                <b dir="ltr">{counts[i]} <small>{h.wilayas}</small></b>
                <em><span className={`is-${k.k}`} style={{ transform: `scaleX(${counts[i] / 69})` }} /></em>
              </div>
            ))}
          </div>

          <div className={`lp-win lp-win-cash${beat === 4 ? ' is-on' : ''}`}>
            <div className="lp-win-head"><span>{h.delivered}</span><span className="lp-live"><i />{h.live}</span></div>
            <div className="lp-win-big lp-win-big--cash" dir="ltr"><b>+11 950</b><i>DZD</i></div>
            <div className="lp-win-row" dir="ltr"><span>ZR-EXP-440129</span><span>{h.route}</span></div>
          </div>
        </div>

        <div className="lp-film-rail" dir="ltr" ref={railRef} aria-hidden="true">
          <span><i /></span><span><i /></span><span><i /></span><span><i /></span><span><i /></span>
        </div>
      </div>
    </section>
  );
}
