import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sun, Moon, Globe } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from './AkiraLogo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, theme, toggleTheme, language, setLanguage, t } = useAkira();

  const links = [
    { label: t('nav.features', 'Fonctionnalités'), path: '/features' },
    { label: t('nav.pricing', 'Tarifs'), path: '/pricing' },
    { label: t('nav.about', 'À Propos'), path: '/about' },
    { label: t('nav.faq', 'FAQ'), path: '/faq' },
    { label: t('nav.blog', 'Blog'), path: '/blog' },
    { label: t('nav.contact', 'Contact'), path: '/contact' }
  ];

  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Akira Home">
        <AkiraLogo size={30} tag="V4.0" />
      </Link>

      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map((link) => (
          <Link
            key={link.path}
            className={location.pathname === link.path ? 'active' : ''}
            to={link.path}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        {/* Mobile Theme & Language */}
        <div className="flex sm:hidden items-center justify-between py-3 border-t border-[rgba(128,77,42,0.15)] mt-2">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#804d2a]/15 text-[#c8864e]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>{theme === 'dark' ? t('nav.light_mode', 'Mode Clair') : t('nav.dark_mode', 'Mode Sombre')}</span>
          </button>

          <div className="flex items-center gap-1 bg-[#804d2a]/15 p-1 rounded-full text-xs">
            {['fr', 'ar', 'en'].map(l => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                className={`px-2.5 py-0.5 rounded-full uppercase text-[10px] font-bold ${
                  language === l ? 'bg-[#804d2a] text-white' : 'text-[#a69580]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <Link
          className="mobile-login"
          to={user ? '/dashboard' : '/login'}
          onClick={() => setOpen(false)}
        >
          {user ? t('nav.dashboard', 'Tableau de Bord') : t('nav.login', 'Connexion')}
        </Link>
        <Link
          className="mobile-cta"
          to="/register"
          onClick={() => setOpen(false)}
        >
          {t('nav.register', "Démarrer l'Essai")} <ArrowUpRight size={15} />
        </Link>
      </nav>

      <div className="header-actions">
        {/* Language Switcher */}
        <div className="hidden md:flex items-center gap-1 bg-[#18130e] border border-[rgba(230,185,141,0.2)] rounded-full p-1 text-xs">
          <Globe className="w-3.5 h-3.5 text-[#c8864e] ml-1.5" />
          <button
            onClick={() => setLanguage('fr')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
              language === 'fr' ? 'bg-[#804d2a] text-[#fbf7f0]' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            FR
          </button>
          <button
            onClick={() => setLanguage('ar')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
              language === 'ar' ? 'bg-[#804d2a] text-[#fbf7f0]' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            عربي
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
              language === 'en' ? 'bg-[#804d2a] text-[#fbf7f0]' : 'text-[#a69580] hover:text-[#fbf7f0]'
            }`}
          >
            EN
          </button>
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'}
          className="w-8 h-8 rounded-full bg-[#18130e] hover:bg-[#24160f] border border-[rgba(230,185,141,0.2)] flex items-center justify-center text-[#c8864e] transition cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <Link to={user ? '/dashboard' : '/login'} className="login-link">
          {user ? t('nav.dashboard', 'Tableau de Bord') : t('nav.login', 'Connexion')}
        </Link>
        <Link to="/register" className="header-cta">
          {t('nav.register', "Démarrer l'Essai")} <ArrowUpRight size={15} />
        </Link>
      </div>

      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}