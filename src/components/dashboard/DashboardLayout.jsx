import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import OnboardingBar from './OnboardingBar';
import CommandPalette from './CommandPalette';
import { useReveal, ScrollTrigger } from '../../lib/motion';
import { useAkira } from '../../context/AkiraContext';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);
  const { pathname } = useLocation();
  const { language } = useAkira();
  const main = useRef(null);

  // Blocks of every page rise into place as they scroll into view.
  useReveal(main, ':scope > * > *', [pathname, language]);

  useEffect(() => { window.scrollTo(0, 0); setSidebarOpen(false); ScrollTrigger.refresh(); }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v); }
    };
    // progress line is written straight to the DOM; React state only flips at the threshold
    let was = false;
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        const now = self.scroll() > 8;
        if (now !== was) { was = now; setScrolled(now); }
      },
    });
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); st.kill(); };
  }, []);

  return (
    <div className="app">
      <div className="app-aura" />
      <div className="app-progress"><i ref={bar} /></div>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-body">
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} onOpenPalette={() => setPalette(true)} scrolled={scrolled} />
        <OnboardingBar />
        <main className="app-main" ref={main}>
          <Outlet />
        </main>
      </div>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  );
}
