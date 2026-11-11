import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useSmoothScroll, scrollToTop, useReveal } from '../../lib/motion';
import { useAkira } from '../../context/AkiraContext';
import { Cursor } from '../../site/experience';

export default function PublicLayout() {
  const { pathname } = useLocation();
  const { language } = useAkira();
  const main = useRef(null);
  useSmoothScroll(true);

  useEffect(() => { scrollToTop(); }, [pathname]);

  // Inner pages: blocks rise into place as they scroll into view (the landing runs its own choreography).
  useReveal(main, ':scope > :not(.fl):not(.pg-site) > *, :scope > :not(.fl):not(.pg-site) > * > section', [pathname, language]);

  return (
    <div className="ak-public">
      <Cursor />
      <Header />
      <main ref={main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
