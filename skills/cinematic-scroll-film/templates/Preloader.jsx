/**
 * Preloader: a counter that follows the real loading (never faster than a short beat), then lifts away
 * with a clip-path wipe. Put your logo mark in `.pl-mark`. Needs gsap.
 *   <Preloader progress={loading} onDone={() => setReady(true)} mark={<Logo />} />
 */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function Preloader({ progress, onDone, mark = null, label = 'Loading' }) {
  const root = useRef(null);
  const num = useRef(null);
  const bar = useRef(null);
  const shown = useRef({ v: 0 });
  const start = useRef(performance.now());
  const [gone, setGone] = useState(false);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setGone(true); onDone && onDone(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (gone || !root.current) return undefined;
    const paint = () => {
      const v = Math.round(shown.current.v);
      if (num.current) num.current.textContent = String(v).padStart(3, '0');
      if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
    };
    const elapsed = performance.now() - start.current;
    const target = Math.min(progress, Math.min(1, elapsed / 1300 + 0.25)) * 100;
    const tw = gsap.to(shown.current, { v: Math.max(target, shown.current.v), duration: 0.6, ease: 'power2.out', onUpdate: paint });
    let timer;
    if (progress >= 1) {
      timer = setTimeout(() => {
        gsap.to(shown.current, {
          v: 100, duration: 0.4, ease: 'power2.out', onUpdate: paint,
          onComplete: () => {
            gsap.timeline({ onComplete: () => setGone(true) })
              .to(root.current.querySelector('.pl-inner'), { yPercent: -30, opacity: 0, duration: 0.7, ease: 'power3.in' })
              .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1.0, ease: 'expo.inOut' }, '-=0.25')
              .add(() => onDone && onDone(), '-=0.55');
          },
        });
      }, Math.max(0, 1400 - elapsed));
    }
    return () => { tw.kill(); clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, gone]);

  if (gone) return null;
  return (
    <div className="pl" ref={root} role="status" aria-label={label}>
      <div className="pl-inner">
        <div className="pl-mark">{mark}</div>
        <div className="pl-row"><span className="pl-num" ref={num}>000</span><span className="pl-bar"><i ref={bar} /></span></div>
      </div>
    </div>
  );
}
