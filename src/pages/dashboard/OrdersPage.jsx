import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Download, Phone, Ban, Check, Truck, RotateCcw, X, PackageCheck, Inbox } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import {
  PageHeader, Panel, Tabs, Status, Risk, Drawer, Empty,
  fmt, fmtDZD, dateTime, pick, riskTier, statusLabel, downloadCSV,
} from '../../components/ui/kit';

const TAB_STATUS = {
  all: null,
  pending: ['Pending'],
  transit: ['Shipped', 'In Transit'],
  delivered: ['Delivered'],
  returned: ['Returned'],
  cancelled: ['Cancelled'],
};

export default function OrdersPage() {
  const { orders, updateOrderStatus, updateOrder, addBlacklistPhone, blacklist, language } = useAkira();
  const STAMP = { Shipped: 'shippedAt', Delivered: 'deliveredAt', Returned: 'returnedAt', Cancelled: 'cancelledAt' };
  const setStatus = (id, status) => {
    updateOrderStatus(id, status);
    if (STAMP[status]) updateOrder(id, { [STAMP[status]]: new Date().toISOString() });
  };
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState(params.get('q') || '');
  const [wilaya, setWilaya] = useState('');
  const [courier, setCourier] = useState('');
  const [selected, setSelected] = useState(() => new Set());
  const [openId, setOpenId] = useState(null);

  // deep link from the command palette (?q=ORD-1234) opens that order directly
  useEffect(() => {
    const fromUrl = params.get('q');
    if (!fromUrl) return;
    setQ(fromUrl);
    const hit = orders.find((o) => o.id.toLowerCase() === fromUrl.toLowerCase());
    if (hit) setOpenId(hit.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const sorted = useMemo(() => [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)), [orders]);
  const counts = useMemo(() => {
    const c = {};
    Object.entries(TAB_STATUS).forEach(([id, st]) => { c[id] = st ? sorted.filter((o) => st.includes(o.status)).length : sorted.length; });
    return c;
  }, [sorted]);

  const wilayaOptions = useMemo(() => {
    const m = new Map();
    sorted.forEach((o) => m.set(o.wilayaCode, o.wilayaName));
    return [...m.entries()].sort((a, b) => Number(a[0]) - Number(b[0]));
  }, [sorted]);
  const courierOptions = useMemo(() => [...new Set(sorted.map((o) => o.courier).filter(Boolean))], [sorted]);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const st = TAB_STATUS[tab];
    return sorted.filter((o) => {
      if (st && !st.includes(o.status)) return false;
      if (wilaya && o.wilayaCode !== wilaya) return false;
      if (courier && o.courier !== courier) return false;
      if (!needle) return true;
      return [o.id, o.customerName, o.phone, o.trackingId, o.wilayaName, o.commune].some((v) => String(v || '').toLowerCase().includes(needle));
    });
  }, [sorted, tab, q, wilaya, courier]);

  const total = rows.reduce((s, o) => s + (o.total || 0), 0);
  const allOn = rows.length > 0 && rows.every((o) => selected.has(o.id));
  const toggle = (id) => setSelected((prev) => {
    const n = new Set(prev);
    if (n.has(id)) n.delete(id); else n.add(id);
    return n;
  });
  const toggleAll = () => setSelected(allOn ? new Set() : new Set(rows.map((o) => o.id)));
  const chosen = sorted.filter((o) => selected.has(o.id));

  const bulk = (status) => {
    chosen.forEach((o) => {
      if (status === 'Shipped' && o.status !== 'Pending') return;
      if (status === 'Cancelled' && !['Pending'].includes(o.status)) return;
      setStatus(o.id, status);
    });
    setSelected(new Set());
  };

  const exportRows = (list) => downloadCSV(`akira-commandes-${new Date().toISOString().slice(0, 10)}.csv`, [
    ['commande', 'date', 'client', 'telephone', 'wilaya', 'commune', 'adresse', 'livraison', 'montant_dzd', 'transporteur', 'suivi', 'score', 'statut'],
    ...list.map((o) => [o.id, o.createdAt, o.customerName, o.phone, `${o.wilayaCode} ${o.wilayaName}`, o.commune, o.address, o.deliveryType, o.total, o.courier, o.trackingId, o.antiRetourScore, statusLabel(o.status, 'fr')]),
  ]);

  const clearSearch = () => {
    setQ('');
    if (params.get('q')) { params.delete('q'); setParams(params, { replace: true }); }
  };

  const open = sorted.find((o) => o.id === openId) || null;
  const filtersOn = q || wilaya || courier;

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Commandes', 'Orders', 'الطلبيات')}
        sub={L(
          `${fmt(rows.length)} commandes · ${fmtDZD(total)} en contre-remboursement`,
          `${fmt(rows.length)} orders · ${fmtDZD(total)} cash on delivery`,
          `${fmt(rows.length)} طلبية · ${fmtDZD(total)} دفع عند الاستلام`,
        )}
        actions={
          <>
            <Link to="/dashboard/confirmation" className="ui-btn"><Phone size={15} />{L("File d'appel", 'Call queue', 'قائمة الاتصال')}</Link>
            <button type="button" className="ui-btn" onClick={() => exportRows(rows)}><Download size={15} />{L('Exporter', 'Export', 'تصدير')}</button>
          </>
        }
      >
        <Tabs
          value={tab}
          onChange={(v) => { setTab(v); setSelected(new Set()); }}
          items={[
            { id: 'all', label: L('Toutes', 'All', 'الكل'), count: counts.all },
            { id: 'pending', label: L('À confirmer', 'To confirm', 'للتأكيد'), count: counts.pending },
            { id: 'transit', label: L('En transit', 'In transit', 'في الطريق'), count: counts.transit },
            { id: 'delivered', label: L('Livrées', 'Delivered', 'مُسلّمة'), count: counts.delivered },
            { id: 'returned', label: L('Retournées', 'Returned', 'مرتجعة'), count: counts.returned },
            { id: 'cancelled', label: L('Annulées', 'Cancelled', 'ملغاة'), count: counts.cancelled },
          ]}
        />
      </PageHeader>

      <Panel flush>
        <div className="ui-toolbar">
          <label className="ui-input">
            <Search size={15} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={L('Numéro, client, téléphone, suivi…', 'Order, customer, phone, tracking…', 'رقم، زبون، هاتف، تتبع…')}
              aria-label={L('Rechercher', 'Search', 'بحث')}
            />
            {q && <button type="button" className="ui-icon-btn" style={{ width: 24, height: 24 }} onClick={clearSearch} aria-label={L('Effacer', 'Clear', 'مسح')}><X size={14} /></button>}
          </label>
          <select className="ui-select" value={wilaya} onChange={(e) => setWilaya(e.target.value)} aria-label="Wilaya">
            <option value="">{L('Toutes les wilayas', 'All wilayas', 'كل الولايات')}</option>
            {wilayaOptions.map(([c, n]) => <option key={c} value={c}>{c} {n}</option>)}
          </select>
          <select className="ui-select" value={courier} onChange={(e) => setCourier(e.target.value)} aria-label={L('Transporteur', 'Courier', 'الناقل')}>
            <option value="">{L('Tous les transporteurs', 'All couriers', 'كل الناقلين')}</option>
            {courierOptions.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {filtersOn && (
            <button type="button" className="ui-btn ui-btn--quiet" onClick={() => { clearSearch(); setWilaya(''); setCourier(''); }}>
              {L('Réinitialiser', 'Reset', 'إعادة الضبط')}
            </button>
          )}
        </div>

        {rows.length === 0 ? (
          <Empty
            icon={Inbox}
            title={L('Aucune commande ici', 'No orders here', 'لا توجد طلبيات')}
            text={filtersOn ? L('Aucun résultat pour ces filtres.', 'Nothing matches these filters.', 'لا نتائج لهذه المرشحات.') : L('Les nouvelles commandes de votre boutique apparaîtront ici.', 'New orders from your store will show up here.', 'ستظهر هنا طلبيات متجرك الجديدة.')}
          />
        ) : (
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th className="is-tight"><input type="checkbox" className="ui-check" checked={allOn} onChange={toggleAll} aria-label={L('Tout sélectionner', 'Select all', 'تحديد الكل')} /></th>
                  <th>{L('Commande', 'Order', 'الطلبية')}</th>
                  <th>{L('Client', 'Customer', 'الزبون')}</th>
                  <th>{L('Destination', 'Destination', 'الوجهة')}</th>
                  <th className="is-num">{L('Montant', 'Amount', 'المبلغ')}</th>
                  <th>{L('Transporteur', 'Courier', 'الناقل')}</th>
                  <th>{L('Score', 'Score', 'التقييم')}</th>
                  <th>{L('Statut', 'Status', 'الحالة')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o) => (
                  <tr key={o.id} className={selected.has(o.id) ? 'is-selected' : ''} onClick={() => setOpenId(o.id)}>
                    <td className="is-tight" onClick={(e) => e.stopPropagation()}>
                      <input type="checkbox" className="ui-check" checked={selected.has(o.id)} onChange={() => toggle(o.id)} aria-label={o.id} />
                    </td>
                    <td><span className="ui-cell"><b className="ui-mono">{o.id}</b><small>{dateTime(o.createdAt, language)}</small></span></td>
                    <td><span className="ui-cell"><b>{o.customerName}</b><small className="ui-mono" dir="ltr">{o.phone}</small></span></td>
                    <td><span className="ui-cell"><b>{o.wilayaCode} {o.wilayaName}</b><small>{o.commune} · {o.deliveryType === 'Stop-Desk' ? 'Stop-desk' : L('Domicile', 'Home', 'المنزل')}</small></span></td>
                    <td className="is-num"><span className="ui-cell"><b>{fmtDZD(o.total)}</b><small>{o.items.reduce((s, i) => s + i.qty, 0)} {L('article(s)', 'item(s)', 'منتج')}</small></span></td>
                    <td><span className="ui-cell"><b>{o.courier || '·'}</b><small className="ui-mono">{o.trackingId || L('non expédiée', 'not shipped', 'لم تُشحن')}</small></span></td>
                    <td><Risk score={o.antiRetourScore} /></td>
                    <td><Status status={o.status} lang={language} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="ui-table-foot">
          <span>{L(`${rows.length} sur ${sorted.length}`, `${rows.length} of ${sorted.length}`, `${rows.length} من ${sorted.length}`)}</span>
          <span>{L('Cliquez une ligne pour ouvrir la commande', 'Click a row to open the order', 'انقر على سطر لفتح الطلبية')}</span>
        </div>
      </Panel>

      <div className={`ui-bulk${chosen.length ? ' is-on' : ''}`} role="toolbar" aria-label={L('Actions groupées', 'Bulk actions', 'إجراءات جماعية')}>
        <span>{L(`${chosen.length} sélectionnée(s)`, `${chosen.length} selected`, `${chosen.length} محددة`)}</span>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => bulk('Shipped')}><Check size={15} />{L('Confirmer et expédier', 'Confirm and ship', 'تأكيد وشحن')}</button>
        <button type="button" className="ui-btn" onClick={() => exportRows(chosen)}><Download size={15} />CSV</button>
        <button type="button" className="ui-btn ui-btn--danger" onClick={() => bulk('Cancelled')}><Ban size={15} />{L('Annuler', 'Cancel', 'إلغاء')}</button>
        <button type="button" className="ui-icon-btn" onClick={() => setSelected(new Set())} aria-label={L('Désélectionner', 'Clear selection', 'إلغاء التحديد')}><X size={16} /></button>
      </div>

      <OrderDrawer
        order={open}
        onClose={() => setOpenId(null)}
        L={L}
        language={language}
        blocked={open ? blacklist.some((b) => b.phone === open.phone.replace(/\s/g, '')) : false}
        onStatus={(s) => open && setStatus(open.id, s)}
        onBlock={() => open && addBlacklistPhone(open.phone, L(`Signalé depuis la commande ${open.id}`, `Reported from order ${open.id}`, `بلاغ من الطلبية ${open.id}`))}
      />
    </div>
  );
}

function OrderDrawer({ order, onClose, L, language, blocked, onStatus, onBlock }) {
  // keep the last order rendered while the panel slides out
  const [shown, setShown] = useState(order);
  useEffect(() => { if (order) setShown(order); }, [order]);
  const o = order || shown;
  if (!o) return <Drawer open={false} onClose={onClose} title="" />;

  const tier = riskTier(o.antiRetourScore);
  const steps = [
    { done: true, label: L('Commande reçue', 'Order received', 'استلام الطلبية'), at: o.createdAt },
    { done: o.status !== 'Pending' && o.status !== 'Cancelled', label: L('Confirmée et expédiée', 'Confirmed and shipped', 'تأكيد وشحن'), at: o.shippedAt },
    o.status === 'Returned'
      ? { done: true, bad: true, label: L('Retournée au vendeur', 'Returned to seller', 'أُرجعت للبائع'), at: o.returnedAt }
      : o.status === 'Cancelled'
        ? { done: true, bad: true, label: L('Annulée', 'Cancelled', 'ملغاة'), at: o.cancelledAt }
        : { done: o.status === 'Delivered', label: L('Livrée et encaissée', 'Delivered and paid', 'سُلّمت وحُصّلت'), at: o.deliveredAt },
  ];

  const actions = {
    Pending: (
      <>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => onStatus('Shipped')}><Truck size={15} />{L('Confirmer et expédier', 'Confirm and ship', 'تأكيد وشحن')}</button>
        <button type="button" className="ui-btn ui-btn--danger" onClick={() => onStatus('Cancelled')}><Ban size={15} />{L('Annuler', 'Cancel', 'إلغاء')}</button>
      </>
    ),
    Shipped: (
      <>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => onStatus('Delivered')}><PackageCheck size={15} />{L('Marquer livrée', 'Mark delivered', 'تم التسليم')}</button>
        <button type="button" className="ui-btn" onClick={() => onStatus('Returned')}><RotateCcw size={15} />{L('Marquer retournée', 'Mark returned', 'مرتجعة')}</button>
      </>
    ),
    Returned: <Link to="/dashboard/returns" className="ui-btn ui-btn--primary"><RotateCcw size={15} />{L('Contrôler le retour', 'Inspect the return', 'فحص المرتجع')}</Link>,
  };

  return (
    <Drawer
      open={!!order}
      onClose={onClose}
      title={<span style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}><b className="ui-mono" style={{ fontSize: 16, color: 'var(--t1)' }}>{o.id}</b><Status status={o.status} lang={language} /></span>}
      sub={dateTime(o.createdAt, language)}
      footer={
        <>
          {actions[o.status] || actions[o.status === 'In Transit' ? 'Shipped' : '']}
          <a className="ui-btn" href={`tel:${o.phone}`}><Phone size={15} />{L('Appeler', 'Call', 'اتصال')}</a>
          <button type="button" className="ui-btn ui-btn--quiet ui-btn--danger" disabled={blocked} onClick={onBlock}>
            <Ban size={15} />{blocked ? L('Numéro bloqué', 'Number blocked', 'الرقم محظور') : L('Bloquer le numéro', 'Block number', 'حظر الرقم')}
          </button>
        </>
      }
    >
      <section>
        <h3 className="ui-sec-title">{L('Client', 'Customer', 'الزبون')}</h3>
        <dl className="ui-dl">
          <dt>{L('Nom', 'Name', 'الاسم')}</dt><dd>{o.customerName}</dd>
          <dt>{L('Téléphone', 'Phone', 'الهاتف')}</dt><dd className="ui-mono" dir="ltr" style={{ textAlign: 'start' }}>{o.phone}</dd>
          <dt>{L('Adresse', 'Address', 'العنوان')}</dt><dd>{o.address}</dd>
          <dt>{L('Commune', 'Commune', 'البلدية')}</dt><dd>{o.commune}, {o.wilayaCode} {o.wilayaName}</dd>
          <dt>{L('Livraison', 'Delivery', 'التوصيل')}</dt><dd>{o.deliveryType === 'Stop-Desk' ? 'Stop-desk' : L('À domicile', 'Home delivery', 'إلى المنزل')} · {o.courier || '·'}</dd>
          {o.trackingId && (<><dt>{L('Suivi', 'Tracking', 'التتبع')}</dt><dd className="ui-mono">{o.trackingId}</dd></>)}
        </dl>
      </section>

      <section>
        <h3 className="ui-sec-title">{L('Articles', 'Items', 'المنتجات')}</h3>
        <div className="ui-lines">
          {o.items.map((i) => (
            <div key={i.productId + i.name}><span>{i.qty} × {i.name}</span><b>{fmtDZD(i.price * i.qty)}</b></div>
          ))}
          <div><span>{L('Livraison', 'Shipping', 'التوصيل')}</span><b>{fmtDZD(o.shippingCost || 0)}</b></div>
          <div className="is-total"><span>{L('À encaisser', 'To collect', 'المبلغ المستحق')}</span><b>{fmtDZD(o.total)}</b></div>
        </div>
      </section>

      <section>
        <h3 className="ui-sec-title">{L('Score anti-retour', 'Anti-return score', 'تقييم مكافحة المرتجعات')}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Risk score={o.antiRetourScore} />
          <span style={{ fontSize: 13.5, color: 'var(--t2)' }}>
            {tier === 'ok' && L('Fiable : expédition directe possible.', 'Reliable: can ship straight away.', 'موثوق: يمكن الشحن مباشرة.')}
            {tier === 'warn' && L('À vérifier : un appel de confirmation est conseillé.', 'Check: a confirmation call is advised.', 'للتحقق: يُنصح بمكالمة تأكيد.')}
            {tier === 'bad' && L('Risqué : confirmez par appel avant toute expédition.', 'Risky: confirm by phone before shipping.', 'خطر: أكّد بالهاتف قبل الشحن.')}
          </span>
        </div>
      </section>

      <section>
        <h3 className="ui-sec-title">{L('Historique', 'Timeline', 'السجل')}</h3>
        <ol className="ui-timeline">
          {steps.map((s) => (
            <li key={s.label} className={s.done ? (s.bad ? 'is-bad' : 'is-done') : ''}>
              <i />
              <span style={{ color: s.done ? 'var(--t1)' : 'var(--t3)' }}>{s.label}</span>
              <small>{s.at ? dateTime(s.at, language) : s.done ? '' : L('en attente', 'pending', 'قيد الانتظار')}</small>
            </li>
          ))}
        </ol>
      </section>
    </Drawer>
  );
}
