import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sun, Moon, Globe } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from './AkiraLogo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, theme, toggleTheme, language, setLanguage, t } = useAkira();
  const isAr = language === 'ar';

  const links = [
    { label: t('nav.features', 'Fonctionnalités'), path: '/features' },
    { label: t('nav.pricing', 'Tarifs'), path: '/pricing' },
    { label: t('nav.about', 'À Propos'), path: '/about' },
    { label: t('nav.faq', 'FAQ'), path: '/faq' },
    { label: t('nav.blog', 'Blog'), path: '/blog' },
    { label: t('nav.contact', 'Contact'), path: '/contact' }
  ];

  return (
    <header className="nav font-sans">
      <div className="wrap nav__bar flex items-center justify-between w-full h-full">
        <a className="skip-link sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:p-2 focus:bg-[#804d2a] focus:text-white focus:rounded-md" href="#main-content">
          {isAr ? 'الانتقال إلى المحتوى' : 'Aller au contenu'}
        </a>

        {/* Brand / Logo */}
        <Link to="/" className="nav__logo flex items-center gap-2" aria-label="Akira Home">
          <AkiraLogo size={32} tag="V4.0" />
        </Link>

        {/* Navigation Links Desktop */}
        <nav className="nav__links hidden lg:flex items-center gap-7 text-xs font-semibold" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.path}
              className={`transition hover:text-[#c8864e] ${
                location.pathname === link.path ? 'text-[#c8864e] font-bold' : 'text-[#ded2be]'
              }`}
              to={link.path}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="nav__actions flex items-center gap-2.5 sm:gap-3.5">
          {/* Language Switcher */}
          <div className="flex items-center gap-0.5 bg-[#18130e] border border-[rgba(230,185,141,0.22)] rounded-full p-1 text-xs shadow-sm">
            <Globe className="w-3.5 h-3.5 text-[#c8864e] ml-1.5 hidden sm:inline" />
            <button
              onClick={() => setLanguage('fr')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'fr' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage('ar')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'ar' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
              }`}
            >
              عربي
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                language === 'en' ? 'bg-[#804d2a] text-[#fbf7f0] shadow-sm' : 'text-[#a69580] hover:text-[#fbf7f0]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? t('nav.light_mode', 'Activer le mode clair') : t('nav.dark_mode', 'Activer le mode sombre')}
            className="w-8 h-8 rounded-full bg-[#18130e] hover:bg-[#24160f] border border-[rgba(230,185,141,0.2)] flex items-center justify-center text-[#c8864e] transition cursor-pointer shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Sign In */}
          <Link to={user ? '/dashboard' : '/login'} className="hidden sm:inline-flex text-xs font-semibold text-[#ded2be] hover:text-[#fbf7f0] px-3 py-1.5 transition">
            {user ? t('nav.dashboard', 'Tableau de Bord') : t('nav.login', 'Connexion')}
          </Link>

          {/* Primary CTA Button */}
          <Link to="/register" className="btn btn--primary hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl bg-gradient-to-r from-[#804d2a] to-[#c8864e] text-white hover:brightness-110 shadow-md transition">
            <span>{t('nav.register', "Démarrer l'Essai")}</span>
            <svg className="m-arrow w-3 h-3 rtl:rotate-180" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            className="nav__toggle lg:hidden p-2 rounded-xl text-[#ded2be] hover:text-[#fbf7f0] bg-[#18130e] border border-[rgba(230,185,141,0.15)] cursor-pointer"
            type="button"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bg-[#0c0907]/98 backdrop-blur-2xl border-b border-[rgba(230,185,141,0.18)] p-6 space-y-4 shadow-2xl z-50">
          <div className="flex flex-col space-y-3">
            {links.map((link) => (
              <Link
                key={link.path}
                className="text-sm font-semibold text-[#ded2be] hover:text-[#c8864e] py-2 border-b border-[rgba(230,185,141,0.1)] transition"
                to={link.path}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <Link
              to={user ? '/dashboard' : '/login'}
              className="w-full py-3 text-center text-xs font-semibold rounded-xl bg-[#18120c] border border-[rgba(230,185,141,0.15)] text-[#fbf7f0]"
              onClick={() => setOpen(false)}
            >
              {user ? t('nav.dashboard', 'Tableau de Bord') : t('nav.login', 'Connexion')}
            </Link>
            <Link
              to="/register"
              className="btn btn--primary w-full py-3 text-center text-xs font-bold rounded-xl bg-gradient-to-r from-[#804d2a] to-[#c8864e] text-white flex items-center justify-center gap-2 shadow-lg"
              onClick={() => setOpen(false)}
            >
              <span>{t('nav.register', "Démarrer l'Essai")}</span>
              <ArrowUpRight size={15} className="rtl:rotate-90" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
