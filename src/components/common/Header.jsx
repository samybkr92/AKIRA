import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from './AkiraLogo';
import { ScrollTrigger } from '../../lib/motion';
import { Scramble, Magnetic } from '../../site/experience';

export function LangSwitch({ className = '' }) {
  const { language, setLanguage } = useAkira();
  return (
    <div className={`sn-lang ${className}`} dir="ltr" role="group" aria-label="Language">
      {[['fr', 'FR', 'Français'], ['ar', 'ع', 'العربية'], ['en', 'EN', 'English']].map(([code, label, name]) => (
        <button key={code} type="button" className={language === code ? 'is-on' : ''} aria-pressed={language === code} aria-label={name} onClick={() => setLanguage(code)}>
          {label}
        </button>
      ))}
    </div>
  );
}

export function Arrow() {
  return <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 13 13 3M5.5 3H13v7.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState({ solid: false, hidden: false });
  const location = useLocation();
  const { user, language } = useAkira();
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);

  const links = [
    { label: L('Fonctionnalités', 'Features', 'المزايا'), path: '/features' },
    { label: L('Tarifs', 'Pricing', 'الأسعار'), path: '/pricing' },
    { label: L('À propos', 'About', 'من نحن'), path: '/about' },
    { label: L('Blog', 'Blog', 'المدونة'), path: '/blog' },
    { label: L('FAQ', 'FAQ', 'الأسئلة الشائعة'), path: '/faq' },
    { label: L('Contact', 'Contact', 'اتصل بنا'), path: '/contact' },
  ];
  const login = user ? L('Tableau de bord', 'Dashboard', 'لوحة التحكم') : L('Connexion', 'Sign in', 'الدخول');
  const cta = L('Essayer gratuitement', 'Start free', 'جرّب مجاناً');

  useEffect(() => {
    let solid = false, hidden = false;
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll();
        const nSolid = y > 40;
        const nHidden = y > 600 && self.direction === 1;
        if (nSolid !== solid || nHidden !== hidden) { solid = nSolid; hidden = nHidden; setState({ solid, hidden }); }
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle('sn-locked', open);
    return () => document.documentElement.classList.remove('sn-locked');
  }, [open]);

  return (
    <>
      <header className={`sn${state.solid ? ' is-solid' : ''}${state.hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
        <Link to="/" aria-label="Akira" className="sn-brand" data-cursor="link"><AkiraLogo size={26} /></Link>
        <nav className="sn-links" aria-label={L('Navigation principale', 'Main navigation', 'التنقل الرئيسي')}>
          {links.slice(0, 5).map((l) => (
            <NavLink key={l.path} to={l.path}><Scramble text={l.label} /></NavLink>
          ))}
        </nav>
        <div className="sn-actions">
          <LangSwitch className="sn-hide-sm" />
          <Link to={user ? '/dashboard' : '/login'} className="sn-login sn-hide-sm"><Scramble text={login} /></Link>
          <Magnetic className="sn-hide-sm">
            <Link to="/register" className="sbtn sbtn--sm" data-cursor="link">
              <span>{cta}</span><i><Arrow /></i>
            </Link>
          </Magnetic>
          <button type="button" className="sn-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            <i /><i />
          </button>
        </div>
      </header>

      <div className={`sn-menu${open ? ' is-open' : ''}`} aria-hidden={!open} inert={open ? undefined : ''}>
        <nav>
          {links.map((l, i) => (
            <Link key={l.path} to={l.path} style={{ '--i': i }}>
              <small>{String(i + 1).padStart(2, '0')}</small><span>{l.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sn-menu-foot">
          <LangSwitch />
          <Link to={user ? '/dashboard' : '/login'} className="sbtn sbtn--ghost">{login}</Link>
          <Link to="/register" className="sbtn"><span>{cta}</span><i><Arrow /></i></Link>
        </div>
      </div>
    </>
  );
}
