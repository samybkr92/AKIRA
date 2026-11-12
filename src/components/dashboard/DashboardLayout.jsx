import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { AkiraMark } from '../common/AkiraLogo';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import OnboardingBar from './OnboardingBar';
import CommandPalette from './CommandPalette';
import { ScrollTrigger } from '../../lib/motion';

/** Shown while a real account loads, or when it cannot: never the demo shop in its place. */
function SessionGate({ session, retry, language }) {
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);
  if (session.status === 'loading') {
    return <div className="app-gate" aria-busy="true"><AkiraMark size={34} className="app-gate-mark" /><span>{L('Chargement de votre boutique…', 'Loading your store…', 'جارٍ تحميل متجرك…')}</span></div>;
  }
  const expired = session.status === 'expired';
  return (
    <div className="app-gate" role="alert">
      <AkiraMark size={34} />
      <b>{expired ? L('Session expirée', 'Session ended', 'انتهت الجلسة') : L('Impossible de charger vos données', 'Your data could not load', 'تعذّر تحميل بياناتك')}</b>
      <span>{expired ? L('Reconnectez-vous pour continuer. Rien n\'a été perdu.', 'Sign in again to continue. Nothing was lost.', 'سجّل الدخول للمتابعة. لم يضع شيء.') : L('Vérifiez la connexion puis réessayez.', 'Check the connection and try again.', 'تحقق من الاتصال وأعد المحاولة.')}</span>
      {expired
        ? <Link to="/login" className="ui-btn ui-btn--primary">{L('Se reconnecter', 'Sign in', 'تسجيل الدخول')}</Link>
        : <button type="button" className="ui-btn ui-btn--primary" onClick={retry}>{L('Réessayer', 'Try again', 'أعد المحاولة')}</button>}
    </div>
  );
}

export default function DashboardLayout() {
  const { session, connectLive, language } = useAkira();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);
  const { pathname } = useLocation();
  const main = useRef(null);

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

  if (session.status === 'loading' || session.status === 'error' || session.status === 'expired') {
    return <div className="app"><SessionGate session={session} retry={() => connectLive().catch(() => {})} language={language} /></div>;
  }

  return (
    <div className="app">
      <div className="app-aura" />
      <div className="app-progress"><i ref={bar} /></div>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-body">
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} onOpenPalette={() => setPalette(true)} scrolled={scrolled} />
        <OnboardingBar />
        <main className="app-main" ref={main} key={pathname}>
          <Outlet />
        </main>
      </div>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  );
}
