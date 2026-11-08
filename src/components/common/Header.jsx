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
    { label: t('nav.features', isAr ? 'المميزات' : 'Fonctionnalités'), path: '/features' },
    { label: t('nav.pricing', isAr ? 'الأسعار' : 'Tarifs'), path: '/pricing' },
    { label: t('nav.about', isAr ? 'عن أكيرا' : 'À Propos'), path: '/about' },
    { label: t('nav.faq', isAr ? 'الأسئلة الشائعة' : 'FAQ'), path: '/faq' },
    { label: t('nav.blog', isAr ? 'المدونة' : 'Blog'), path: '/blog' },
    { label: t('nav.contact', isAr ? 'اتصل بنا' : 'Contact'), path: '/contact' }
  ];

  return (
    <header className="site-header font-sans">
      <Link to="/" className="brand" aria-label="Akira Home">
        <AkiraLogo size={32} tag="V4.0" />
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

        {/* Mobile drawer quick actions */}
        <div className="flex sm:hidden items-center justify-between py-3 border-t border-[rgba(128,77,42,0.15)] mt-2">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#804d2a]/15 text-[#c8864e]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>{theme === 'dark' ? (isAr ? 'الوضع الفاتح' : 'Mode Clair') : (isAr ? 'الوضع الداكن' : 'Mode Sombre')}</span>
          </button>
        </div>

        <Link
          className="mobile-login"
          to={user ? '/dashboard' : '/login'}
          onClick={() => setOpen(false)}
        >
          {user ? (isAr ? 'لوحة التحكم' : 'Tableau de Bord') : (isAr ? 'تسجيل الدخول' : 'Connexion')}
        </Link>
        <Link
          className="mobile-cta"
          to="/register"
          onClick={() => setOpen(false)}
        >
          {isAr ? 'ابدأ مجاناً' : "Démarrer l'Essai"} <ArrowUpRight size={15} />
        </Link>
      </nav>

      <div className="header-actions flex items-center gap-2 sm:gap-3">
        {/* Language Switcher - ALWAYS VISIBLE ON ALL SCREENS */}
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
          title={theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'}
          className="w-8 h-8 rounded-full bg-[#18130e] hover:bg-[#24160f] border border-[rgba(230,185,141,0.2)] flex items-center justify-center text-[#c8864e] transition cursor-pointer shrink-0"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <Link to={user ? '/dashboard' : '/login'} className="login-link hidden sm:inline-flex">
          {user ? (isAr ? 'لوحة التحكم' : 'Tableau de Bord') : (isAr ? 'تسجيل الدخول' : 'Connexion')}
        </Link>
        <Link to="/register" className="header-cta hidden sm:inline-flex">
          {isAr ? 'ابدأ مجاناً' : "Démarrer l'Essai"} <ArrowUpRight size={15} />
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
