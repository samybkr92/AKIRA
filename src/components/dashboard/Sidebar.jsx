import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo, { AkiraMark } from '../common/AkiraLogo';
import { getAppNav } from '../../data/appNav';

export default function Sidebar({ isOpen, onClose }) {
  const { user, currentPlan, usage, orders, language } = useAkira();
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);
  const nav = getAppNav(L);
  const counts = {
    pending: orders.filter((o) => o.status === 'Pending').length,
    returned: orders.filter((o) => o.status === 'Returned' && !o.returnClosed).length,
  };
  const pct = Math.min(100, Math.round((usage.ordersUsed / currentPlan.orderLimit) * 100));

  return (
    <>
      <div className={`app-scrim${isOpen ? ' is-on' : ''}`} onClick={onClose} />
      <aside className={`app-side${isOpen ? ' is-open' : ''}`}>
        <div className="app-side-top">
          <Link to="/" aria-label="Akira"><AkiraLogo size={32} /></Link>
          <span className="app-plan">{currentPlan.name}</span>
        </div>

        <Link to={`/store/${user.storeSlug}`} target="_blank" className="app-store">
          <span className="app-store-av">{user.businessName.slice(0, 1)}</span>
          <span className="app-store-txt">
            <b>{user.businessName}</b>
            <small>akira.dz/{user.storeSlug}</small>
          </span>
          <ExternalLink size={16} />
        </Link>

        <nav className="app-side-nav">
          {nav.map((sec) => (
            <div key={sec.title}>
              <span className="app-side-title">{sec.title}</span>
              {sec.items.map((it) => {
                const Icon = it.icon;
                const n = it.count ? counts[it.count] : 0;
                return (
                  <NavLink key={it.path} to={it.path} end={it.end} onClick={onClose} className="app-link">
                    <Icon size={20} strokeWidth={1.8} />
                    <span>{it.label}</span>
                    {it.badge && <em>{it.badge}</em>}
                    {n > 0 && <i>{n}</i>}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="app-usage">
          <div><span>{L('Commandes ce mois', 'Orders this month', 'طلبيات هذا الشهر')}</span><b dir="ltr">{usage.ordersUsed} / {currentPlan.orderLimit}</b></div>
          <div className="app-usage-bar"><i style={{ width: `${pct}%` }} /></div>
          <Link to="/dashboard/billing">{L('Gérer mon abonnement', 'Manage plan', 'إدارة الاشتراك')} →</Link>
        </div>

        <Link to="/" className="app-back" onClick={onClose}>
          <span className="app-back-ic"><ArrowLeft size={17} strokeWidth={2} /></span>
          <span>{L('Retour au site', 'Back to website', 'العودة إلى الموقع')}</span>
          <AkiraMark size={18} />
        </Link>
      </aside>
    </>
  );
}
