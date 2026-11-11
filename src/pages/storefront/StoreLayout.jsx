import React from 'react';
import { Outlet, Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../../components/common/AkiraLogo';
import { pick } from '../../components/ui/kit';
import '../../styles/store.css';

/** The merchant's public store: their brand first, Akira only as "powered by". */
export default function StoreLayout() {
  const { user, language, setLanguage } = useAkira();
  const { storeSlug } = useParams();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const slug = storeSlug || user.storeSlug || 'dzair-tech';

  return (
    <div className="sto">
      <header className="sto-head">
        <Link to={`/store/${slug}`} className="sto-brand">
          <span className="sto-logo">{(user.businessName || 'S').slice(0, 1).toUpperCase()}</span>
          <span className="sto-brand-txt"><b>{user.businessName}</b><small>{L('Paiement à la livraison · 69 wilayas', 'Pay on delivery · 69 wilayas', 'الدفع عند الاستلام · 69 ولاية')}</small></span>
        </Link>
        <div className="sto-head-r">
          <div className="sto-lang" role="group" aria-label={L('Langue', 'Language', 'اللغة')}>
            {[['fr', 'FR'], ['ar', 'ع'], ['en', 'EN']].map(([id, lb]) => (
              <button key={id} type="button" className={language === id ? 'is-on' : ''} onClick={() => setLanguage(id)}>{lb}</button>
            ))}
          </div>
          <Link to="/dashboard" className="sto-owner" aria-label={L('Espace vendeur', 'Seller space', 'فضاء البائع')}><ArrowLeft size={14} /><span>{L('Espace vendeur', 'Seller space', 'فضاء البائع')}</span></Link>
        </div>
      </header>

      <main className="sto-main"><Outlet /></main>

      <footer className="sto-foot">
        <span>© {new Date().getFullYear()} {user.businessName}</span>
        <span>{L('Livraison par Yalidine et ZR Express dans les 69 wilayas', 'Delivered by Yalidine and ZR Express to all 69 wilayas', 'التوصيل عبر Yalidine وZR Express إلى 69 ولاية')}</span>
        <Link to="/" className="sto-powered">{L('Propulsé par', 'Powered by', 'مدعوم من')} <AkiraLogo size={15} /></Link>
      </footer>
    </div>
  );
}
