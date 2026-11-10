import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useSmoothScroll, scrollToTop, useReveal } from '../../lib/motion';
import { useAkira } from '../../context/AkiraContext';

export default function PublicLayout() {
  const { pathname } = useLocation();
  const { language } = useAkira();
  const main = useRef(null);
  useSmoothScroll(true);

  useEffect(() => { scrollToTop(); }, [pathname]);

  // Inner pages: blocks rise into place as they scroll into view (the landing runs its own choreography).
  useReveal(main, ':scope > :not(.lp) > *, :scope > :not(.lp) > * > section', [pathname, language]);

  return (
    <div className="ak-public">
      <div className="ak-grain" />
      <Header />
      <main ref={main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
