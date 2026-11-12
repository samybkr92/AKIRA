import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../../components/common/AkiraLogo';
import { pick } from '../../components/ui/kit';
import { useStorefront } from './useStorefront';
import '../../styles/store.css';

/** The merchant's public store: their brand first, Akira only as "powered by". */
export default function StoreLayout() {
  const { language, setLanguage, isLive, user } = useAkira();
  const shop = useStorefront();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const { slug } = shop;
  const name = shop.name || (shop.status === 'loading' ? '' : L('Boutique', 'Store', 'متجر'));
  const owner = shop.status === 'demo' || (isLive && user.storeSlug === slug);

  return (
    <div className="sto">
      <header className="sto-head">
        <Link to={`/store/${slug}`} className="sto-brand">
          <span className="sto-logo">{(name || 'S').slice(0, 1).toUpperCase()}</span>
          <span className="sto-brand-txt"><b>{name}</b><small>{L('Paiement à la livraison · 69 wilayas', 'Pay on delivery · 69 wilayas', 'الدفع عند الاستلام · 69 ولاية')}</small></span>
        </Link>
        <div className="sto-head-r">
          <div className="sto-lang" role="group" aria-label={L('Langue', 'Language', 'اللغة')}>
            {[['fr', 'FR'], ['ar', 'ع'], ['en', 'EN']].map(([id, lb]) => (
              <button key={id} type="button" className={language === id ? 'is-on' : ''} onClick={() => setLanguage(id)}>{lb}</button>
            ))}
          </div>
          {owner && <Link to="/dashboard" className="sto-owner" aria-label={L('Espace vendeur', 'Seller space', 'فضاء البائع')}><ArrowLeft size={14} /><span>{L('Espace vendeur', 'Seller space', 'فضاء البائع')}</span></Link>}
        </div>
      </header>

      <main className="sto-main">
        {shop.status === 'loading' && <div className="sto-empty" aria-busy="true"><p>{L('Chargement de la boutique…', 'Loading the store…', 'جارٍ تحميل المتجر…')}</p></div>}
        {shop.status === 'missing' && <div className="sto-empty"><p>{L('Cette boutique n\'existe pas ou a changé d\'adresse.', 'This store does not exist or has moved.', 'هذا المتجر غير موجود أو تغيّر عنوانه.')}</p></div>}
        {shop.status === 'error' && <div className="sto-empty"><p>{L('La boutique ne répond pas. Réessayez dans un instant.', 'The store is not answering. Try again in a moment.', 'المتجر لا يستجيب. أعد المحاولة بعد قليل.')}</p><button type="button" className="sto-btn" onClick={() => window.location.reload()}>{L('Réessayer', 'Try again', 'أعد المحاولة')}</button></div>}
        {(shop.status === 'ready' || shop.status === 'demo') && <Outlet context={shop} />}
      </main>

      <footer className="sto-foot">
        <span>© {new Date().getFullYear()} {name}</span>
        <span>{L('Livraison par Yalidine et ZR Express dans les 69 wilayas', 'Delivered by Yalidine and ZR Express to all 69 wilayas', 'التوصيل عبر Yalidine وZR Express إلى 69 ولاية')}</span>
        <Link to="/" className="sto-powered">{L('Propulsé par', 'Powered by', 'مدعوم من')} <AkiraLogo size={15} /></Link>
      </footer>
    </div>
  );
}
