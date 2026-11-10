import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from './AkiraLogo';
import { ScrollTrigger } from '../../lib/motion';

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
    // ScrollTrigger batches scroll reads; state only changes when a threshold is crossed
    let solid = false, hidden = false;
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll();
        const nSolid = y > 24;
        const nHidden = y > 500 && self.direction === 1;
        if (nSolid !== solid || nHidden !== hidden) {
          solid = nSolid; hidden = nHidden;
          setState({ solid, hidden });
        }
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`ak-nav${location.pathname === '/' ? ' on-film' : ''}${state.solid ? ' is-solid' : ''}${state.hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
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
            {t('nav.register', 'Essayer gratuitement')}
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
          <Link to="/register" className="ak-btn">{t('nav.register', 'Essayer gratuitement')}</Link>
        </div>
      </div>
    </>
  );
}
