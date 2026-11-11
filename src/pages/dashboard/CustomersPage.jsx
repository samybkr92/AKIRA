import React, { useMemo, useState } from 'react';
import { Search, Download, MessageCircle, Phone, Ban, Users } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import {
  PageHeader, Panel, Tabs, Status, Risk, Drawer, Empty, fmt, fmtDZD, dateShort, pick, downloadCSV,
} from '../../components/ui/kit';

/** Customers are built from the orders themselves (one per phone number), so every figure matches the rest of the app. */
function buildCustomers(orders, blacklist) {
  const map = new Map();
  orders.forEach((o) => {
    const c = map.get(o.phone) || { phone: o.phone, name: o.customerName, wilayaCode: o.wilayaCode, wilayaName: o.wilayaName, commune: o.commune, address: o.address, orders: [] };
    c.orders.push(o);
    map.set(o.phone, c);
  });
  return [...map.values()].map((c) => {
    const delivered = c.orders.filter((o) => o.status === 'Delivered');
    const returned = c.orders.filter((o) => o.status === 'Returned' || o.wasReturned);
    const last = c.orders.reduce((a, o) => (new Date(o.createdAt) > new Date(a) ? o.createdAt : a), c.orders[0].createdAt);
    const score = Math.round(c.orders.reduce((s, o) => s + (o.antiRetourScore || 0), 0) / c.orders.length);
    return {
      ...c,
      count: c.orders.length,
      delivered: delivered.length,
      returned: returned.length,
      collected: delivered.reduce((s, o) => s + (o.total || 0), 0),
      score,
      last,
      blocked: blacklist.some((b) => b.phone === c.phone),
      orders: [...c.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    };
  }).sort((a, b) => new Date(b.last) - new Date(a.last));
}

export default function CustomersPage() {
  const { orders, blacklist, addBlacklistPhone, addNotification, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [openPhone, setOpenPhone] = useState(null);

  const customers = useMemo(() => buildCustomers(orders, blacklist), [orders, blacklist]);
  const groups = {
    all: customers,
    loyal: customers.filter((c) => c.delivered >= 2),
    risk: customers.filter((c) => !c.blocked && (c.returned > 0 || c.score < 50)),
    blocked: customers.filter((c) => c.blocked),
  };
  const q = query.trim().toLowerCase();
  const shown = groups[tab].filter((c) => !q || c.name.toLowerCase().includes(q) || c.phone.includes(q) || (c.wilayaName || '').toLowerCase().includes(q));
  const open = customers.find((c) => c.phone === openPhone);

  const repeat = customers.length ? groups.loyal.length / customers.length : 0;
  const collected = customers.reduce((s, c) => s + c.collected, 0);

  const exportCsv = () => downloadCSV('akira-clients.csv', [
    ['nom', 'telephone', 'wilaya', 'commune', 'commandes', 'livrees', 'retours', 'encaisse_dzd', 'score', 'derniere_commande', 'bloque'],
    ...shown.map((c) => [c.name, c.phone, `${c.wilayaCode} ${c.wilayaName}`, c.commune, c.count, c.delivered, c.returned, c.collected, c.score, c.last.slice(0, 10), c.blocked ? 'oui' : 'non']),
  ]);

  const block = (c) => {
    addBlacklistPhone(c.phone, L(`Bloqué depuis la fiche client : ${c.name}`, `Blocked from the customer page: ${c.name}`, `حُظر من صفحة الزبون: ${c.name}`));
    addNotification(L('Numéro bloqué', 'Number blocked', 'تم حظر الرقم'), L(`${c.name} ne pourra plus commander en COD.`, `${c.name} can no longer order cash on delivery.`, `لن يتمكن ${c.name} من الطلب بالدفع عند الاستلام.`), 'warning');
  };

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Clients', 'Customers', 'الزبائن')}
        sub={L('Chaque acheteur, ses commandes, ce qu\'il a payé et son risque de retour.', 'Every buyer, their orders, what they paid and their return risk.', 'كل مشترٍ، طلبياته، ما دفعه ونسبة خطر الإرجاع.')}
        actions={<button type="button" className="ui-btn" onClick={exportCsv}><Download size={15} />{L('Exporter', 'Export', 'تصدير')}</button>}
      />

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Clients', 'Customers', 'الزبائن')}</span><span className="ui-kpi-value">{fmt(customers.length)}</span><span className="ui-kpi-note">{L('numéros uniques', 'unique numbers', 'أرقام فريدة')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Clients fidèles', 'Repeat customers', 'زبائن أوفياء')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(repeat * 100)} %</span></span><span className="ui-kpi-note">{L('2 livraisons ou plus', '2 deliveries or more', 'تسليمان أو أكثر')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Encaissé par client', 'Collected per customer', 'المحصّل لكل زبون')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(customers.length ? collected / customers.length : 0)}<small>DZD</small></span></span><span className="ui-kpi-note">{L('commandes livrées', 'delivered orders', 'طلبيات مُسلّمة')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('À surveiller', 'At risk', 'تحت المراقبة')}</span><span className="ui-kpi-value">{fmt(groups.risk.length)}</span><span className="ui-kpi-note">{L('retour ou score sous 50', 'a return or a score under 50', 'مرتجع أو تقييم أقل من 50')}</span></div>
      </section>

      <Panel flush>
        <div className="cu-bar">
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              { id: 'all', label: L('Tous', 'All', 'الكل'), count: groups.all.length },
              { id: 'loyal', label: L('Fidèles', 'Repeat', 'أوفياء'), count: groups.loyal.length },
              { id: 'risk', label: L('À surveiller', 'At risk', 'تحت المراقبة'), count: groups.risk.length },
              { id: 'blocked', label: L('Bloqués', 'Blocked', 'محظورون'), count: groups.blocked.length },
            ]}
          />
          <label className="ui-input cu-search"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={L('Nom, téléphone, wilaya', 'Name, phone, wilaya', 'الاسم، الهاتف، الولاية')} aria-label={L('Rechercher un client', 'Search customers', 'ابحث عن زبون')} /></label>
        </div>
        {shown.length === 0 ? (
          <Empty icon={Users} title={L('Aucun client ici.', 'No customers here.', 'لا يوجد زبائن هنا.')} text={L('Changez de filtre ou de recherche.', 'Try another filter or search.', 'جرّب فلتراً أو بحثاً آخر.')} />
        ) : (
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>{L('Client', 'Customer', 'الزبون')}</th>
                  <th>{L('Wilaya', 'Wilaya', 'الولاية')}</th>
                  <th className="is-num">{L('Commandes', 'Orders', 'الطلبيات')}</th>
                  <th className="is-num">{L('Livrées / retours', 'Delivered / returned', 'مُسلّمة / مرتجعة')}</th>
                  <th className="is-num">{L('Encaissé', 'Collected', 'المحصّل')}</th>
                  <th>{L('Risque', 'Risk', 'الخطر')}</th>
                  <th>{L('Dernière commande', 'Last order', 'آخر طلبية')}</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((c) => (
                  <tr key={c.phone} onClick={() => setOpenPhone(c.phone)} className={openPhone === c.phone ? 'is-selected' : ''}>
                    <td>
                      <span className="ui-cell">
                        <b>{c.name}{c.blocked && <span className="cu-flag">{L('bloqué', 'blocked', 'محظور')}</span>}</b>
                        <small className="ui-mono" dir="ltr">{c.phone}</small>
                      </span>
                    </td>
                    <td>{c.wilayaCode} {c.wilayaName}</td>
                    <td className="is-num">{c.count}</td>
                    <td className="is-num"><span dir="ltr">{c.delivered} / <span className={c.returned ? 'cu-bad' : ''}>{c.returned}</span></span></td>
                    <td className="is-num"><span dir="ltr">{fmtDZD(c.collected)}</span></td>
                    <td><Risk score={c.score} /></td>
                    <td>{dateShort(c.last, language)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Drawer
        open={!!open}
        onClose={() => setOpenPhone(null)}
        title={open ? open.name : ''}
        sub={open ? `${open.wilayaCode} ${open.wilayaName} · ${open.commune}` : ''}
        footer={open && (
          <>
            <a className="ui-btn ui-btn--primary" href={`https://wa.me/213${open.phone.replace(/^0/, '')}`} target="_blank" rel="noreferrer"><MessageCircle size={15} />WhatsApp</a>
            <a className="ui-btn" href={`tel:${open.phone}`}><Phone size={15} />{L('Appeler', 'Call', 'اتصال')}</a>
            <button type="button" className="ui-btn ui-btn--quiet ui-btn--danger" disabled={open.blocked} onClick={() => block(open)}>
              <Ban size={15} />{open.blocked ? L('Numéro bloqué', 'Number blocked', 'الرقم محظور') : L('Bloquer le numéro', 'Block number', 'حظر الرقم')}
            </button>
          </>
        )}
      >
        {open && (
          <>
            <section className="cu-stats">
              <div><span>{L('Commandes', 'Orders', 'الطلبيات')}</span><b>{open.count}</b></div>
              <div><span>{L('Livrées', 'Delivered', 'مُسلّمة')}</span><b>{open.delivered}</b></div>
              <div><span>{L('Retours', 'Returns', 'مرتجعة')}</span><b className={open.returned ? 'cu-bad' : ''}>{open.returned}</b></div>
              <div><span>{L('Encaissé', 'Collected', 'المحصّل')}</span><b dir="ltr">{fmtDZD(open.collected)}</b></div>
            </section>
            <section>
              <h3 className="ui-sec-title">{L('Coordonnées', 'Contact', 'معلومات الاتصال')}</h3>
              <dl className="ui-dl">
                <dt>{L('Téléphone', 'Phone', 'الهاتف')}</dt><dd className="ui-mono" dir="ltr" style={{ textAlign: 'start' }}>{open.phone}</dd>
                <dt>{L('Adresse', 'Address', 'العنوان')}</dt><dd>{open.address || '·'}</dd>
                <dt>{L('Score moyen', 'Average score', 'متوسط التقييم')}</dt><dd><Risk score={open.score} /></dd>
              </dl>
            </section>
            <section>
              <h3 className="ui-sec-title">{L('Commandes', 'Orders', 'الطلبيات')}</h3>
              <div className="cu-orders">
                {open.orders.map((o) => (
                  <div key={o.id}>
                    <span className="ui-cell"><b className="ui-mono">{o.id}</b><small>{dateShort(o.createdAt, language)} · {o.courier || '·'}</small></span>
                    <Status status={o.status} lang={language} />
                    <b dir="ltr">{fmtDZD(o.total)}</b>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </Drawer>
    </div>
  );
}
