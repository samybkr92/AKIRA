import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { getLanding } from '../../data/landingContent';
import { getFilm } from '../../data/filmContent';
import { getFaqs } from '../../data/homeData';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { ScrollTrigger, getLenis, prefersReducedMotion } from '../../lib/motion';
import { SplitText, Scramble, Magnetic, Preloader } from '../../site/experience';
import { Arrow } from '../../components/common/Header';
import { shot } from '../../site/shots';

/* where each chapter's words are on screen, in film progress (matches src/film/filmScene.js) */
const WINDOWS = [
  ['hero', 0, 0.075],
  ['score', 0.1, 0.215],
  ['confirm', 0.27, 0.385],
  ['label', 0.41, 0.495],
  ['route', 0.53, 0.685],
  ['risk', 0.705, 0.785],
  ['app', 0.8, 0.905],
];
const COURIER_COLORS = ['#d2ff3a', '#5fe3ff', '#ffe45c'];

function Plan({ plan, hot, c, cta }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <article ref={ref} className={`fl-plan${hot ? ' is-hot' : ''}`} onPointerMove={move}>
      <div className="fl-plan-top"><h3>{plan.name}</h3>{hot && <em>{c.popular}</em>}</div>
      <div className="fl-price"><b dir="ltr">{plan.price}</b><span>{c.perMonth}</span></div>
      <ul>
        <li>{plan.orders} {c.ordersMo}</li>
        {plan.f.split(', ').map((x) => <li key={x}>{x.charAt(0).toUpperCase() + x.slice(1).replace(/\.$/, '')}</li>)}
      </ul>
      <Link to="/register" className={`sbtn${hot ? '' : ' sbtn--ghost'}`} data-cursor="link"><span>{cta}</span>{hot && <i><Arrow /></i>}</Link>
    </article>
  );
}

export default function HomePage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const f = getFilm(language);
  const c = getLanding(language);
  const faqs = getFaqs(isAr, language === 'en');
  const canvasRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const sceneRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState('hero');
  const [tip, setTip] = useState(null);
  const [openQ, setOpenQ] = useState(0);
  const [closeIn, setCloseIn] = useState(false);
  const closeRef = useRef(null);
  const [play, setPlay] = useState('off'); // off | on | paused: "watch the film" plays every chapter by itself
  const playBarRef = useRef(null);
  const playRun = useRef(0);
  const lastCh = useRef('score');

  // the film: one WebGL scene, built once per language
  useEffect(() => {
    let alive = true;
    let scene;
    const reduced = prefersReducedMotion();
    // phones get lighter geometry and bloom, never lower-resolution pictures (Safari reports 4 cores everywhere)
    const light = window.matchMedia('(max-width: 760px)').matches;
    const lenis = getLenis();
    if (lenis && !reduced) lenis.stop();
    window.scrollTo(0, 0);
    (async () => {
      try {
        setProgress(0.1);
        const [{ createFilmScene }, geoMod] = await Promise.all([import('../../film/filmScene.js'), import('../../data/algeriaGeo.json')]);
        if (!alive) return;
        scene = await createFilmScene(canvasRef.current, {
          geo: geoMod.default, meta: ALGERIA_WILAYAS, strings: f.tex, rtl: isAr, light, reduced,
          shots: ['overview', 'orders', 'antiretour', 'calls'].map((n) => shot(n, language)),
          onHover: setTip,
          onProgress: (k) => alive && setProgress(0.1 + k * 0.9),
        });
        if (!alive) { scene.dispose(); return; }
        sceneRef.current = scene;
        const onResize = () => scene.resize();
        window.addEventListener('resize', onResize);
        const onVis = () => { const after = document.querySelector('.fl-after'); const parked = after && after.getBoundingClientRect().top < window.innerHeight * 0.45; scene.setVisible(!document.hidden && !parked); };
        document.addEventListener('visibilitychange', onVis);
        scene.cleanup = () => { window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis); };
        scene.start();
      } catch (err) {
        console.warn('Film unavailable, showing the still', err);
        if (alive) { setFailed(true); setProgress(1); }
      }
    })();
    return () => {
      alive = false;
      if (scene) { scene.cleanup && scene.cleanup(); scene.dispose(); }
      sceneRef.current = null;
      const l = getLenis();
      if (l) l.start();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  // scroll drives the film; React state only changes when a chapter changes
  useEffect(() => {
    let current = 'hero';
    const st = ScrollTrigger.create({
      trigger: trackRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress;
        if (sceneRef.current) sceneRef.current.state.pt = p;
        if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
        if (playBarRef.current) playBarRef.current.style.transform = `scaleX(${p})`;
        const hit = WINDOWS.find(([, a, b]) => p >= a && p <= b);
        const id = hit ? hit[0] : '';
        if (id !== current) { current = id; setActive(id); }
      },
    });
    return () => st.kill();
  }, []);

  // once the sections after the film cover the screen, the 3D scene stops: its last frame stays behind them
  useEffect(() => {
    const after = document.querySelector('.fl-after');
    if (!after) return undefined;
    const st = ScrollTrigger.create({
      trigger: after,
      start: 'top 45%',
      onEnter: () => { const s = sceneRef.current; if (s) { s.state.pt = 1; s.state.p = 1; s.renderOnce(); s.setVisible(false); } },
      onLeaveBack: () => { const s = sceneRef.current; if (s && !document.hidden) s.setVisible(true); },
    });
    return () => st.kill();
  }, []);

  // the closing title reveals when it comes on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setCloseIn(true), { threshold: 0.3 });
    if (closeRef.current) io.observe(closeRef.current);
    return () => io.disconnect();
  }, []);

  const onIntroDone = () => {
    setReady(true);
    const l = getLenis();
    if (l) l.start();
    if (sceneRef.current) {
      const s = sceneRef.current.state;
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 1600);
        s.intro = 1 - Math.pow(1 - k, 3);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  };

  const yOf = (p) => {
    const el = trackRef.current;
    return el.offsetTop + p * (el.offsetHeight - window.innerHeight);
  };
  const pNow = () => {
    const el = trackRef.current;
    return Math.min(1, Math.max(0, (window.scrollY - el.offsetTop) / (el.offsetHeight - window.innerHeight)));
  };
  const jumpTo = (p) => {
    const l = getLenis();
    if (l) l.scrollTo(yOf(p), { immediate: true, force: true }); else window.scrollTo(0, yOf(p));
  };
  const scrollToP = (p) => {
    playRun.current += 1; // a chapter picked by hand stops the autoplay
    if (play === 'on') setPlay('paused');
    const l = getLenis();
    if (l) l.scrollTo(yOf(p), { duration: 2.2, easing: (t) => 1 - Math.pow(1 - t, 4) }); else window.scrollTo({ top: yOf(p), behavior: 'smooth' });
  };

  /* Autoplay: travel to each chapter, hold while its words are read, move on, stop at the end of the film.
     Built from wherever the page is, so pause and resume simply start a new run. */
  const startPlay = () => {
    const run = ++playRun.current;
    setPlay('on');
    const reduced = prefersReducedMotion();
    const stops = WINDOWS.slice(1).map(([id, a, b]) => ({ p: (a + b) / 2, hold: id === 'route' ? 3800 : 3200 }));
    stops.push({ p: 1, hold: 0 });
    const queue = stops.filter((x) => x.p > pNow() + 0.004);
    const ease = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
    const step = () => {
      if (run !== playRun.current) return;
      const next = queue.shift();
      if (!next) { setPlay('off'); return; }
      const p0 = pNow();
      const dur = reduced ? 0 : Math.max(1400, Math.abs(next.p - p0) * 17000);
      const t0 = performance.now();
      const travel = (now) => {
        if (run !== playRun.current) return;
        const k = dur ? Math.min(1, (now - t0) / dur) : 1;
        jumpTo(p0 + (next.p - p0) * ease(k));
        if (k < 1) requestAnimationFrame(travel);
        else if (!queue.length) setPlay('off');
        else setTimeout(step, reduced ? next.hold + 800 : next.hold);
      };
      requestAnimationFrame(travel);
    };
    step();
  };
  const pausePlay = () => { playRun.current += 1; setPlay('paused'); };
  const stopPlay = () => { playRun.current += 1; setPlay('off'); };

  // any scroll, swipe or key from the visitor hands control back to them
  useEffect(() => {
    if (play !== 'on') return undefined;
    const take = (e) => {
      if (e.type === 'keydown' && !['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) return;
      if (e.target && e.target.closest && e.target.closest('.fl-player')) return;
      pausePlay();
    };
    window.addEventListener('wheel', take, { passive: true });
    window.addEventListener('touchstart', take, { passive: true });
    window.addEventListener('keydown', take);
    return () => {
      window.removeEventListener('wheel', take);
      window.removeEventListener('touchstart', take);
      window.removeEventListener('keydown', take);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play]);
  useEffect(() => () => { playRun.current += 1; }, []);
  if (active && active !== 'hero') lastCh.current = active;

  const PL = isAr
    ? { play: 'متابعة الفيلم', pause: 'إيقاف مؤقت', close: 'إغلاق', playing: 'الفيلم يعمل', paused: 'متوقف مؤقتاً' }
    : language === 'en'
      ? { play: 'Resume the film', pause: 'Pause', close: 'Close', playing: 'Now playing', paused: 'Paused' }
      : { play: 'Reprendre le film', pause: 'Pause', close: 'Fermer', playing: 'Lecture', paused: 'En pause' };
  const on = (id) => ready && active === id;
  const w = tip ? ALGERIA_WILAYAS.find((x) => Number(x.code) === Number(tip.code)) : null;
  const cta = c.cta.start;

  return (
    <div className="fl">
      <Preloader progress={progress} onDone={onIntroDone} label="Akira" />
      <canvas ref={canvasRef} className="fl-canvas" aria-hidden="true" />
      {failed && <img className="fl-still" src="/hero-still.webp" alt="" />}
      <div className="fl-shade" />
      <div className="fl-grain" />

      <section className="fl-track" ref={trackRef} aria-label={f.kicker}>
        <div className="fl-stage">
          <div className={`fl-hero${on('hero') ? ' is-in' : ''}`}>
            <span className="fl-kicker rise" style={{ '--d': '0ms' }}><i />{f.kicker}</span>
            <SplitText as="h1" lines={f.heroTitle} active={on('hero')} lang={language} delay={120} step={22} />
            <p className="rise" style={{ '--d': '700ms' }}>{f.heroSub}</p>
            <div className="fl-cta rise" style={{ '--d': '850ms' }}>
              <Magnetic><Link to="/register" className="sbtn" data-cursor="link"><span>{cta}</span><i><Arrow /></i></Link></Magnetic>
              <button type="button" className="fl-watch" onClick={startPlay} data-cursor="link">
                <b><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor" /></svg></b>
                <Scramble text={f.watch} />
              </button>
            </div>
          </div>

          {f.chapters.map((ch) => (
            <div key={ch.id} className={`fl-ch${on(ch.id) ? ' is-in' : ''}`} aria-hidden={!on(ch.id)}>
              <div className="fl-ch-n rise"><b>{ch.n}</b><i /><Scramble text={ch.label} trigger="active" active={on(ch.id)} /></div>
              <SplitText as="h2" lines={ch.title} active={on(ch.id)} lang={language} delay={80} step={14} />
              <p className="rise" style={{ '--d': '420ms' }}>{ch.text}</p>
              {ch.id === 'route' && (
                <div className="fl-stats rise" style={{ '--d': '560ms' }}>
                  {f.stats.map(([n, l]) => <div key={l}><b dir="ltr">{n}</b><span>{l}</span></div>)}
                </div>
              )}
            </div>
          ))}

          <nav className="fl-rail" aria-label={f.kicker}>
            {WINDOWS.slice(1).map(([id, a, b], i) => (
              <button key={id} type="button" className={active === id ? 'is-on' : ''} onClick={() => scrollToP((a + b) / 2)} data-cursor="link">
                <span>{f.chapters[i].label}</span><i />
              </button>
            ))}
          </nav>
          <div className="fl-scroll" style={{ opacity: on('hero') ? 1 : 0 }}><span>{f.scroll}</span><i /></div>
          <div className={`fl-tip${w ? ' is-on' : ''}`} aria-live="polite">
            {w && (
              <>
                <b>{w.code} {isAr ? w.ar : w.name}</b>
                <span><i style={{ background: COURIER_COLORS[tip.courier] }} />{f.courierNames[tip.courier]} · {String(w.avgDays).replace('.', language === 'en' ? '.' : ',')} {f.days}</span>
              </>
            )}
            {!w && <span>{f.hoverHint}</span>}
          </div>
          <div className="fl-progress"><i ref={barRef} /></div>

          <div className={`fl-player${play !== 'off' ? ' is-on' : ''}`} role="group" aria-label={f.watch} aria-hidden={play === 'off'}>
            <button type="button" className="fl-player-pp" onClick={play === 'on' ? pausePlay : startPlay} aria-label={play === 'on' ? PL.pause : PL.play} tabIndex={play === 'off' ? -1 : 0} data-cursor="link">
              {play === 'on'
                ? <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" fill="currentColor" /></svg>
                : <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor" /></svg>}
            </button>
            <div className="fl-player-meta">
              <span>{play === 'on' ? PL.playing : PL.paused}</span>
              <b>{(() => { const i = f.chapters.findIndex((x) => x.id === lastCh.current); const ch = f.chapters[Math.max(0, i)]; return `${ch.n} · ${ch.label}`; })()}</b>
              <i><em ref={playBarRef} /></i>
            </div>
            <button type="button" className="fl-player-x" onClick={stopPlay} aria-label={PL.close} tabIndex={play === 'off' ? -1 : 0} data-cursor="link">
              <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </section>

      <div className="fl-after">
        <section className="fl-sec" id="tarifs">
          <div className="fl-sec-head">
            <div>
              <span className="fl-label">{isAr ? 'الأسعار' : language === 'en' ? 'Pricing' : 'Tarifs'}</span>
              <h2>{c.pricingTitle}</h2>
            </div>
            <p>{c.pricingSub}</p>
          </div>
          <div className="fl-plans">
            {c.plans.map((plan, i) => <Plan key={plan.name} plan={plan} hot={i === 1} c={c} cta={cta} />)}
          </div>
        </section>

        <section className="fl-sec fl-faq" id="faq">
          <div>
            <span className="fl-label">FAQ</span>
            <div className="fl-sec-head" style={{ marginBottom: 0 }}><h2>{c.faqTitle}</h2></div>
            <p style={{ color: 'var(--s-text-2)', marginTop: 24, maxWidth: '36ch', lineHeight: 1.6 }}>{c.pricingSub}</p>
            <Link to="/faq" className="slink" style={{ marginTop: 18 }}><Scramble text={isAr ? 'كل الأسئلة' : language === 'en' ? 'All questions' : 'Toutes les questions'} /> <Arrow /></Link>
          </div>
          <div className="fl-faq-list">
            {faqs.slice(0, 6).map((q, i) => (
              <div key={q.q} className={`fl-q${openQ === i ? ' is-open' : ''}`}>
                <button type="button" onClick={() => setOpenQ(openQ === i ? -1 : i)} aria-expanded={openQ === i} data-cursor="link">
                  <span>{q.q}</span><b aria-hidden="true">+</b>
                </button>
                <div><p>{q.a}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="fl-sec fl-close" ref={closeRef}>
          <SplitText as="h2" lines={c.closeTitle} active={closeIn} lang={language} step={18} />
          <p className={`rise${closeIn ? ' is-in' : ''}`}>{c.closeSub}</p>
          <div className={`rise${closeIn ? ' is-in' : ''}`} style={{ '--d': '200ms' }}>
            <Magnetic strength={0.45}><Link to="/register" className="sbtn" data-cursor="link"><span>{cta}</span><i><Arrow /></i></Link></Magnetic>
          </div>
        </section>
      </div>
    </div>
  );
}
