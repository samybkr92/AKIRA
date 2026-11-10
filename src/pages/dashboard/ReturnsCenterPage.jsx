import React, { useMemo, useState } from 'react';
import { RotateCcw, PackageCheck, PackageX, Send, ShieldAlert, Check } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';

const REASONS = {
  unreachable: ['Injoignable', 'Unreachable', 'لا يرد'],
  refused: ['Refus à la livraison', 'Refused at delivery', 'رفض عند التسليم'],
  wrong_address: ['Adresse erronée', 'Wrong address', 'عنوان خاطئ'],
  changed_mind: ["Changement d'avis", 'Changed mind', 'غيّر رأيه'],
  other: ['Autre', 'Other', 'آخر'],
};

export default function ReturnsCenterPage() {
  const { orders, updateOrder, processReturnInspection, addBlacklistPhone, addNotification, blacklist, language } = useAkira();
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const L = (...a) => a[li];
  const [filter, setFilter] = useState('open');

  const returns = useMemo(() => orders.filter((o) => o.status === 'Returned' || o.wasReturned), [orders]);
  const open = returns.filter((o) => o.status === 'Returned' && !o.returnClosed);
  const shown = filter === 'open' ? open : returns;

  const reasonOf = (o) => (REASONS[o.returnReason] ? o.returnReason : 'unreachable');
  const fee = (o) => o.returnFee ?? Math.round(o.shippingCost * 0.8);
  const cost = (o) => o.shippingCost + fee(o);
  const totalCost = returns.reduce((s, o) => s + cost(o), 0);
  const delivered = orders.filter((o) => o.status === 'Delivered').length;
  const rate = returns.length + delivered ? Math.round((returns.length / (returns.length + delivered)) * 100) : 0;

  const byReason = Object.keys(REASONS)
    .map((k) => ({ k, n: returns.filter((o) => reasonOf(o) === k).length }))
    .filter((r) => r.n > 0)
    .sort((a, b) => b.n - a.n);
  const max = Math.max(1, ...byReason.map((r) => r.n));

  const inspect = (o, decision) => {
    o.items.forEach((it) => processReturnInspection(o.id, it.productId, it.qty, decision));
    updateOrder(o.id, { returnClosed: true, restockStatus: decision === 'restock' ? 'Restocked to Sellable' : 'Marked Damaged / Disposed' });
  };
  const reship = (o) => {
    updateOrder(o.id, { status: 'Shipped', wasReturned: true, deliveryType: 'Stop-Desk', secondAttempt: true, trackingId: `${o.trackingId}-R2` });
    addNotification(L('Seconde tentative lancée', 'Second attempt started', 'محاولة ثانية'), L(`${o.id} repart en stop-desk vers ${o.wilayaName}.`, `${o.id} re-shipped to stop-desk in ${o.wilayaName}.`, `${o.id} أعيد شحنها إلى مكتب ${o.wilayaName}.`), 'info');
  };
  const isBlack = (o) => blacklist.some((b) => b.phone === o.phone);

  return (
    <div className="pg">
      <header className="pg-head">
        <div>
          <span className="ak-kicker">{L('Après le retour', 'After the return', 'بعد المرتجع')}</span>
          <h1>{L('Centre de retours', 'Returns center', 'مركز المرتجعات')}</h1>
          <p>{L('Chaque colis revenu est tracé : motif, coût réel, inspection, remise en stock ou seconde tentative.', 'Every returned parcel is tracked: reason, real cost, inspection, restock or second attempt.', 'كل طرد راجع موثق: السبب، التكلفة، الفحص، الإرجاع للمخزون أو محاولة ثانية.')}</p>
        </div>
        <div className="pg-tabs">
          <button type="button" className={filter === 'open' ? 'is-on' : ''} onClick={() => setFilter('open')}>{L('À traiter', 'To process', 'للمعالجة')} · {open.length}</button>
          <button type="button" className={filter === 'all' ? 'is-on' : ''} onClick={() => setFilter('all')}>{L('Tous', 'All', 'الكل')} · {returns.length}</button>
        </div>
      </header>

      <section className="pg-kpis">
        <div className="pg-kpi is-hot"><span>{L('Colis à traiter', 'Parcels to process', 'طرود للمعالجة')}</span><b>{open.length}</b></div>
        <div className="pg-kpi"><span>{L('Taux de retour', 'Return rate', 'نسبة المرتجعات')}</span><b>{rate}<i>%</i></b></div>
        <div className="pg-kpi"><span>{L('Coût des retours', 'Cost of returns', 'تكلفة المرتجعات')}</span><b dir="ltr">{totalCost.toLocaleString('fr-FR')}<i> DZD</i></b></div>
        <div className="pg-kpi"><span>{L('Valeur immobilisée', 'Stock value held', 'قيمة المخزون المحجوز')}</span><b dir="ltr">{open.reduce((s, o) => s + o.subtotal, 0).toLocaleString('fr-FR')}<i> DZD</i></b></div>
      </section>

      <section className="pg-split pg-split--wide">
        <div className="pg-stack">
          {shown.length === 0 && (
            <div className="pg-card pg-empty">
              <Check size={30} />
              <h2>{L('Aucun retour à traiter.', 'No returns to process.', 'لا مرتجعات للمعالجة.')}</h2>
            </div>
          )}
          {shown.map((o) => {
            const closed = o.returnClosed || o.status !== 'Returned';
            return (
              <article className={`pg-card pg-return${closed ? ' is-closed' : ''}`} key={o.id}>
                <div className="pg-return-top">
                  <div>
                    <small>{o.id} · {o.courier} · {o.trackingId}</small>
                    <h3>{o.customerName} <span>— {o.commune}, {o.wilayaName}</span></h3>
                    <p>{o.items.map((i) => `${i.qty} × ${i.name}`).join(', ')}</p>
                  </div>
                  <div className="pg-return-cost">
                    <span>{L('Coût du retour', 'Return cost', 'تكلفة المرتجع')}</span>
                    <b dir="ltr">−{cost(o).toLocaleString('fr-FR')} DZD</b>
                  </div>
                </div>

                <div className="pg-return-mid">
                  <label>
                    <span>{L('Motif', 'Reason', 'السبب')}</span>
                    <select value={reasonOf(o)} disabled={closed} onChange={(e) => updateOrder(o.id, { returnReason: e.target.value })}>
                      {Object.entries(REASONS).map(([k, v]) => <option key={k} value={k}>{v[li]}</option>)}
                    </select>
                  </label>
                  <span className="pg-chip">{o.status !== 'Returned' ? L('Seconde tentative en cours', 'Second attempt in transit', 'محاولة ثانية جارية') : o.returnClosed ? o.restockStatus : L('En quarantaine', 'In quarantine', 'في الحجر')}</span>
                </div>

                {!closed && (
                  <div className="pg-actions">
                    <button type="button" className="ak-btn ak-btn--sm" onClick={() => inspect(o, 'restock')}><PackageCheck size={15} />{L('Remettre en stock', 'Restock', 'إرجاع للمخزون')}</button>
                    <button type="button" className="ak-btn ak-btn--ghost ak-btn--sm" onClick={() => reship(o)}><Send size={14} />{L('Seconde tentative', 'Second attempt', 'محاولة ثانية')}</button>
                    <button type="button" className="ak-btn ak-btn--ghost ak-btn--sm" onClick={() => inspect(o, 'damaged')}><PackageX size={15} />{L('Endommagé', 'Damaged', 'تالف')}</button>
                    <button type="button" className="pg-link is-bad" disabled={isBlack(o)} onClick={() => addBlacklistPhone(o.phone, `${REASONS[reasonOf(o)][0]} — ${o.id}`)}>
                      <ShieldAlert size={14} />{isBlack(o) ? L('Déjà en liste noire', 'Already blacklisted', 'في القائمة السوداء') : L('Liste noire', 'Blacklist', 'قائمة سوداء')}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <aside className="pg-card pg-reasons">
          <h3><RotateCcw size={16} />{L('Pourquoi ils reviennent', 'Why they come back', 'لماذا تعود')}</h3>
          {byReason.map((r) => (
            <div className="pg-bar" key={r.k}>
              <div><span>{REASONS[r.k][li]}</span><b>{r.n}</b></div>
              <i><em style={{ width: `${(r.n / max) * 100}%` }} /></i>
            </div>
          ))}
          <p>{L('Conseil : les retours « injoignable » se règlent en amont — activez la confirmation WhatsApp et passez ces wilayas en stop-desk.', 'Tip: "unreachable" returns are solved upstream — enable WhatsApp confirmation and switch those wilayas to stop-desk.', 'نصيحة: مرتجعات «لا يرد» تُحل مسبقاً — فعّل تأكيد واتساب وحوّل هذه الولايات إلى المكتب.')}</p>
        </aside>
      </section>
    </div>
  );
}
