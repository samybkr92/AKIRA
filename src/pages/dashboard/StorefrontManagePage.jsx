import React, { useState } from 'react';
import { ExternalLink, Save, Check, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Toggle, fmt, pick } from '../../components/ui/kit';

const ACCENTS = ['#d2ff3a', '#5fe3ff', '#ffb86b', '#ff6b9a', '#b28dff', '#f1f5f2'];

export default function StorefrontManagePage() {
  const { user, setUser, products, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [name, setName] = useState(user.businessName);
  const [slogan, setSlogan] = useState(L('Produits high-tech livrés dans les 69 wilayas', 'High-tech products delivered to all 69 wilayas', 'منتجات تقنية تُوصل إلى 69 ولاية'));
  const [accent, setAccent] = useState('#d2ff3a');
  const [opts, setOpts] = useState({ home: true, desk: true, confirm: true, upsell: false });
  const [saved, setSaved] = useState(false);
  const slug = name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || user.storeSlug;

  const save = (e) => {
    e.preventDefault();
    setUser((prev) => ({ ...prev, businessName: name, storeSlug: slug }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Ma boutique', 'My storefront', 'متجري')}
        sub={L('La page où vos clients commandent en paiement à la livraison.', 'The page where your customers order cash on delivery.', 'الصفحة التي يطلب منها زبائنك بالدفع عند الاستلام.')}
        actions={<a className="ui-btn" href={`/store/${user.storeSlug}`} target="_blank" rel="noreferrer"><ExternalLink size={15} />{L('Voir la boutique', 'View storefront', 'عرض المتجر')}</a>}
      />

      <div className="ui-grid-2b">
        <Panel title={L('Identité', 'Identity', 'الهوية')}>
          <form className="st-form" onSubmit={save}>
            <label className="ui-field">{L('Nom affiché', 'Display name', 'الاسم المعروض')}<span className="ui-input"><input value={name} onChange={(e) => setName(e.target.value)} required /></span></label>
            <p className="pd-preview" dir="ltr" style={{ textAlign: 'start' }}>akira.dz/<b>{slug}</b></p>
            <label className="ui-field">{L('Phrase d\'accroche', 'Tagline', 'العبارة التعريفية')}<span className="ui-input"><input value={slogan} onChange={(e) => setSlogan(e.target.value)} /></span></label>
            <div className="ui-field">{L('Couleur principale', 'Main colour', 'اللون الرئيسي')}
              <div className="sm-swatches">{ACCENTS.map((c) => <button type="button" key={c} className={accent === c ? 'is-on' : ''} style={{ background: c }} onClick={() => setAccent(c)} aria-label={c} />)}</div>
            </div>
            <div className="sm-opts">
              <Toggle checked={opts.home} onChange={(v) => setOpts({ ...opts, home: v })} label={L('Livraison à domicile', 'Home delivery', 'التوصيل للمنزل')} />
              <Toggle checked={opts.desk} onChange={(v) => setOpts({ ...opts, desk: v })} label={L('Retrait en stop-desk', 'Stop-desk pickup', 'الاستلام من المكتب')} hint={L('Moins cher, et 2 fois moins de retours.', 'Cheaper, and half the returns.', 'أرخص، والمرتجعات أقل بالنصف.')} />
              <Toggle checked={opts.confirm} onChange={(v) => setOpts({ ...opts, confirm: v })} label={L('Confirmation WhatsApp', 'WhatsApp confirmation', 'تأكيد واتساب')} hint={L('Le client confirme avant l\'expédition.', 'The customer confirms before shipping.', 'يؤكد الزبون قبل الشحن.')} />
              <Toggle checked={opts.upsell} onChange={(v) => setOpts({ ...opts, upsell: v })} label={L('Produit complémentaire', 'Add-on product', 'منتج مكمّل')} hint={L('Proposé juste avant la validation.', 'Offered right before confirming.', 'يُقترح قبل التأكيد مباشرة.')} />
            </div>
            <div><button type="submit" className="ui-btn ui-btn--primary">{saved ? <><Check size={15} />{L('Enregistré', 'Saved', 'تم الحفظ')}</> : <><Save size={15} />{L('Enregistrer', 'Save', 'حفظ')}</>}</button></div>
          </form>
        </Panel>

        <Panel title={L('Aperçu', 'Preview', 'معاينة')}>
          <div className="sm-preview" style={{ '--acc': accent }}>
            <div className="sm-head">
              <span className="sm-logo">{name.slice(0, 1).toUpperCase()}</span>
              <span className="ui-cell"><b>{name}</b><small>{slogan}</small></span>
            </div>
            <div className="sm-products">
              {products.slice(0, 2).map((p) => (
                <div key={p.id}>
                  <b>{p.name}</b>
                  <span dir="ltr">{fmt(p.price)} DZD</span>
                  <i><ShoppingBag size={13} />{L('Commander', 'Order', 'اطلب')}</i>
                </div>
              ))}
            </div>
            <div className="sm-trust"><ShieldCheck size={14} />{[opts.home && L('Domicile', 'Home', 'المنزل'), opts.desk && 'Stop-desk', L('Paiement à la livraison', 'Pay on delivery', 'الدفع عند الاستلام')].filter(Boolean).join(' · ')}</div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
