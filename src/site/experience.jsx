import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { AkiraMark } from '../components/common/AkiraLogo';

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ------------------------------------------------------------------ split text
   Lines reveal from under a mask, letter by letter (word by word for Arabic, whose letters join). */
export function SplitText({ lines, as: Tag = 'h1', className = '', active = true, lang = 'fr', delay = 0, step = 16 }) {
  const arr = Array.isArray(lines) ? lines : [lines];
  const byWord = lang === 'ar';
  let i = 0;
  return (
    <Tag className={`st ${active ? 'is-in' : ''} ${className}`} style={{ '--st-d': `${delay}ms`, '--st-s': `${step}ms` }} aria-label={arr.join(' ')}>
      {arr.map((line, li) => (
        <span className="st-line" key={li} aria-hidden="true">
          {line.split(/\s+/).filter(Boolean).map((word, wi, words) => (
            <React.Fragment key={wi}>
              {/* each word is its own mask, so a line that wraps never shows a letter from the row below */}
              <span className="st-w">
                {byWord
                  ? <span className="st-ch" style={{ '--i': i++ }}>{word}</span>
                  : Array.from(word).map((ch, ci) => <span key={ci} className="st-ch" style={{ '--i': i++ }}>{ch}</span>)}
              </span>
              {wi < words.length - 1 && ' '}
            </React.Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ scramble
   Short labels resolve from random glyphs. Latin only; other scripts stay as they are. */
const GLYPHS = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789/+=';
export function Scramble({ text, className = '', trigger = 'hover', active = true, as: Tag = 'span' }) {
  const ref = useRef(null);
  const run = () => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || /[؀-ۿ]/.test(text)) return;
    const target = text;
    let frame = 0;
    const total = Math.max(10, target.length * 2);
    cancelAnimationFrame(el._raf);
    const tick = () => {
      frame++;
      const done = Math.floor((frame / total) * target.length);
      el.textContent = target.split('').map((c, k) => (k < done || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
      if (frame < total) el._raf = requestAnimationFrame(tick); else el.textContent = target;
    };
    el._raf = requestAnimationFrame(tick);
  };
  useEffect(() => { if (trigger === 'active' && active) run(); /* eslint-disable-next-line */ }, [active, text]);
  useEffect(() => () => ref.current && cancelAnimationFrame(ref.current._raf), []);
  return <Tag ref={ref} className={className} onMouseEnter={trigger === 'hover' ? run : undefined}>{text}</Tag>;
}

/* ------------------------------------------------------------------ magnetic */
export function useMagnetic(strength = 0.35) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || prefersReducedMotion()) return undefined;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [strength]);
  return ref;
}

export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useMagnetic(strength);
  return <span ref={ref} className={`mg ${className}`}>{children}</span>;
}

/* ------------------------------------------------------------------ cursor
   A dot that follows exactly and a ring that trails it. data-cursor="link|view|hide" and
   data-cursor-label on any element change its shape. Desktop pointers only. */
export function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!finePointer() || prefersReducedMotion()) return undefined;
    setOn(true);
    document.documentElement.classList.add('has-cursor');
    return () => document.documentElement.classList.remove('has-cursor');
  }, []);
  useEffect(() => {
    if (!on) return undefined;
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' });
    let mode = '';
    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      const t = e.target.closest ? e.target.closest('[data-cursor], a, button, input, textarea, select, label') : null;
      let m = '';
      let text = '';
      if (t) {
        if (t.matches('input, textarea, select')) m = 'hide';
        else { m = t.getAttribute('data-cursor') || 'link'; text = t.getAttribute('data-cursor-label') || ''; }
      }
      if (!ring.current || !dot.current) return;
      if (m !== mode || (label.current && label.current.textContent !== text)) {
        mode = m;
        ring.current.dataset.mode = m;
        dot.current.dataset.mode = m;
        if (label.current) label.current.textContent = text;
      }
    };
    // React clears the refs before this effect's cleanup runs, so a late event can find them empty.
    const down = () => ring.current?.classList.add('is-down');
    const up = () => ring.current?.classList.remove('is-down');
    const out = (e) => { if (!e.relatedTarget) { ring.current?.classList.add('is-out'); dot.current?.classList.add('is-out'); } };
    const over = () => { ring.current?.classList.remove('is-out'); dot.current?.classList.remove('is-out'); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('pointerout', out);
    document.addEventListener('pointerover', over);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerout', out);
      document.removeEventListener('pointerover', over);
    };
  }, [on]);
  if (!on) return null;
  return (
    <>
      <div className="cur-ring" ref={ring} aria-hidden="true"><span ref={label} /></div>
      <div className="cur-dot" ref={dot} aria-hidden="true" />
    </>
  );
}

/* ------------------------------------------------------------------ preloader
   Counts to 100 following the real loading, never faster than a short beat, then lifts away. */
export function Preloader({ progress, onDone, label = 'Akira' }) {
  const root = useRef(null);
  const num = useRef(null);
  const bar = useRef(null);
  const shown = useRef({ v: 0 });
  const [gone, setGone] = useState(false);
  const start = useRef(performance.now());

  useLayoutEffect(() => {
    if (prefersReducedMotion()) { setGone(true); onDone && onDone(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (gone || !root.current) return undefined;
    const elapsed = performance.now() - start.current;
    const target = Math.min(progress, Math.min(1, elapsed / 1300 + 0.25)) * 100;
    const tw = gsap.to(shown.current, {
      v: Math.max(target, shown.current.v), duration: 0.6, ease: 'power2.out',
      onUpdate: () => {
        const v = Math.round(shown.current.v);
        if (num.current) num.current.textContent = String(v).padStart(3, '0');
        if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
      },
    });
    let timer;
    if (progress >= 1) {
      const wait = Math.max(0, 1400 - elapsed);
      timer = setTimeout(() => {
        gsap.to(shown.current, {
          v: 100, duration: 0.4, ease: 'power2.out',
          onUpdate: () => {
            const v = Math.round(shown.current.v);
            if (num.current) num.current.textContent = String(v).padStart(3, '0');
            if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
          },
          onComplete: () => {
            const tl = gsap.timeline({ onComplete: () => setGone(true) });
            tl.to(root.current.querySelector('.pl-inner'), { yPercent: -30, opacity: 0, duration: 0.7, ease: 'power3.in' })
              .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1.0, ease: 'expo.inOut' }, '-=0.25')
              .add(() => onDone && onDone(), '-=0.55');
          },
        });
      }, wait);
    } else {
      // keep the counter creeping while we wait
      timer = setTimeout(() => {}, 0);
    }
    return () => { tw.kill(); clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, gone]);

  if (gone) return null;
  return (
    <div className="pl" ref={root} role="status" aria-label={label}>
      <div className="pl-inner">
        <div className="pl-mark"><AkiraMark size={56} /></div>
        <div className="pl-row">
          <span className="pl-num" ref={num}>000</span>
          <span className="pl-bar"><i ref={bar} /></span>
        </div>
      </div>
    </div>
  );
}
