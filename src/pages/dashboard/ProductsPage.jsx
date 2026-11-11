import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Trash2, Package, Boxes } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Drawer, Empty, fmt, fmtDZD, pick } from '../../components/ui/kit';

const CATEGORIES = [
  ['Electronics', 'Électronique', 'Electronics', 'إلكترونيات'],
  ['Fashion', 'Mode', 'Fashion', 'أزياء'],
  ['Cosmetics', 'Cosmétique', 'Cosmetics', 'تجميل'],
  ['Home', 'Maison', 'Home', 'منزل'],
  ['Automotive', 'Auto', 'Automotive', 'سيارات'],
  ['Other', 'Autre', 'Other', 'أخرى'],
];
const BLANK = { name: '', sku: '', category: 'Electronics', price: 4500, costPrice: 2400, availableStock: 50, minThreshold: 10, description: '' };

export const margin = (p) => (p.price ? (p.price - (p.costPrice || 0)) / p.price : 0);
export const catLabel = (cat, li) => { const c = CATEGORIES.find((x) => x[0] === cat); return c ? c[li + 1] : cat; };

export default function ProductsPage() {
  const { products, addProduct, deleteProduct, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(BLANK);
  const [confirmDel, setConfirmDel] = useState(false);

  const q = query.trim().toLowerCase();
  const shown = products.filter((p) => !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
  const open = products.find((p) => p.id === openId);
  const sold = products.reduce((s, p) => s + (p.soldQuantity || 0), 0);
  const returned = products.reduce((s, p) => s + (p.returnedQuantity || 0), 0);
  const avgMargin = products.length ? products.reduce((s, p) => s + margin(p), 0) / products.length : 0;
  const low = products.filter((p) => p.availableStock <= (p.minThreshold || 0));

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const save = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addProduct({ ...form, sku: (form.sku || '').toUpperCase() || undefined });
    setForm(BLANK); setAdding(false);
  };
  const formMargin = Number(form.price) ? (Number(form.price) - Number(form.costPrice)) / Number(form.price) : 0;

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Produits', 'Products', 'المنتجات')}
        sub={L('Votre catalogue : prix, marges et ce qui se vend.', 'Your catalogue: prices, margins and what sells.', 'كتالوجك: الأسعار، الهوامش وما يُباع.')}
        actions={<button type="button" className="ui-btn ui-btn--primary" onClick={() => setAdding(true)}><Plus size={15} />{L('Ajouter un produit', 'Add a product', 'إضافة منتج')}</button>}
      />

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Produits', 'Products', 'المنتجات')}</span><span className="ui-kpi-value">{products.length}</span><span className="ui-kpi-note">{L('références actives', 'active references', 'مرجع نشط')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Marge moyenne', 'Average margin', 'متوسط الهامش')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(avgMargin * 100, 1)} %</span></span><span className="ui-kpi-note">{L('prix de vente moins coût', 'price minus cost', 'سعر البيع ناقص التكلفة')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Unités vendues', 'Units sold', 'الوحدات المباعة')}</span><span className="ui-kpi-value">{fmt(sold)}</span><span className="ui-kpi-note"><span dir="ltr">{fmt(sold ? (returned / sold) * 100 : 0, 1)} %</span> {L('reviennent', 'come back', 'تعود')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Stock bas', 'Low stock', 'مخزون منخفض')}</span><span className={`ui-kpi-value${low.length ? ' pd-warn' : ''}`}>{low.length}</span><span className="ui-kpi-note">{L('sous le seuil d\'alerte', 'under the alert threshold', 'تحت حد التنبيه')}</span></div>
      </section>

      <Panel flush>
        <div className="cu-bar pd-bar">
          <span className="pd-count">{L(`${shown.length} produits`, `${shown.length} products`, `${shown.length} منتج`)}</span>
          <label className="ui-input cu-search"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={L('Nom ou référence', 'Name or SKU', 'الاسم أو المرجع')} aria-label={L('Rechercher un produit', 'Search products', 'ابحث عن منتج')} /></label>
        </div>
        {shown.length === 0 ? (
          <Empty icon={Package} title={L('Aucun produit.', 'No products.', 'لا توجد منتجات.')} text={L('Ajoutez votre premier produit pour commencer à vendre.', 'Add your first product to start selling.', 'أضف منتجك الأول لتبدأ البيع.')} />
        ) : (
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>{L('Produit', 'Product', 'المنتج')}</th>
                  <th className="is-num">{L('Prix', 'Price', 'السعر')}</th>
                  <th className="is-num">{L('Coût', 'Cost', 'التكلفة')}</th>
                  <th className="is-num">{L('Marge', 'Margin', 'الهامش')}</th>
                  <th className="is-num">{L('Stock', 'Stock', 'المخزون')}</th>
                  <th className="is-num">{L('Vendus', 'Sold', 'المباع')}</th>
                  <th className="is-num">{L('Retours', 'Returns', 'المرتجعات')}</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((p) => {
                  const isLow = p.availableStock <= (p.minThreshold || 0);
                  const rr = p.soldQuantity ? (p.returnedQuantity || 0) / p.soldQuantity : 0;
                  return (
                    <tr key={p.id} onClick={() => { setOpenId(p.id); setConfirmDel(false); }} className={openId === p.id ? 'is-selected' : ''}>
                      <td><span className="ui-cell"><b>{p.name}</b><small><span className="ui-mono">{p.sku}</span> · {catLabel(p.category, li)}</small></span></td>
                      <td className="is-num"><span dir="ltr">{fmtDZD(p.price)}</span></td>
                      <td className="is-num"><span dir="ltr">{fmtDZD(p.costPrice || 0)}</span></td>
                      <td className="is-num"><b className="pd-good" dir="ltr">{fmt(margin(p) * 100, 1)} %</b></td>
                      <td className="is-num"><span className={isLow ? 'pd-low' : ''}>{fmt(p.availableStock)}</span>{isLow && <small className="pd-tag">{L('bas', 'low', 'منخفض')}</small>}</td>
                      <td className="is-num">{fmt(p.soldQuantity || 0)}</td>
                      <td className="is-num"><span dir="ltr" className={rr > 0.08 ? 'cu-bad' : ''}>{fmt(rr * 100, 1)} %</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {/* product details */}
      <Drawer
        open={!!open}
        onClose={() => setOpenId(null)}
        title={open ? open.name : ''}
        sub={open ? `${open.sku} · ${catLabel(open.category, li)}` : ''}
        footer={open && (
          <>
            <Link to="/dashboard/inventory" className="ui-btn ui-btn--primary"><Boxes size={15} />{L('Gérer le stock', 'Manage stock', 'إدارة المخزون')}</Link>
            {confirmDel
              ? <button type="button" className="ui-btn ui-btn--danger" onClick={() => { deleteProduct(open.id); setOpenId(null); }}><Trash2 size={15} />{L('Confirmer la suppression', 'Confirm delete', 'تأكيد الحذف')}</button>
              : <button type="button" className="ui-btn ui-btn--quiet ui-btn--danger" onClick={() => setConfirmDel(true)}><Trash2 size={15} />{L('Supprimer', 'Delete', 'حذف')}</button>}
          </>
        )}
      >
        {open && (
          <>
            <section className="cu-stats">
              <div><span>{L('Prix', 'Price', 'السعر')}</span><b dir="ltr">{fmtDZD(open.price)}</b></div>
              <div><span>{L('Marge', 'Margin', 'الهامش')}</span><b className="pd-good" dir="ltr">{fmt(margin(open) * 100, 1)} %</b></div>
              <div><span>{L('Vendus', 'Sold', 'المباع')}</span><b>{fmt(open.soldQuantity || 0)}</b></div>
              <div><span>{L('Retours', 'Returns', 'المرتجعات')}</span><b>{fmt(open.returnedQuantity || 0)}</b></div>
            </section>
            {open.description && <p className="pd-desc">{open.description}</p>}
            <section>
              <h3 className="ui-sec-title">{L('Stock', 'Stock', 'المخزون')}</h3>
              <dl className="ui-dl">
                <dt>{L('Disponible', 'Available', 'المتوفر')}</dt><dd>{fmt(open.availableStock)}</dd>
                <dt>{L('Réservé (COD)', 'Reserved (COD)', 'محجوز')}</dt><dd>{fmt(open.reservedStock || 0)}</dd>
                <dt>{L('En arrivage', 'Incoming', 'قيد الوصول')}</dt><dd>{fmt(open.incomingStock || 0)}</dd>
                <dt>{L('Seuil d\'alerte', 'Alert threshold', 'حد التنبيه')}</dt><dd>{fmt(open.minThreshold || 0)}</dd>
                <dt>{L('Endommagés', 'Damaged', 'تالف')}</dt><dd>{fmt(open.damagedQuantity || 0)}</dd>
              </dl>
            </section>
            <section>
              <h3 className="ui-sec-title">{L('Prix', 'Pricing', 'التسعير')}</h3>
              <div className="ui-lines">
                <div><span>{L('Prix de vente', 'Selling price', 'سعر البيع')}</span><b dir="ltr">{fmtDZD(open.price)}</b></div>
                <div><span>{L('Coût d\'achat', 'Unit cost', 'تكلفة الشراء')}</span><b dir="ltr">{fmtDZD(open.costPrice || 0)}</b></div>
                <div className="is-total"><span>{L('Marge par unité', 'Margin per unit', 'الهامش للوحدة')}</span><b dir="ltr">{fmtDZD(open.price - (open.costPrice || 0))}</b></div>
              </div>
            </section>
            {open.supplierName && (
              <section>
                <h3 className="ui-sec-title">{L('Fournisseur', 'Supplier', 'المورّد')}</h3>
                <dl className="ui-dl">
                  <dt>{L('Nom', 'Name', 'الاسم')}</dt><dd>{open.supplierName}</dd>
                  {open.leadTimeDays && (<><dt>{L('Délai', 'Lead time', 'مدة التوريد')}</dt><dd>{open.leadTimeDays} {L('jours', 'days', 'يوماً')}</dd></>)}
                </dl>
              </section>
            )}
          </>
        )}
      </Drawer>

      {/* new product */}
      <Drawer
        open={adding}
        onClose={() => setAdding(false)}
        title={L('Nouveau produit', 'New product', 'منتج جديد')}
        sub={L('Il apparaît tout de suite dans votre boutique.', 'It shows up in your storefront right away.', 'يظهر في متجرك فوراً.')}
        footer={<button type="submit" form="pd-form" className="ui-btn ui-btn--primary"><Plus size={15} />{L('Ajouter', 'Add', 'إضافة')}</button>}
      >
        <form id="pd-form" className="pd-form" onSubmit={save}>
          <label className="ui-field">{L('Nom', 'Name', 'الاسم')}<span className="ui-input"><input value={form.name} onChange={set('name')} required /></span></label>
          <div className="pd-row">
            <label className="ui-field">{L('Référence (SKU)', 'SKU', 'المرجع')}<span className="ui-input"><input value={form.sku} onChange={set('sku')} placeholder="DZ-..." dir="ltr" /></span></label>
            <label className="ui-field">{L('Catégorie', 'Category', 'الفئة')}<select className="ui-select" value={form.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c[0]} value={c[0]}>{c[li + 1]}</option>)}</select></label>
          </div>
          <div className="pd-row">
            <label className="ui-field">{L('Prix de vente (DZD)', 'Selling price (DZD)', 'سعر البيع (دج)')}<span className="ui-input"><input type="number" min="0" value={form.price} onChange={set('price')} dir="ltr" /></span></label>
            <label className="ui-field">{L('Coût d\'achat (DZD)', 'Unit cost (DZD)', 'تكلفة الشراء (دج)')}<span className="ui-input"><input type="number" min="0" value={form.costPrice} onChange={set('costPrice')} dir="ltr" /></span></label>
          </div>
          <p className="pd-preview">{L('Marge', 'Margin', 'الهامش')} : <b dir="ltr">{fmtDZD(Number(form.price) - Number(form.costPrice))} · {fmt(formMargin * 100, 1)} %</b></p>
          <div className="pd-row">
            <label className="ui-field">{L('Stock de départ', 'Opening stock', 'المخزون الأولي')}<span className="ui-input"><input type="number" min="0" value={form.availableStock} onChange={set('availableStock')} dir="ltr" /></span></label>
            <label className="ui-field">{L('Seuil d\'alerte', 'Alert threshold', 'حد التنبيه')}<span className="ui-input"><input type="number" min="0" value={form.minThreshold} onChange={set('minThreshold')} dir="ltr" /></span></label>
          </div>
          <label className="ui-field">{L('Description', 'Description', 'الوصف')}<textarea className="pd-text" rows={4} value={form.description} onChange={set('description')} /></label>
        </form>
      </Drawer>
    </div>
  );
}
