/**
 * React glue between the page and the film engine.
 *
 *   const WINDOWS = [['hero', 0, 0.075], ['one', 0.1, 0.215], ...];   // shared with the scene
 *   const { canvasRef, trackRef, barRef, filmRef, active, ready, failed, progress, yOf, pNow, jumpTo, scrollToP } =
 *     useScrollFilm({ windows: WINDOWS, load: () => import('./film/scene.js'), options: {...} });
 *
 * Requires gsap + ScrollTrigger and (optionally) Lenis for smooth scroll: pass `getLenis`.
 */
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollFilm({ windows, load, options = {}, getLenis = () => null, deps = [] }) {
  const canvasRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const filmRef = useRef(null);
  const [progress, setProgress] = useState(0);     // loading progress for the preloader
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(windows[0][0]);

  // build the film (again when deps such as the language change)
  useEffect(() => {
    let alive = true;
    let film;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const light = window.matchMedia('(max-width: 760px)').matches; // phones: lighter geometry, never blurrier
    window.scrollTo(0, 0);
    (async () => {
      try {
        setProgress(0.1);
        const { createScene } = await load();
        if (!alive) return;
        film = await createScene(canvasRef.current, { ...options, light, reduced, onProgress: (k) => alive && setProgress(0.1 + k * 0.9) });
        if (!alive) { film.dispose(); return; }
        filmRef.current = film;
        const onResize = () => film.resize();
        const onVis = () => film.setVisible(!document.hidden);
        window.addEventListener('resize', onResize);
        document.addEventListener('visibilitychange', onVis);
        film.cleanup = () => { window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis); };
        film.start();
      } catch (err) {
        console.warn('Film unavailable, showing the still', err);
        if (alive) { setFailed(true); setProgress(1); }
      }
    })();
    return () => {
      alive = false;
      if (film) { film.cleanup && film.cleanup(); film.dispose(); }
      filmRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // scroll drives the film; React state changes only when the chapter changes
  useEffect(() => {
    let current = windows[0][0];
    const st = ScrollTrigger.create({
      trigger: trackRef.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress;
        if (filmRef.current) filmRef.current.state.pt = p;
        if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
        const hit = windows.find(([, a, b]) => p >= a && p <= b);
        const id = hit ? hit[0] : '';
        if (id !== current) { current = id; setActive(id); }
      },
    });
    return () => st.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const yOf = (p) => { const el = trackRef.current; return el.offsetTop + p * (el.offsetHeight - window.innerHeight); };
  const pNow = () => { const el = trackRef.current; return Math.min(1, Math.max(0, (window.scrollY - el.offsetTop) / (el.offsetHeight - window.innerHeight))); };
  const jumpTo = (p) => { const l = getLenis(); if (l) l.scrollTo(yOf(p), { immediate: true, force: true }); else window.scrollTo(0, yOf(p)); };
  const scrollToP = (p, duration = 2.2) => {
    const l = getLenis();
    if (l) l.scrollTo(yOf(p), { duration, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else window.scrollTo({ top: yOf(p), behavior: 'smooth' });
  };

  return { canvasRef, trackRef, barRef, filmRef, progress, failed, active, yOf, pNow, jumpTo, scrollToP };
}
