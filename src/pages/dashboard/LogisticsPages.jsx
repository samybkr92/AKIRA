import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Printer, Search, Truck, Send, Megaphone, Plus, Check } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraLogo from '../../components/common/AkiraLogo';
import { PageHeader, Panel, Tabs, Status, Drawer, Empty, Toggle, fmt, fmtDZD, dateShort, dateTime, pick } from '../../components/ui/kit';

const useL = () => {
  const { language } = useAkira();
  return [(fr, en, ar) => pick(language, fr, en, ar), language];
};

/** Steps of a parcel, from the order's own dates. */
function stepsOf(o, L) {
  const shipped = o.status !== 'Pending' && o.status !== 'Cancelled';
  return [
    { done: true, label: L('Commande reçue', 'Order received', 'استلام الطلبية'), at: o.createdAt },
    { done: shipped, label: L('Bordereau créé, remis au transporteur', 'Label created, handed to the courier', 'إنشاء البوليصة وتسليمها'), at: o.shippedAt },
    { done: shipped && o.status !== 'Shipped', label: L('En route vers la wilaya', 'On the way to the wilaya', 'في الطريق إلى الولاية'), at: o.shippedAt && o.status !== 'Shipped' ? o.shippedAt : null },
    o.status === 'Returned'
      ? { done: true, bad: true, label: L('Retourné au vendeur', 'Returned to seller', 'أُرجع للبائع'), at: o.returnedAt }
      : { done: o.status === 'Delivered', label: L('Livré et encaissé', 'Delivered and paid', 'سُلّم وحُصّل'), at: o.deliveredAt },
  ];
}

function Timeline({ o }) {
  const [L, lang] = useL();
  return (
    <ol className="ui-timeline">
      {stepsOf(o, L).map((s) => (
        <li key={s.label} className={s.done ? (s.bad ? 'is-bad' : 'is-done') : ''}>
          <i />
          <span style={{ color: s.done ? 'var(--t1)' : 'var(--t3)' }}>{s.label}</span>
          <small>{s.at ? dateTime(s.at, lang) : s.done ? '' : L('en attente', 'pending', 'قيد الانتظار')}</small>
        </li>
      ))}
    </ol>
  );
}

/* ================================================================ shipments */
export function ShipmentsPage() {
  const { orders } = useAkira();
  const [L, language] = useL();
  const [tab, setTab] = useState('road');
  const [openId, setOpenId] = useState(null);
  const shipped = orders.filter((o) => o.status !== 'Pending' && o.status !== 'Cancelled');
  const groups = {
    road: shipped.filter((o) => o.status === 'Shipped' || o.status === 'In Transit'),
    delivered: shipped.filter((o) => o.status === 'Delivered'),
    returned: shipped.filter((o) => o.status === 'Returned'),
  };
  const days = groups.delivered.filter((o) => o.deliveredAt).map((o) => (new Date(o.deliveredAt) - new Date(o.shippedAt || o.createdAt)) / 86400000);
  const avg = days.length ? days.reduce((a, b) => a + b, 0) / days.length : 0;
  const open = orders.find((o) => o.id === openId);
  const list = [...groups[tab]].sort((a, b) => new Date(b.shippedAt || b.createdAt) - new Date(a.shippedAt || a.createdAt));

  return (
    <div className="ui-page">
      <PageHeader title={L('Expéditions', 'Shipments', 'الشحنات')} sub={L('Tous les colis partis, où ils en sont et chez quel transporteur.', 'Every parcel that left, where it is and with which courier.', 'كل الطرود المشحونة، أين وصلت ومع أي شركة.')}
        actions={<Link to="/dashboard/labels" className="ui-btn"><Printer size={15} />{L('Bordereaux', 'Labels', 'البوالص')}</Link>} />
      <section className="ui-kpis">
        <div className="ui-kpi"><span className="ui-kpi-label">{L('En route', 'On the road', 'في الطريق')}</span><span className="ui-kpi-value">{groups.road.length}</span><span className="ui-kpi-note">{L('pas encore livrés', 'not delivered yet', 'لم تُسلّم بعد')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Livrés', 'Delivered', 'مُسلّمة')}</span><span className="ui-kpi-value">{groups.delivered.length}</span><span className="ui-kpi-note">{L('et encaissés', 'and paid', 'ومحصّلة')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Délai moyen', 'Average time', 'متوسط المدة')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(avg, 1)}</span><small>{L('jours', 'days', 'يوم')}</small></span><span className="ui-kpi-note">{L('de l\'envoi à la livraison', 'from shipping to delivery', 'من الشحن إلى التسليم')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Retournés', 'Returned', 'مرتجعة')}</span><span className="ui-kpi-value">{groups.returned.length}</span><span className="ui-kpi-note"><Link to="/dashboard/returns" className="ui-link">{L('Centre de retours', 'Returns center', 'مركز المرتجعات')} →</Link></span></div>
      </section>
      <Panel flush>
        <div className="cu-bar"><Tabs value={tab} onChange={setTab} items={[
          { id: 'road', label: L('En route', 'On the road', 'في الطريق'), count: groups.road.length },
          { id: 'delivered', label: L('Livrés', 'Delivered', 'مُسلّمة'), count: groups.delivered.length },
          { id: 'returned', label: L('Retournés', 'Returned', 'مرتجعة'), count: groups.returned.length },
        ]} /></div>
        {list.length === 0 ? <Empty icon={Truck} title={L('Aucun colis ici.', 'No parcels here.', 'لا طرود هنا.')} /> : (
          <div className="ui-table-wrap"><table className="ui-table">
            <thead><tr>
              <th>{L('Commande', 'Order', 'الطلبية')}</th><th>{L('Destination', 'Destination', 'الوجهة')}</th><th>{L('Transporteur', 'Courier', 'الناقل')}</th>
              <th>{L('Suivi', 'Tracking', 'التتبع')}</th><th className="is-num">{L('À encaisser', 'To collect', 'المستحق')}</th><th>{L('Statut', 'Status', 'الحالة')}</th>
            </tr></thead>
            <tbody>{list.map((o) => (
              <tr key={o.id} onClick={() => setOpenId(o.id)}>
                <td><span className="ui-cell"><b className="ui-mono">{o.id}</b><small>{o.customerName} · {dateShort(o.shippedAt || o.createdAt, language)}</small></span></td>
                <td><span className="ui-cell"><b>{o.wilayaCode} {o.wilayaName}</b><small>{o.deliveryType === 'Stop-Desk' ? 'Stop-desk' : L('Domicile', 'Home', 'المنزل')} · {o.commune}</small></span></td>
                <td>{o.courier || '·'}</td>
                <td className="ui-mono">{o.trackingId || '·'}</td>
                <td className="is-num"><span dir="ltr">{fmtDZD(o.total)}</span></td>
                <td><Status status={o.status} lang={language} /></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </Panel>
      <Drawer open={!!open} onClose={() => setOpenId(null)} title={open ? open.id : ''} sub={open ? `${open.courier || ''} · ${open.trackingId || ''}` : ''}>
        {open && (<>
          <section><h3 className="ui-sec-title">{L('Parcours', 'Journey', 'المسار')}</h3><Timeline o={open} /></section>
          <section><h3 className="ui-sec-title">{L('Destinataire', 'Recipient', 'المستلم')}</h3>
            <dl className="ui-dl">
              <dt>{L('Nom', 'Name', 'الاسم')}</dt><dd>{open.customerName}</dd>
              <dt>{L('Téléphone', 'Phone', 'الهاتف')}</dt><dd className="ui-mono" dir="ltr" style={{ textAlign: 'start' }}>{open.phone}</dd>
              <dt>{L('Adresse', 'Address', 'العنوان')}</dt><dd>{open.address}</dd>
              <dt>{L('À encaisser', 'To collect', 'المستحق')}</dt><dd dir="ltr" style={{ textAlign: 'start' }}>{fmtDZD(open.total)}</dd>
            </dl>
          </section>
        </>)}
      </Drawer>
    </div>
  );
}

/* ================================================================ labels */
function Label({ o, store }) {
  const [L] = useL();
  const bars = useMemo(() => Array.from((o.trackingId || o.id).replace(/\W/g, '')).flatMap((ch) => { const c = ch.charCodeAt(0); return [1 + (c % 3), 1 + ((c >> 2) % 2)]; }), [o]);
  return (
    <article className="lb-label" dir="ltr">
      <header><AkiraLogo size={18} tone="light" /><b>{o.courier || 'Yalidine'}</b></header>
      <div className="lb-bars" aria-hidden="true">{bars.map((w, i) => <i key={i} style={{ width: w * 1.6, background: i % 2 ? 'transparent' : '#060807' }} />)}</div>
      <div className="lb-track">{o.trackingId || o.id}</div>
      <div className="lb-grid">
        <div><small>{L('Expéditeur', 'From', 'المرسل')}</small><b>{store.name}</b><span>{store.phone}</span></div>
        <div><small>{L('Destinataire', 'To', 'المستلم')}</small><b>{o.customerName}</b><span>{o.phone}</span><span>{o.address}</span><span>{o.commune}, {o.wilayaCode} {o.wilayaName}</span></div>
      </div>
      <div className="lb-cod"><small>{L('Montant à encaisser', 'Cash to collect', 'المبلغ المستحق')}</small><b>{fmtDZD(o.total)}</b><span>{o.deliveryType === 'Stop-Desk' ? 'STOP-DESK' : L('DOMICILE', 'HOME', 'HOME')}</span></div>
      <footer><span>{o.id}</span><span>{o.items.reduce((s, i) => s + i.qty, 0)} {L('article(s)', 'item(s)', 'item(s)')}</span></footer>
    </article>
  );
}

export function ShippingLabelsPage() {
  const { orders, user } = useAkira();
  const [L, language] = useL();
  const ready = orders.filter((o) => o.status === 'Shipped' || o.status === 'In Transit');
  const [picked, setPicked] = useState(() => new Set(ready.slice(0, 2).map((o) => o.id)));
  const toggle = (id) => setPicked((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const sel = ready.filter((o) => picked.has(o.id));
  const store = { name: user.businessName, phone: user.phone || '0550 12 34 89' };

  return (
    <div className="ui-page">
      <PageHeader title={L('Bordereaux', 'Labels', 'البوالص')} sub={L('Étiquettes 10 × 15 cm pour imprimante thermique, avec le montant à encaisser.', '10 × 15 cm labels for thermal printers, with the cash to collect.', 'ملصقات 10 × 15 سم للطابعة الحرارية، مع المبلغ المستحق.')}
        actions={<button type="button" className="ui-btn ui-btn--primary" disabled={!sel.length} onClick={() => window.print()}><Printer size={15} />{L(`Imprimer (${sel.length})`, `Print (${sel.length})`, `طباعة (${sel.length})`)}</button>} />
      <div className="lb-layout">
        <Panel flush title={L('Colis à étiqueter', 'Parcels to label', 'طرود للتوسيم')} sub={L('Commandes confirmées et expédiées.', 'Confirmed and shipped orders.', 'طلبيات مؤكدة ومشحونة.')}>
          {ready.length === 0 ? <Empty icon={Printer} title={L('Aucun colis à étiqueter.', 'No parcels to label.', 'لا طرود للتوسيم.')} /> : (
            <div className="ui-table-wrap"><table className="ui-table">
              <thead><tr><th className="is-tight" /><th>{L('Commande', 'Order', 'الطلبية')}</th><th>{L('Transporteur', 'Courier', 'الناقل')}</th><th className="is-num">{L('À encaisser', 'To collect', 'المستحق')}</th></tr></thead>
              <tbody>{ready.map((o) => (
                <tr key={o.id} onClick={() => toggle(o.id)} className={picked.has(o.id) ? 'is-selected' : ''}>
                  <td className="is-tight"><input type="checkbox" className="ui-check" checked={picked.has(o.id)} onChange={() => toggle(o.id)} onClick={(e) => e.stopPropagation()} aria-label={o.id} /></td>
                  <td><span className="ui-cell"><b className="ui-mono">{o.id}</b><small>{o.customerName} · {o.wilayaCode} {o.wilayaName} · {dateShort(o.createdAt, language)}</small></span></td>
                  <td>{o.courier}</td>
                  <td className="is-num"><span dir="ltr">{fmtDZD(o.total)}</span></td>
                </tr>
              ))}</tbody>
            </table></div>
          )}
        </Panel>
        <div className="lb-preview" aria-label={L('Aperçu', 'Preview', 'معاينة')}>
          {sel.length ? sel.map((o) => <Label key={o.id} o={o} store={store} />) : <p className="pd-preview">{L('Cochez des colis pour voir leurs bordereaux.', 'Tick parcels to preview their labels.', 'اختر طروداً لمعاينة بوالصها.')}</p>}
        </div>
      </div>
    </div>
  );
}

/* ================================================================ tracking */
export function TrackingPage() {
  const { orders } = useAkira();
  const [L, language] = useL();
  const shipped = orders.filter((o) => o.trackingId);
  const [q, setQ] = useState(shipped[0]?.trackingId || '');
  const [asked, setAsked] = useState(shipped[0]?.trackingId || '');
  const hit = orders.find((o) => asked && (o.trackingId?.toLowerCase() === asked.trim().toLowerCase() || o.id.toLowerCase() === asked.trim().toLowerCase()));

  return (
    <div className="ui-page">
      <PageHeader title={L('Suivi', 'Tracking', 'التتبع')} sub={L('Un numéro de suivi ou de commande, tous transporteurs confondus.', 'A tracking or order number, whatever the courier.', 'رقم تتبع أو طلبية، مهما كانت شركة التوصيل.')} />
      <form className="tr-search" onSubmit={(e) => { e.preventDefault(); setAsked(q); }}>
        <label className="ui-input"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="YAL-DZ-… / ORD-…" dir="ltr" aria-label={L('Numéro de suivi', 'Tracking number', 'رقم التتبع')} /></label>
        <button type="submit" className="ui-btn ui-btn--primary"><Search size={15} />{L('Suivre', 'Track', 'تتبع')}</button>
      </form>
      <div className="ui-grid-2b">
        <Panel title={hit ? `${hit.courier || ''} · ${hit.trackingId || hit.id}` : L('Résultat', 'Result', 'النتيجة')} sub={hit ? `${hit.customerName} · ${hit.wilayaCode} ${hit.wilayaName}` : ''} actions={hit && <Status status={hit.status} lang={language} />}>
          {hit ? <Timeline o={hit} /> : <Empty icon={Search} title={L('Aucun colis trouvé.', 'No parcel found.', 'لم يُعثر على طرد.')} text={L('Vérifiez le numéro, ou choisissez un colis récent.', 'Check the number, or pick a recent parcel.', 'تحقق من الرقم أو اختر طرداً حديثاً.')} />}
        </Panel>
        <Panel flush title={L('Colis récents', 'Recent parcels', 'طرود حديثة')}>
          <div className="tr-recent">
            {shipped.slice(0, 8).map((o) => (
              <button type="button" key={o.id} className={hit?.id === o.id ? 'is-on' : ''} onClick={() => { setQ(o.trackingId); setAsked(o.trackingId); }}>
                <span className="ui-cell"><b className="ui-mono">{o.trackingId}</b><small>{o.courier} · {o.wilayaName}</small></span>
                <Status status={o.status} lang={language} />
              </button>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ================================================================ campaigns */
const IDEAS = [
  { id: 'winback', icon: Send, name: ['Reconquête à 60 jours', '60-day win-back', 'استرجاع بعد 60 يوماً'], text: ['Un code de 10 % aux clients livrés il y a 60 jours qui n\'ont pas recommandé.', 'A 10% code for customers delivered 60 days ago who have not ordered again.', 'كود خصم 10٪ للزبائن الذين استلموا قبل 60 يوماً ولم يطلبوا مجدداً.'] },
  { id: 'review', icon: Megaphone, name: ['Avis après livraison', 'Review after delivery', 'رأي بعد التسليم'], text: ['Le lendemain de la livraison, demande d\'avis sur WhatsApp avec une photo du produit.', 'The day after delivery, a review request on WhatsApp with a photo of the product.', 'في اليوم التالي للتسليم، طلب رأي على واتساب مع صورة المنتج.'] },
  { id: 'restock', icon: Plus, name: ['Retour en stock', 'Back in stock', 'عودة المخزون'], text: ['Prévenir les clients intéressés quand un produit épuisé revient.', 'Tell interested customers when a sold-out product is back.', 'إعلام الزبائن المهتمين عند عودة منتج نفد.'] },
];

export function CampaignsPage() {
  const { recoveryCampaigns, addNotification } = useAkira();
  const [L, language] = useL();
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const [active, setActive] = useState(() => Object.fromEntries(recoveryCampaigns.map((c) => [c.id, c.active])));
  const [added, setAdded] = useState([]);

  return (
    <div className="ui-page">
      <PageHeader title={L('Campagnes', 'Campaigns', 'الحملات')} sub={L('Les relances automatiques et les campagnes WhatsApp de la boutique.', 'Your store\'s automatic follow-ups and WhatsApp campaigns.', 'المتابعات التلقائية وحملات واتساب لمتجرك.')} />
      {recoveryCampaigns.map((c) => (
        <Panel key={c.id} title={L('Relance des paniers abandonnés', 'Abandoned cart follow-up', 'متابعة السلات المتروكة')} sub={L('3 messages : 30 min, 6 h et 24 h après l\'abandon.', '3 messages: 30 min, 6 h and 24 h after the cart is left.', '3 رسائل: بعد 30 دقيقة، 6 ساعات و24 ساعة.')}
          actions={<Toggle checked={!!active[c.id]} onChange={(v) => setActive({ ...active, [c.id]: v })} label={<span className="ui-sr">{L('Active', 'Active', 'مفعّلة')}</span>} />}>
          <div className="cu-stats cp-stats">
            <div><span>{L('Paniers', 'Carts', 'السلات')}</span><b>{fmt(c.stats.checkouts)}</b></div>
            <div><span>{L('Messages remis', 'Messages delivered', 'رسائل وصلت')}</span><b>{fmt(c.stats.messagesDelivered)}</b></div>
            <div><span>{L('Commandes récupérées', 'Orders recovered', 'طلبيات مسترجعة')}</span><b>{fmt(c.stats.recoveredOrders)}</b></div>
            <div><span>{L('Chiffre récupéré', 'Revenue recovered', 'إيرادات مسترجعة')}</span><b dir="ltr">{fmtDZD(c.stats.recoveredRevenueDZD || 0)}</b></div>
          </div>
          <p className="pd-preview" style={{ marginTop: 12 }}><Link to="/dashboard/marketing/recovery" className="ui-link">{L('Voir les paniers', 'See the carts', 'عرض السلات')} →</Link></p>
        </Panel>
      ))}
      <Panel title={L('Campagnes prêtes à lancer', 'Ready-made campaigns', 'حملات جاهزة')} sub={L('Ajoutez-les en un clic ; elles partent depuis votre numéro WhatsApp.', 'Add them in one click; they go out from your WhatsApp number.', 'أضفها بنقرة؛ تُرسل من رقم واتساب الخاص بك.')}>
        <div className="cp-ideas">
          {IDEAS.map((x) => {
            const Icon = x.icon;
            const on = added.includes(x.id);
            return (
              <div key={x.id} className="cp-idea">
                <span className="wa-ic"><Icon size={17} /></span>
                <div><b>{x.name[li]}</b><p>{x.text[li]}</p></div>
                <button type="button" className={`ui-btn${on ? '' : ' ui-btn--quiet'}`} disabled={on} onClick={() => { setAdded([...added, x.id]); addNotification(L('Campagne ajoutée', 'Campaign added', 'تمت إضافة الحملة'), x.name[li], 'success'); }}>
                  {on ? <><Check size={15} />{L('Ajoutée', 'Added', 'أضيفت')}</> : <><Plus size={15} />{L('Ajouter', 'Add', 'إضافة')}</>}
                </button>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
