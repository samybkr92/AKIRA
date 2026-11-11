import React, { useEffect, useRef, useState } from 'react';
import { SplitText } from './experience';
import { AkiraMark } from '../components/common/AkiraLogo';

/** true once the element has come on screen (stays true). */
export function useInView(ref, { threshold = 0.2, rootMargin = '0px 0px -8% 0px' } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') { setInView(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, rootMargin]);
  return inView;
}

/** A block that rises softly into place when it comes on screen. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <Tag ref={ref} className={`rise${inView ? ' is-in' : ''} ${className}`} style={{ '--d': `${delay}ms`, ...(rest.style || {}) }} {...rest}>
      {children}
    </Tag>
  );
}

/** Top of every inner page: a huge title that types itself in over a slow, living backdrop. */
export function PageHero({ kicker, title, sub, lang = 'fr', children, aside, compact = false }) {
  const [on, setOn] = useState(false);
  const glow = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 120);
    const el = glow.current;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let raf = 0;
    let tx = 0.7, ty = 0.35, x = 0.7, y = 0.35;
    const move = (e) => { tx = e.clientX / window.innerWidth; ty = Math.min(0.9, e.clientY / window.innerHeight); };
    const tick = () => {
      x += (tx - x) * 0.04; y += (ty - y) * 0.04;
      if (el) { el.style.setProperty('--gx', `${x * 100}%`); el.style.setProperty('--gy', `${y * 100}%`); }
      raf = requestAnimationFrame(tick);
    };
    if (fine && el) { window.addEventListener('pointermove', move, { passive: true }); raf = requestAnimationFrame(tick); }
    return () => { clearTimeout(t); cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, []);
  return (
    <section className={`ph${compact ? ' ph--compact' : ''}${on ? ' is-in' : ''}`}>
      <div className="ph-bg" ref={glow} aria-hidden="true">
        <i className="ph-grid" />
        <i className="ph-glow" />
        <span className="ph-mark"><AkiraMark size={520} /></span>
      </div>
      <div className="ph-inner">
        <div className="ph-copy">
          {kicker && <span className="ph-kicker rise" style={{ '--d': '0ms' }}><i />{kicker}</span>}
          <SplitText as="h1" lines={title} active={on} lang={lang} delay={100} step={18} />
          {sub && <p className="ph-sub rise" style={{ '--d': '520ms' }}>{sub}</p>}
          {children && <div className="ph-actions rise" style={{ '--d': '650ms' }}>{children}</div>}
        </div>
        {aside && <div className="ph-aside rise" style={{ '--d': '420ms' }}>{aside}</div>}
      </div>
    </section>
  );
}

/** Section heading: small label, title that reveals in view, optional line. */
export function SectionHead({ label, title, sub, lang = 'fr', center = false }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className={`sh${center ? ' sh--center' : ''}${inView ? ' is-in' : ''}`}>
      <div>
        {label && <span className="sh-label rise">{label}</span>}
        <SplitText as="h2" lines={title} active={inView} lang={lang} delay={60} step={12} />
      </div>
      {sub && <p className="rise" style={{ '--d': '300ms' }}>{sub}</p>}
    </div>
  );
}

/** Card with a light that follows the pointer. */
export function Spot({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return <Tag ref={ref} className={`spc ${className}`} onPointerMove={move} {...rest}>{children}</Tag>;
}

/** One slow marquee (a page holds one at most). */
export function Marquee({ items, speed = 60 }) {
  const row = [...items, ...items];
  return (
    <div className="mq" aria-hidden="true" style={{ '--mq-t': `${speed}s` }}>
      <div className="mq-track">{row.map((t, i) => <span key={i}>{t}<i /></span>)}</div>
    </div>
  );
}

/** Closing call to action used at the foot of inner pages. */
export function CtaBand({ title, sub, lang = 'fr', children }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <section ref={ref} className={`ctab${inView ? ' is-in' : ''}`}>
      <i className="ctab-glow" aria-hidden="true" />
      <SplitText as="h2" lines={title} active={inView} lang={lang} step={16} />
      {sub && <p className="rise" style={{ '--d': '300ms' }}>{sub}</p>}
      <div className="ctab-actions rise" style={{ '--d': '420ms' }}>{children}</div>
    </section>
  );
}

/** A statement whose words light up as it scrolls past (scrubbed, never timed). */
export function Manifesto({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let st;
    let alive = true;
    import('../lib/motion').then(({ gsap, ScrollTrigger, prefersReducedMotion }) => {
      if (!alive || prefersReducedMotion()) { el.classList.add('is-static'); return; }
      const words = el.querySelectorAll('span');
      st = ScrollTrigger.create({
        trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true,
        onUpdate: (self) => {
          const k = self.progress * words.length;
          words.forEach((w, i) => { w.style.opacity = String(0.14 + 0.86 * Math.min(1, Math.max(0, k - i))); });
        },
      });
      gsap.set(words, { opacity: 0.14 });
    });
    return () => { alive = false; if (st) st.kill(); };
  }, [text]);
  return <p className="mf" ref={ref}>{text.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>;
}

/** A number that counts up once when it comes on screen. */
export function CountUp({ to, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1600);
      setV(Math.round(to * (1 - Math.pow(1 - k, 4))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <b ref={ref} className={className} dir="ltr">{v.toLocaleString('fr-FR').replace(/ | /g, ' ')}</b>;
}
