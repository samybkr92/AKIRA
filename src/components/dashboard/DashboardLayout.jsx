import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import OnboardingBar from './OnboardingBar';
import CommandPalette from './CommandPalette';
import { useReveal } from '../../lib/motion';
import { useAkira } from '../../context/AkiraContext';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [scroll, setScroll] = useState(0);
  const { pathname } = useLocation();
  const { language } = useAkira();
  const main = useRef(null);

  // Blocks of every page rise into place as they scroll into view.
  useReveal(main, ':scope > * > *', [pathname, language]);

  useEffect(() => { window.scrollTo(0, 0); setSidebarOpen(false); }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v); }
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScroll(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <div className="app">
      <div className="app-aura" />
      <div className="app-progress"><i style={{ transform: `scaleX(${scroll})` }} /></div>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-body">
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} onOpenPalette={() => setPalette(true)} scrolled={scroll > 0.005} />
        <OnboardingBar />
        <main className="app-main" ref={main}>
          <Outlet />
        </main>
      </div>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  );
}
