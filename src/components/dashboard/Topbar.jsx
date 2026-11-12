import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Bell, Search, Store, ShieldCheck, X, LogOut, UserRound } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { LangSwitch } from '../common/Header';
import { AkiraMark } from '../common/AkiraLogo';
import { getAppNav } from '../../data/appNav';

export default function Topbar({ onToggleSidebar, onOpenPalette, scrolled }) {
  const { user, notifications, isAdmin, setIsAdmin, language, isLive, signOutLive } = useAkira();
  const [menu, setMenu] = useState(false);
  const me = useRef(null);
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const unread = notifications.filter((n) => !n.read).length;

  const all = getAppNav(L).flatMap((s) => s.items.map((i) => ({ ...i, section: s.title })));
  const current = all.filter((i) => pathname === i.path || (!i.end && pathname.startsWith(i.path))).sort((a, b) => b.path.length - a.path.length)[0];

  useEffect(() => {
    const close = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
      if (me.current && !me.current.contains(e.target)) setMenu(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  return (
    <header className={`app-top${scrolled ? ' is-scrolled' : ''}`}>
      <button type="button" className="ak-icon-btn app-top-menu" onClick={onToggleSidebar} aria-label="Menu"><Menu size={17} /></button>
      <Link to="/dashboard" className="app-top-mark" aria-label="Akira"><AkiraMark size={22} /></Link>

      <div className="app-crumb">
        <span>{current?.section || user.businessName}</span>
        <b>{current?.label || L('Tableau de bord', 'Dashboard', 'لوحة التحكم')}</b>
      </div>

      <button type="button" className="app-search" onClick={onOpenPalette}>
        <Search size={15} />
        <span>{L('Rechercher une commande, une page…', 'Search orders, pages…', 'ابحث عن طلبية أو صفحة…')}</span>
        <kbd>⌘K</kbd>
      </button>

      <div className="app-top-actions">
        <LangSwitch className="ak-lang app-hide-sm" />
        <Link to={`/store/${user.storeSlug}`} target="_blank" className="ak-icon-btn app-hide-sm" title={L('Voir ma boutique', 'View storefront', 'عرض المتجر')}><Store size={15} /></Link>
        <button
          type="button"
          className={`ak-icon-btn app-hide-sm${isAdmin ? ' is-on' : ''}`}
          title={L('Console plateforme', 'Platform console', 'لوحة المنصة')}
          onClick={() => { setIsAdmin(true); navigate('/admin'); }}
        >
          <ShieldCheck size={15} />
        </button>

        <div className="app-notif" ref={box}>
          <button type="button" className="ak-icon-btn" onClick={() => setOpen(!open)} aria-label="Notifications">
            <Bell size={15} />
            {unread > 0 && <i className="app-dot" />}
          </button>
          {open && (
            <div className="app-pop ak-glass">
              <div className="app-pop-head">
                <b>{L('Notifications', 'Notifications', 'الإشعارات')}</b>
                <button type="button" onClick={() => setOpen(false)}><X size={14} /></button>
              </div>
              {notifications.length === 0 && <p className="app-pop-empty">{L('Rien de nouveau.', 'Nothing new.', 'لا جديد.')}</p>}
              {notifications.slice(0, 8).map((n) => (
                <div className={`app-pop-item is-${n.type}`} key={n.id}>
                  <b>{n.title}</b>
                  <p>{n.message}</p>
                  <small>{n.time}</small>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="app-notif" ref={me}>
          <button type="button" className="app-avatar" title={user.name} aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            {(user.name || '?').split(' ').filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
          </button>
          {menu && (
            <div className="app-pop app-me ak-glass" role="menu">
              <div className="app-me-who">
                <b>{user.name}</b>
                <small>{user.email}</small>
                <em className={isLive ? 'is-live' : ''}>{isLive ? L('Compte réel · enregistré dans la base', 'Real account · saved to the database', 'حساب حقيقي · محفوظ في قاعدة البيانات') : L('Démo · données d\'exemple', 'Demo · sample data', 'عرض · بيانات تجريبية')}</em>
              </div>
              <Link to="/dashboard/settings" role="menuitem" onClick={() => setMenu(false)}><UserRound size={15} />{L('Profil et boutique', 'Profile and store', 'الملف والمتجر')}</Link>
              {isLive
                ? <button type="button" role="menuitem" onClick={signOutLive}><LogOut size={15} />{L('Se déconnecter', 'Sign out', 'تسجيل الخروج')}</button>
                : <Link to="/register" role="menuitem" onClick={() => setMenu(false)}><LogOut size={15} />{L('Créer mon vrai compte', 'Create my real account', 'أنشئ حسابي الحقيقي')}</Link>}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
