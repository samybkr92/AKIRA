import React, { useState } from 'react';
import { useSearchParams, useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Banknote, Home, Store } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { fmt, pick } from '../../components/ui/kit';

const PHONE = /^0[5-7]\d{8}$/;

export default function StorefrontCheckout() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { storeSlug } = useParams();
  const { products, user, placeStorefrontOrder, recordCheckoutEvent, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const slug = storeSlug || user.storeSlug || 'dzair-tech';
  const product = products.find((p) => p.id === params.get('product')) || products[0];

  const [qty, setQty] = useState(1);
  const [form, setForm] = useState({ name: '', phone: '', wilaya: '16', commune: '', address: '', type: 'Stop-Desk', consent: true });
  const [touched, setTouched] = useState(false);
  const w = ALGERIA_WILAYAS.find((x) => x.code === form.wilaya) || ALGERIA_WILAYAS[15];
  const phone = form.phone.replace(/\s+/g, '');
  const phoneOk = PHONE.test(phone);
  const ship = form.type === 'Stop-Desk' ? w.stopDeskCost : w.homeCost;
  const subtotal = product ? product.price * qty : 0;
  const total = subtotal + ship;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  if (!product) {
    return <div className="sto-empty"><p>{L('Aucun produit disponible.', 'No product available.', 'لا يوجد منتج متاح.')}</p><Link to={`/store/${slug}`} className="sto-btn">{L('Retour à la boutique', 'Back to the store', 'العودة إلى المتجر')}</Link></div>;
  }

  const items = [{ productId: product.id, name: product.name, qty, price: product.price }];
  const onPhoneBlur = () => {
    if (phoneOk && form.consent) recordCheckoutEvent('contact_provided', { name: form.name, phone, wilayaCode: form.wilaya, commune: form.commune, items, cartValue: subtotal });
  };
  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!phoneOk || !form.name.trim() || (form.type === 'Home' && form.address.trim().length < 6)) return;
    const order = placeStorefrontOrder({
      customerName: form.name.trim(), phone, wilayaCode: form.wilaya, commune: form.commune || w.name,
      address: form.type === 'Home' ? form.address.trim() : L(`Stop-desk ${w.name}`, `Stop-desk ${w.name}`, `مكتب ${w.name}`),
      deliveryType: form.type, items,
    });
    navigate(`/store/${slug}/order-success/${order.id}`);
  };

  return (
    <div className="sto-checkout">
      <Link to={`/store/${slug}`} className="sto-back"><ArrowLeft size={15} />{L('Continuer mes achats', 'Keep shopping', 'متابعة التسوق')}</Link>
      <div className="sto-co-grid">
        <form className="sto-panel sto-form" onSubmit={submit} noValidate>
          <h1>{L('Où livrer ?', 'Where should we deliver?', 'أين نوصل؟')}</h1>
          <p className="sto-sub">{L('Pas de paiement maintenant : vous réglez en espèces à la réception.', 'Nothing to pay now: you pay in cash when you receive it.', 'لا دفع الآن: تدفع نقداً عند الاستلام.')}</p>

          <label className="sto-field">{L('Nom et prénom', 'Full name', 'الاسم واللقب')}
            <input value={form.name} onChange={set('name')} autoComplete="name" required />
            {touched && !form.name.trim() && <em>{L('Indiquez votre nom.', 'Enter your name.', 'أدخل اسمك.')}</em>}
          </label>
          <label className="sto-field">{L('Téléphone', 'Phone', 'الهاتف')}
            <input value={form.phone} onChange={set('phone')} onBlur={onPhoneBlur} inputMode="tel" autoComplete="tel" placeholder="05 / 06 / 07 …" dir="ltr" required />
            {touched && !phoneOk ? <em>{L('Un numéro mobile algérien : 10 chiffres commençant par 05, 06 ou 07.', 'An Algerian mobile number: 10 digits starting with 05, 06 or 07.', 'رقم جوال جزائري: 10 أرقام تبدأ بـ 05 أو 06 أو 07.')}</em> : <small>{L('Le livreur vous appelle avant de passer.', 'The courier calls you before coming.', 'يتصل بك الموزع قبل الحضور.')}</small>}
          </label>
          <div className="sto-row">
            <label className="sto-field">{L('Wilaya', 'Wilaya', 'الولاية')}
              <select value={form.wilaya} onChange={set('wilaya')}>
                {ALGERIA_WILAYAS.map((x) => <option key={x.code} value={x.code}>{x.code} · {language === 'ar' ? x.ar : x.name}</option>)}
              </select>
            </label>
            <label className="sto-field">{L('Commune', 'Commune', 'البلدية')}<input value={form.commune} onChange={set('commune')} /></label>
          </div>

          <div className="sto-field">{L('Livraison', 'Delivery', 'التوصيل')}
            <div className="sto-types">
              {[['Stop-Desk', Store, L('Au bureau du livreur', 'At the courier office', 'في مكتب شركة التوصيل'), w.stopDeskCost], ['Home', Home, L('À domicile', 'To your door', 'إلى المنزل'), w.homeCost]].map(([id, Icon, label, price]) => (
                <button key={id} type="button" className={form.type === id ? 'is-on' : ''} onClick={() => setForm({ ...form, type: id })} aria-pressed={form.type === id}>
                  <Icon size={18} />
                  <span><b>{label}</b><small>{L(`environ ${Math.ceil(w.avgDays)} j`, `about ${Math.ceil(w.avgDays)} day${Math.ceil(w.avgDays) > 1 ? 's' : ''}`, `حوالي ${Math.ceil(w.avgDays)} ${Math.ceil(w.avgDays) > 2 ? 'أيام' : 'يوم'}`)}</small></span>
                  <strong dir="ltr">{fmt(price)} DA</strong>
                </button>
              ))}
            </div>
          </div>
          {form.type === 'Home' && (
            <label className="sto-field">{L('Adresse', 'Address', 'العنوان')}
              <input value={form.address} onChange={set('address')} autoComplete="street-address" />
              {touched && form.address.trim().length < 6 && <em>{L('Ajoutez la rue ou le quartier.', 'Add the street or neighbourhood.', 'أضف الشارع أو الحي.')}</em>}
            </label>
          )}
          <label className="sto-check"><input type="checkbox" checked={form.consent} onChange={set('consent')} /><span>{L('Recevoir la confirmation et le suivi sur WhatsApp', 'Get the confirmation and tracking on WhatsApp', 'استلام التأكيد والتتبع على واتساب')}</span></label>
          <button type="submit" className="sto-btn sto-btn--big">{L(`Commander · ${fmt(total)} DA à la livraison`, `Order · ${fmt(total)} DA on delivery`, `اطلب · ${fmt(total)} دج عند الاستلام`)}</button>
        </form>

        <aside className="sto-panel sto-summary">
          <h2>{L('Votre commande', 'Your order', 'طلبيتك')}</h2>
          <div className="sto-line">
            <span className="ui-cell"><b>{product.name}</b><small dir="ltr">{fmt(product.price)} DA</small></span>
            <span className="sto-qty">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="−"><Minus size={14} /></button>
              <b>{qty}</b>
              <button type="button" onClick={() => setQty(Math.min(product.availableStock || 9, qty + 1))} aria-label="+"><Plus size={14} /></button>
            </span>
          </div>
          <div className="sto-totals">
            <div><span>{L('Produits', 'Products', 'المنتجات')}</span><b dir="ltr">{fmt(subtotal)} DA</b></div>
            <div><span>{L('Livraison', 'Delivery', 'التوصيل')} · {language === 'ar' ? w.ar : w.name}</span><b dir="ltr">{fmt(ship)} DA</b></div>
            <div className="is-total"><span>{L('À payer à la livraison', 'To pay on delivery', 'المبلغ عند الاستلام')}</span><b dir="ltr">{fmt(total)} DA</b></div>
          </div>
          <p className="sto-note"><Banknote size={16} />{L('Vous pouvez ouvrir le colis et vérifier le produit avant de payer.', 'You can open the parcel and check the product before paying.', 'يمكنك فتح الطرد والتحقق من المنتج قبل الدفع.')}</p>
        </aside>
      </div>
    </div>
  );
}
