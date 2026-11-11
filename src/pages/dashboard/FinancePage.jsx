import React, { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Segmented, BarList, fmt, fmtDZD, dateShort, pick, downloadCSV, CHART } from '../../components/ui/kit';

const RANGES = [7, 30, 0]; // 0 = everything

export default function FinancePage() {
  const { orders, products, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [range, setRange] = useState(30);

  const costOf = useMemo(() => {
    const byId = Object.fromEntries(products.map((p) => [p.id, p.costPrice || 0]));
    return (o) => o.items.reduce((s, i) => s + (byId[i.productId] ?? Math.round(i.price * 0.42)) * i.qty, 0);
  }, [products]);

  const inRange = useMemo(() => {
    if (!range) return orders;
    const newest = Math.max(...orders.map((o) => new Date(o.createdAt).getTime()));
    return orders.filter((o) => newest - new Date(o.createdAt).getTime() <= range * 86400000);
  }, [orders, range]);

  const delivered = inRange.filter((o) => o.status === 'Delivered');
  const returned = inRange.filter((o) => o.status === 'Returned' || o.wasReturned);
  const rows = delivered.map((o) => {
    const cost = costOf(o);
    const ship = o.shippingCost || 0;
    return { ...o, cost, ship, net: (o.subtotal || 0) - cost };
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const sales = rows.reduce((s, o) => s + (o.subtotal || 0), 0);
  const cogs = rows.reduce((s, o) => s + o.cost, 0);
  const returnCost = returned.reduce((s, o) => s + (o.shippingCost || 0) + (o.returnFee ?? Math.round((o.shippingCost || 0) * 0.8)), 0);
  const profit = sales - cogs - returnCost;
  const collectedBy = {};
  rows.forEach((o) => { collectedBy[o.courier || '·'] = (collectedBy[o.courier || '·'] || 0) + (o.total || 0); });
  const remit = Object.entries(collectedBy).sort((a, b) => b[1] - a[1]);

  const exportCsv = () => downloadCSV('akira-finances.csv', [
    ['date', 'commande', 'client', 'wilaya', 'transporteur', 'ventes_dzd', 'cout_produits_dzd', 'livraison_dzd', 'marge_dzd'],
    ...rows.map((o) => [o.createdAt.slice(0, 10), o.id, o.customerName, `${o.wilayaCode} ${o.wilayaName}`, o.courier, o.subtotal, o.cost, o.ship, o.net]),
  ]);

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Finances', 'Finance', 'المالية')}
        sub={L('Ce que vous avez vraiment gagné : ventes livrées, coût des produits et coût des retours.', 'What you really earned: delivered sales, product cost and the cost of returns.', 'ما ربحته فعلاً: المبيعات المسلّمة، تكلفة المنتجات وتكلفة المرتجعات.')}
        actions={(
          <>
            <Segmented label={L('Période', 'Range', 'الفترة')} value={range} onChange={setRange} options={RANGES.map((r) => ({ id: r, label: r ? L(`${r} j`, `${r}d`, `${r} يوم`) : L('Tout', 'All', 'الكل') }))} />
            <button type="button" className="ui-btn" onClick={exportCsv}><Download size={15} />{L('Exporter', 'Export', 'تصدير')}</button>
          </>
        )}
      />

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Ventes livrées', 'Delivered sales', 'المبيعات المسلّمة')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(sales)}<small>DZD</small></span></span><span className="ui-kpi-note">{L(`${rows.length} commandes encaissées`, `${rows.length} orders paid`, `${rows.length} طلبية محصّلة`)}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Coût des produits', 'Product cost', 'تكلفة المنتجات')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(cogs)}<small>DZD</small></span></span><span className="ui-kpi-note">{L('prix d\'achat de votre catalogue', 'unit costs from your catalogue', 'أسعار الشراء من كتالوجك')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Coût des retours', 'Cost of returns', 'تكلفة المرتجعات')}</span><span className="ui-kpi-value fi-bad"><span dir="ltr">−{fmt(returnCost)}<small>DZD</small></span></span><span className="ui-kpi-note">{L(`${returned.length} colis : aller et retour`, `${returned.length} parcels: both ways`, `${returned.length} طرود: ذهاباً وإياباً`)}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Bénéfice', 'Profit', 'الربح')}</span><span className={`ui-kpi-value ${profit >= 0 ? 'fi-good' : 'fi-bad'}`}><span dir="ltr">{fmt(profit)}<small>DZD</small></span></span><span className="ui-kpi-note">{L('ventes − produits − retours', 'sales − products − returns', 'المبيعات − المنتجات − المرتجعات')}</span></div>
      </section>

      <div className="ui-grid-2b">
        <Panel flush title={L('Commandes encaissées', 'Paid orders', 'الطلبيات المحصّلة')} sub={L('La livraison est payée par le client, elle n\'entre pas dans la marge.', 'Shipping is paid by the customer and is not part of the margin.', 'التوصيل يدفعه الزبون ولا يدخل في الهامش.')}>
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead><tr>
                <th>{L('Commande', 'Order', 'الطلبية')}</th>
                <th className="is-num">{L('Ventes', 'Sales', 'المبيعات')}</th>
                <th className="is-num">{L('Coût', 'Cost', 'التكلفة')}</th>
                <th className="is-num">{L('Marge', 'Margin', 'الهامش')}</th>
              </tr></thead>
              <tbody>
                {rows.map((o) => (
                  <tr key={o.id} style={{ cursor: 'default' }}>
                    <td><span className="ui-cell"><b className="ui-mono">{o.id}</b><small>{dateShort(o.createdAt, language)} · {o.customerName} · {o.courier}</small></span></td>
                    <td className="is-num"><span dir="ltr">{fmtDZD(o.subtotal)}</span></td>
                    <td className="is-num"><span dir="ltr">{fmtDZD(o.cost)}</span></td>
                    <td className="is-num"><b dir="ltr" className="pd-good">{fmtDZD(o.net)}</b></td>
                  </tr>
                ))}
                {rows.length === 0 && <tr><td colSpan={4} className="fi-none">{L('Aucune commande livrée sur cette période.', 'No delivered orders in this period.', 'لا طلبيات مسلّمة في هذه الفترة.')}</td></tr>}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title={L('Encaissé par transporteur', 'Cash held by couriers', 'المحصّل لدى شركات التوصيل')} sub={L('Montants collectés à la livraison, à reverser sur votre compte.', 'Collected on delivery, to be transferred to your account.', 'المبالغ المحصّلة عند التسليم، تُحوّل إلى حسابك.')}>
          {remit.length ? (
            <BarList items={remit.map(([name, v]) => ({ key: name, label: name, value: v }))} format={(v) => fmtDZD(v)} color={CHART.ok} />
          ) : <p className="fi-none">{L('Rien à reverser.', 'Nothing to transfer.', 'لا شيء للتحويل.')}</p>}
          <div className="fi-note">{L('Les virements arrivent sur votre CCP ou compte CIB sous 3 à 7 jours selon le transporteur.', 'Transfers reach your CCP or CIB account within 3 to 7 days depending on the courier.', 'تصل التحويلات إلى حسابك البريدي أو البنكي خلال 3 إلى 7 أيام حسب شركة التوصيل.')}</div>
        </Panel>
      </div>
    </div>
  );
}
