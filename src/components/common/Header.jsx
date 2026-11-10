import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Sun, Moon } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from './AkiraLogo';

export function LangSwitch({ className = '' }) {
  const { language, setLanguage } = useAkira();
  return (
    <div className={`ak-lang ${className}`} dir="ltr" role="group" aria-label="Language">
      {[['fr', 'FR'], ['ar', 'ع'], ['en', 'EN']].map(([code, label]) => (
        <button key={code} type="button" className={language === code ? 'is-on' : ''} onClick={() => setLanguage(code)}>
          {label}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState({ solid: false, hidden: false });
  const lastY = useRef(0);
  const location = useLocation();
  const { user, theme, toggleTheme, t } = useAkira();

  const links = [
    { label: t('nav.features', 'Fonctionnalités'), path: '/features' },
    { label: t('nav.pricing', 'Tarifs'), path: '/pricing' },
    { label: t('nav.about', 'À Propos'), path: '/about' },
    { label: t('nav.blog', 'Blog'), path: '/blog' },
    { label: t('nav.faq', 'FAQ'), path: '/faq' },
    { label: t('nav.contact', 'Contact'), path: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setState({ solid: y > 24, hidden: y > 500 && y > lastY.current });
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`ak-nav${state.solid ? ' is-solid' : ''}${state.hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
        <Link to="/" aria-label="Akira" className="ak-nav-brand"><AkiraLogo size={26} /></Link>

        <nav className="ak-nav-links">
          {links.slice(0, 5).map((l) => (
            <NavLink key={l.path} to={l.path}><span data-text={l.label}>{l.label}</span></NavLink>
          ))}
        </nav>

        <div className="ak-nav-actions">
          <LangSwitch />
          <button type="button" className="ak-icon-btn" onClick={toggleTheme} aria-label="Theme">
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Link to={user ? '/dashboard' : '/login'} className="ak-nav-login">
            {user ? t('nav.dashboard', 'Tableau de Bord') : t('nav.login', 'Connexion')}
          </Link>
          <Link to="/register" className="ak-btn ak-btn--sm ak-nav-cta">
            {t('nav.register', "Démarrer l'Essai")} <ArrowUpRight size={14} />
          </Link>
          <button type="button" className="ak-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            <i /><i />
          </button>
        </div>
      </header>

      <div className={`ak-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav>
          {links.map((l, i) => (
            <Link key={l.path} to={l.path} style={{ '--i': i }}>
              <small>0{i + 1}</small>{l.label}
            </Link>
          ))}
        </nav>
        <div className="ak-menu-foot">
          <LangSwitch />
          <Link to={user ? '/dashboard' : '/login'} className="ak-btn ak-btn--ghost">
            {user ? t('nav.dashboard', 'Tableau de Bord') : t('nav.login', 'Connexion')}
          </Link>
          <Link to="/register" className="ak-btn">{t('nav.register', "Démarrer l'Essai")} <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </>
  );
}
