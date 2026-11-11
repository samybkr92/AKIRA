import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Plus, Search, PackageCheck, SlidersHorizontal, RotateCcw, Boxes } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Tabs, Drawer, Empty, fmt, fmtDZD, dateShort, pick, downloadCSV } from '../../components/ui/kit';
import { margin } from './ProductsPage';

const REASONS = [
  ['count', 'Inventaire physique', 'Stock count', 'جرد فعلي'],
  ['damage', 'Casse ou perte', 'Damage or loss', 'تلف أو فقدان'],
  ['gift', 'Cadeau ou échantillon', 'Gift or sample', 'هدية أو عينة'],
  ['fix', 'Correction d\'erreur', 'Error correction', 'تصحيح خطأ'],
];
const MOVE = {
  'Order Reserve': ['Réservé pour une commande', 'Reserved for an order', 'محجوز لطلبية'],
  'PO Received': ['Bon de commande reçu', 'Purchase order received', 'استلام أمر شراء'],
  'Returned (Quarantine)': ['Retour en quarantaine', 'Return in quarantine', 'مرتجع في الحجر'],
};
const PO_STATUS = {
  'In Transit': ['info', 'En route', 'In transit', 'في الطريق'],
  Confirmed: ['warn', 'Confirmé', 'Confirmed', 'مؤكد'],
  Received: ['ok', 'Reçu', 'Received', 'مستلم'],
};

export default function InventoryPage() {
  const { products, orders, suppliers, purchaseOrders, stockHistory, adjustStock, createPurchaseOrder, receivePurchaseOrder, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const [tab, setTab] = useState('stock');
  const [query, setQuery] = useState('');
  const [adjust, setAdjust] = useState(null); // { id, count, reason }
  const [poOpen, setPoOpen] = useState(false);
  const [po, setPo] = useState({ supplierId: suppliers[0]?.id || '', productId: products[0]?.id || '', quantity: 100, unitCostDZD: products[0]?.costPrice || 3000 });

  const value = products.reduce((s, p) => s + p.availableStock * (p.costPrice || 0), 0);
  const units = products.reduce((s, p) => s + p.availableStock, 0);
  const reserved = products.reduce((s, p) => s + (p.reservedStock || 0), 0);
  const low = products.filter((p) => p.availableStock <= (p.minThreshold || 0));
  const quarantine = orders.filter((o) => o.status === 'Returned' && !o.returnClosed).length;
  const openPo = purchaseOrders.filter((x) => x.status !== 'Received');

  const q = query.trim().toLowerCase();
  const shown = products.filter((p) => !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
  const adjProd = adjust && products.find((p) => p.id === adjust.id);

  const exportCsv = () => downloadCSV('akira-stock.csv', [
    ['sku', 'produit', 'disponible', 'reserve', 'en_arrivage', 'seuil', 'cout_unitaire_dzd', 'valeur_dzd'],
    ...products.map((p) => [p.sku, p.name, p.availableStock, p.reservedStock || 0, p.incomingStock || 0, p.minThreshold || 0, p.costPrice || 0, p.availableStock * (p.costPrice || 0)]),
  ]);
  const saveAdjust = (e) => {
    e.preventDefault();
    const reason = REASONS.find((r) => r[0] === adjust.reason) || REASONS[0];
    adjustStock(adjust.id, Math.max(0, parseInt(adjust.count, 10) || 0), reason[li + 1]);
    setAdjust(null);
  };
  const savePo = (e) => {
    e.preventDefault();
    const sup = suppliers.find((s) => s.id === po.supplierId);
    const prod = products.find((p) => p.id === po.productId);
    const quantity = Math.max(1, parseInt(po.quantity, 10) || 1);
    const unit = Math.max(0, Number(po.unitCostDZD) || 0);
    createPurchaseOrder({
      supplierId: po.supplierId, productId: po.productId, quantity, unitCostDZD: unit,
      supplierName: sup?.name || '·', productName: prod?.name || '·', totalCostDZD: quantity * unit,
      expectedArrival: new Date(Date.now() + 7 * 86400000).toISOString(),
      trackingNumber: `DZCARGO-${Math.floor(100000 + Math.random() * 900000)}`,
    });
    setPoOpen(false);
    setTab('po');
  };

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Stock', 'Inventory', 'المخزون')}
        sub={L('Ce que vous avez, ce qui est réservé par les commandes COD et ce qui arrive.', 'What you have, what COD orders have reserved, and what is on its way.', 'ما لديك، ما حجزته طلبيات الدفع عند الاستلام، وما هو في الطريق.')}
        actions={(
          <>
            <button type="button" className="ui-btn" onClick={exportCsv}><Download size={15} />{L('Exporter', 'Export', 'تصدير')}</button>
            <button type="button" className="ui-btn ui-btn--primary" onClick={() => setPoOpen(true)}><Plus size={15} />{L('Bon de commande', 'Purchase order', 'أمر شراء')}</button>
          </>
        )}
      />

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Valeur du stock', 'Stock value', 'قيمة المخزون')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(value)}<small>DZD</small></span></span><span className="ui-kpi-note">{L('au coût d\'achat', 'at unit cost', 'بسعر التكلفة')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Unités disponibles', 'Units available', 'الوحدات المتوفرة')}</span><span className="ui-kpi-value">{fmt(units)}</span><span className="ui-kpi-note">{L('prêtes à partir', 'ready to ship', 'جاهزة للشحن')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Réservées', 'Reserved', 'محجوزة')}</span><span className="ui-kpi-value">{fmt(reserved)}</span><span className="ui-kpi-note">{L('par des commandes en cours', 'by orders in progress', 'بطلبيات جارية')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Sous le seuil', 'Below threshold', 'تحت الحد')}</span><span className={`ui-kpi-value${low.length ? ' pd-warn' : ''}`}>{low.length}</span><span className="ui-kpi-note">{L('à réapprovisionner', 'to restock', 'لإعادة التموين')}</span></div>
      </section>

      {quarantine > 0 && (
        <Link to="/dashboard/returns" className="iv-note"><RotateCcw size={16} /><span>{L(`${quarantine} colis retournés attendent un contrôle avant de revenir en stock.`, `${quarantine} returned parcels are waiting to be inspected before going back into stock.`, `${quarantine} طرود مرتجعة تنتظر الفحص قبل إعادتها إلى المخزون.`)}</span><b>{L('Ouvrir', 'Open', 'فتح')} →</b></Link>
      )}

      <Panel flush>
        <div className="cu-bar">
          <Tabs value={tab} onChange={setTab} items={[
            { id: 'stock', label: L('Stock', 'Stock', 'المخزون'), count: products.length },
            { id: 'po', label: L('Bons de commande', 'Purchase orders', 'أوامر الشراء'), count: openPo.length },
            { id: 'moves', label: L('Mouvements', 'Movements', 'الحركات'), count: stockHistory.length },
          ]} />
          {tab === 'stock' && <label className="ui-input cu-search"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={L('Nom ou référence', 'Name or SKU', 'الاسم أو المرجع')} aria-label={L('Rechercher', 'Search', 'بحث')} /></label>}
        </div>

        {tab === 'stock' && (shown.length === 0 ? <Empty icon={Boxes} title={L('Aucun produit.', 'No products.', 'لا توجد منتجات.')} /> : (
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead><tr>
                <th>{L('Produit', 'Product', 'المنتج')}</th>
                <th>{L('Disponible', 'Available', 'المتوفر')}</th>
                <th className="is-num">{L('Réservé', 'Reserved', 'محجوز')}</th>
                <th className="is-num">{L('En arrivage', 'Incoming', 'قيد الوصول')}</th>
                <th className="is-num">{L('Marge', 'Margin', 'الهامش')}</th>
                <th className="is-tight" />
              </tr></thead>
              <tbody>
                {shown.map((p) => {
                  const isLow = p.availableStock <= (p.minThreshold || 0);
                  const fill = Math.min(1, p.availableStock / Math.max(1, (p.minThreshold || 1) * 4));
                  return (
                    <tr key={p.id} onClick={() => setAdjust({ id: p.id, count: p.availableStock, reason: 'count' })}>
                      <td><span className="ui-cell"><b>{p.name}</b><small className="ui-mono">{p.sku}</small></span></td>
                      <td>
                        <span className={`iv-level${isLow ? ' is-low' : ''}`}>
                          <b>{fmt(p.availableStock)}</b>
                          <i><em style={{ width: `${fill * 100}%` }} /></i>
                          <small>{isLow ? L('sous le seuil', 'below threshold', 'تحت الحد') : `${L('seuil', 'threshold', 'الحد')} ${p.minThreshold || 0}`}</small>
                        </span>
                      </td>
                      <td className="is-num">{fmt(p.reservedStock || 0)}</td>
                      <td className="is-num">{p.incomingStock ? <span className="pd-good">+{fmt(p.incomingStock)}</span> : '·'}</td>
                      <td className="is-num"><span dir="ltr">{fmt(margin(p) * 100, 1)} %</span></td>
                      <td className="is-tight"><button type="button" className="ui-icon-btn" aria-label={L('Ajuster', 'Adjust', 'تعديل')} title={L('Ajuster', 'Adjust', 'تعديل')} onClick={(e) => { e.stopPropagation(); setAdjust({ id: p.id, count: p.availableStock, reason: 'count' }); }}><SlidersHorizontal size={15} /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}

        {tab === 'po' && (purchaseOrders.length === 0 ? <Empty icon={PackageCheck} title={L('Aucun bon de commande.', 'No purchase orders.', 'لا توجد أوامر شراء.')} /> : (
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead><tr>
                <th>{L('Bon', 'Order', 'الأمر')}</th>
                <th>{L('Produit', 'Product', 'المنتج')}</th>
                <th className="is-num">{L('Quantité', 'Quantity', 'الكمية')}</th>
                <th className="is-num">{L('Montant', 'Amount', 'المبلغ')}</th>
                <th>{L('Arrivée prévue', 'Expected', 'الوصول المتوقع')}</th>
                <th>{L('Statut', 'Status', 'الحالة')}</th>
                <th />
              </tr></thead>
              <tbody>
                {purchaseOrders.map((x) => {
                  const st = PO_STATUS[x.status] || PO_STATUS.Confirmed;
                  return (
                    <tr key={x.id} style={{ cursor: 'default' }}>
                      <td><span className="ui-cell"><b className="ui-mono">{x.id}</b><small>{x.supplierName}</small></span></td>
                      <td>{x.productName}</td>
                      <td className="is-num">{fmt(x.quantity)}</td>
                      <td className="is-num"><span dir="ltr">{fmtDZD(x.totalCostDZD || 0)}</span></td>
                      <td>{x.expectedArrival ? dateShort(x.expectedArrival, language) : '·'}</td>
                      <td><span className={`ui-status is-${st[0]}`}><i />{st[li + 1]}</span></td>
                      <td>{x.status !== 'Received' && <button type="button" className="ui-btn ui-btn--quiet" onClick={() => receivePurchaseOrder(x.id)}><PackageCheck size={15} />{L('Réceptionner', 'Receive', 'استلام')}</button>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}

        {tab === 'moves' && (
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead><tr>
                <th>{L('Date', 'Date', 'التاريخ')}</th>
                <th>{L('Produit', 'Product', 'المنتج')}</th>
                <th className="is-num">{L('Variation', 'Change', 'التغيير')}</th>
                <th>{L('Motif', 'Reason', 'السبب')}</th>
                <th>{L('Référence', 'Reference', 'المرجع')}</th>
                <th>{L('Par', 'By', 'بواسطة')}</th>
              </tr></thead>
              <tbody>
                {stockHistory.map((m) => {
                  const t = MOVE[m.type];
                  const label = t ? t[li] : m.type.replace(/^Manual Adjust: /, `${L('Ajustement', 'Adjustment', 'تعديل')} · `);
                  return (
                    <tr key={m.id} style={{ cursor: 'default' }}>
                      <td className="ui-mono">{m.date}</td>
                      <td className="ui-mono">{m.sku}</td>
                      <td className="is-num"><b dir="ltr" className={m.change > 0 ? 'pd-good' : m.change < 0 ? 'cu-bad' : ''}>{m.change > 0 ? '+' : ''}{m.change}</b></td>
                      <td>{label}</td>
                      <td className="ui-mono">{m.reference}</td>
                      <td>{m.user === 'System' ? L('Système', 'System', 'النظام') : m.user}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {/* adjust stock */}
      <Drawer
        open={!!adjProd}
        onClose={() => setAdjust(null)}
        title={adjProd ? adjProd.name : ''}
        sub={adjProd ? `${adjProd.sku} · ${L('stock actuel', 'current stock', 'المخزون الحالي')} ${adjProd.availableStock}` : ''}
        footer={<button type="submit" form="iv-adjust" className="ui-btn ui-btn--primary"><SlidersHorizontal size={15} />{L('Enregistrer', 'Save', 'حفظ')}</button>}
      >
        {adjProd && (
          <form id="iv-adjust" className="pd-form" onSubmit={saveAdjust}>
            <label className="ui-field">{L('Nouvelle quantité disponible', 'New available quantity', 'الكمية المتوفرة الجديدة')}<span className="ui-input"><input type="number" min="0" value={adjust.count} onChange={(e) => setAdjust({ ...adjust, count: e.target.value })} dir="ltr" autoFocus /></span></label>
            <p className="pd-preview">{L('Variation', 'Change', 'التغيير')} : <b dir="ltr">{(parseInt(adjust.count, 10) || 0) - adjProd.availableStock > 0 ? '+' : ''}{(parseInt(adjust.count, 10) || 0) - adjProd.availableStock}</b></p>
            <label className="ui-field">{L('Motif', 'Reason', 'السبب')}<select className="ui-select" value={adjust.reason} onChange={(e) => setAdjust({ ...adjust, reason: e.target.value })}>{REASONS.map((r) => <option key={r[0]} value={r[0]}>{r[li + 1]}</option>)}</select></label>
          </form>
        )}
      </Drawer>

      {/* purchase order */}
      <Drawer
        open={poOpen}
        onClose={() => setPoOpen(false)}
        title={L('Nouveau bon de commande', 'New purchase order', 'أمر شراء جديد')}
        sub={L('Les quantités passent "en arrivage" jusqu\'à la réception.', 'Quantities show as incoming until you receive them.', 'تظهر الكميات كـ"قيد الوصول" حتى الاستلام.')}
        footer={<button type="submit" form="iv-po" className="ui-btn ui-btn--primary"><Plus size={15} />{L('Envoyer au fournisseur', 'Send to supplier', 'إرسال للمورّد')}</button>}
      >
        <form id="iv-po" className="pd-form" onSubmit={savePo}>
          <label className="ui-field">{L('Fournisseur', 'Supplier', 'المورّد')}<select className="ui-select" value={po.supplierId} onChange={(e) => setPo({ ...po, supplierId: e.target.value })}>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
          <label className="ui-field">{L('Produit', 'Product', 'المنتج')}<select className="ui-select" value={po.productId} onChange={(e) => { const p = products.find((x) => x.id === e.target.value); setPo({ ...po, productId: e.target.value, unitCostDZD: p?.costPrice || po.unitCostDZD }); }}>{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <div className="pd-row">
            <label className="ui-field">{L('Quantité', 'Quantity', 'الكمية')}<span className="ui-input"><input type="number" min="1" value={po.quantity} onChange={(e) => setPo({ ...po, quantity: e.target.value })} dir="ltr" /></span></label>
            <label className="ui-field">{L('Coût unitaire (DZD)', 'Unit cost (DZD)', 'تكلفة الوحدة (دج)')}<span className="ui-input"><input type="number" min="0" value={po.unitCostDZD} onChange={(e) => setPo({ ...po, unitCostDZD: e.target.value })} dir="ltr" /></span></label>
          </div>
          <p className="pd-preview">{L('Total', 'Total', 'المجموع')} : <b dir="ltr">{fmtDZD((parseInt(po.quantity, 10) || 0) * (Number(po.unitCostDZD) || 0))}</b></p>
        </form>
      </Drawer>
    </div>
  );
}
