import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { gsap, useSmoothScroll, scrollToTop, useReveal, prefersReducedMotion } from '../../lib/motion';
import { useAkira } from '../../context/AkiraContext';

/** Soft dot that trails the pointer and swells over interactive elements (desktop only). */
function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
    const move = (e) => {
      el.classList.add('is-live');
      x(e.clientX); y(e.clientY);
      el.classList.toggle('is-hover', !!e.target.closest('a, button, input, select, [role="button"]'));
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return <div className="ak-cursor" ref={ref} aria-hidden="true" />;
}

export default function PublicLayout() {
  const { pathname } = useLocation();
  const { language } = useAkira();
  const main = useRef(null);
  useSmoothScroll(true);

  useEffect(() => { scrollToTop(); }, [pathname]);

  // Inner pages: every block fades up as it scrolls into view.
  useReveal(main, ':scope > :not(.lp) > *, :scope > :not(.lp) > * > section', [pathname, language]);

  return (
    <div className="ak-public">
      <div className="ak-grain" />
      <Cursor />
      <Header />
      <main ref={main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
