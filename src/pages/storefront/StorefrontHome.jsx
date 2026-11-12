import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Banknote, PackageOpen, RefreshCw, Headphones, Watch, Shirt, Sparkles, Car, Package } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { fmt, pick } from '../../components/ui/kit';
import { catLabel } from '../dashboard/ProductsPage';

const ICON = { Electronics: Headphones, Fashion: Shirt, Cosmetics: Sparkles, Automotive: Car };
const iconOf = (p) => (/watch|montre/i.test(p.name) ? Watch : ICON[p.category] || Package);

export default function StorefrontHome() {
  const { language } = useAkira();
  const { products, name, slug } = useOutletContext();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const inStock = products.filter((p) => p.availableStock > 0);

  return (
    <>
      <section className="sto-hero">
        <h1>{name}</h1>
        <p>{L('Commandez sans carte bancaire. Vous payez en espèces quand le colis arrive.', 'Order without a bank card. You pay in cash when the parcel arrives.', 'اطلب دون بطاقة بنكية. تدفع نقداً عند وصول الطرد.')}</p>
        <ul className="sto-trust">
          <li><Banknote size={18} /><span>{L('Paiement à la livraison', 'Pay on delivery', 'الدفع عند الاستلام')}</span></li>
          <li><PackageOpen size={18} /><span>{L('Ouvrez avant de payer', 'Open before you pay', 'افتح قبل أن تدفع')}</span></li>
          <li><RefreshCw size={18} /><span>{L('Échange sous 7 jours', 'Exchange within 7 days', 'استبدال خلال 7 أيام')}</span></li>
        </ul>
      </section>

      {inStock.length === 0 && <div className="sto-empty"><p>{L('Aucun produit en vente pour le moment. Revenez bientôt.', 'Nothing on sale right now. Come back soon.', 'لا توجد منتجات للبيع حالياً. عد قريباً.')}</p></div>}
      <section className="sto-grid" aria-label={L('Produits', 'Products', 'المنتجات')}>
        {inStock.map((p) => {
          const Icon = iconOf(p);
          const low = p.availableStock <= (p.minThreshold || 0);
          return (
            <article key={p.id} className="sto-card">
              <Link to={`/store/${slug}/checkout?product=${p.id}`} className="sto-visual" aria-hidden="true" tabIndex={-1}><Icon size={54} strokeWidth={1.4} /></Link>
              <div className="sto-card-body">
                <span className="sto-cat">{catLabel(p.category, li)}</span>
                <h2>{p.name}</h2>
                <p>{p.description}</p>
                <div className="sto-card-foot">
                  <span className="sto-price" dir="ltr">{fmt(p.price)} <small>DA</small></span>
                  {low && <span className="sto-low">{L(`Plus que ${p.availableStock}`, `Only ${p.availableStock} left`, `بقي ${p.availableStock} فقط`)}</span>}
                </div>
                <Link to={`/store/${slug}/checkout?product=${p.id}`} className="sto-btn">{L('Commander', 'Order now', 'اطلب الآن')}</Link>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
