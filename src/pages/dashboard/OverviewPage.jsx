import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PhoneCall, RotateCcw, Boxes, ShoppingBag, ChevronRight, Download } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { kpis, sliceDays, byWilaya, dailyFromOrders, DAILY, COURIERS } from '../../data/analytics';
import {
  PageHeader, Panel, Segmented, Status, Delta, Sparkline, StackedColumns, BarList, Legend,
  CHART, fmt, fmtDZD, pct, compact, dateShort, dateTime, pick, downloadCSV,
} from '../../components/ui/kit';

const RANGES = [7, 30, 90];

export default function OverviewPage() {
  const { user, orders, products, abandonedCheckouts, language, isLive } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [range, setRange] = useState(30);
  const navigate = useNavigate();

  const daily = useMemo(() => (isLive ? dailyFromOrders(orders) : DAILY), [isLive, orders]);
  const k = useMemo(() => kpis(range, daily), [range, daily]);
  const days = useMemo(() => sliceDays(range, daily), [range, daily]);
  const wilayas = useMemo(() => byWilaya(range, isLive ? orders : undefined).filter((w) => !isLive || w.orders > 0).sort((a, b) => b.orders - a.orders).slice(0, 8), [range, isLive, orders]);

  const tasks = [
    {
      to: '/dashboard/confirmation', icon: PhoneCall,
      n: orders.filter((o) => o.status === 'Pending').length,
      label: L('appels à passer', 'calls to make', 'مكالمات للتأكيد'),
    },
    {
      to: '/dashboard/returns', icon: RotateCcw,
      n: orders.filter((o) => o.status === 'Returned' && !o.returnClosed).length,
      label: L('retours à contrôler', 'returns to inspect', 'مرتجعات للفحص'),
    },
    {
      to: '/dashboard/inventory', icon: Boxes,
      n: (products || []).filter((p) => p.availableStock <= (p.minThreshold || 0)).length,
      label: L('produits sous le seuil', 'products below threshold', 'منتجات تحت الحد'),
    },
    {
      to: '/dashboard/marketing/recovery', icon: ShoppingBag,
      n: (abandonedCheckouts || []).filter((c) => c.status === 'pending_recovery' || c.status === 'uncontacted').length,
      label: L('paniers à relancer', 'carts to follow up', 'سلات للمتابعة'),
    },
  ];

  const series = [
    { key: 'delivered', label: L('Livrées', 'Delivered', 'مُسلّمة'), color: CHART.ok },
    { key: 'transit', label: L('En transit', 'In transit', 'في الطريق'), color: CHART.info },
    { key: 'returned', label: L('Retournées', 'Returned', 'مرتجعة'), color: CHART.bad },
  ];

  const recent = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6);
  const first = days[0]?.date;
  const last = days[days.length - 1]?.date;

  const exportCsv = () => {
    downloadCSV(`akira-activite-${range}j.csv`, [
      ['date', 'commandes', 'livrees', 'en_transit', 'retournees', 'chiffre_affaires_dzd', 'cout_retours_dzd'],
      ...days.map((d) => [d.date, d.orders, d.delivered, d.transit, d.returned, d.revenue, d.returnCost]),
    ]);
  };

  const KPIS = [
    { id: 'revenue', label: L('Chiffre encaissé', 'Cash collected', 'المبالغ المحصّلة'), value: compact(k.revenue.value), unit: 'DZD', delta: <Delta value={k.revenue.delta} />, series: k.revenue.series },
    { id: 'orders', label: L('Commandes', 'Orders', 'الطلبيات'), value: fmt(k.orders.value), delta: <Delta value={k.orders.delta} />, series: k.orders.series },
    { id: 'rate', label: L('Taux de livraison', 'Delivery rate', 'نسبة التسليم'), value: pct(k.rate.value), delta: <Delta value={k.rate.delta} kind="pts" />, series: k.rate.series },
    { id: 'cost', label: L('Coût des retours', 'Cost of returns', 'تكلفة المرتجعات'), value: compact(k.returnCost.value), unit: 'DZD', delta: <Delta value={k.returnCost.delta} inverse />, series: k.returnCost.series },
  ];

  return (
    <div className="ui-page">
      <PageHeader
        title={L(`Bonjour ${user.name.split(' ')[0]}`, `Hello ${user.name.split(' ')[0]}`, `مرحباً ${user.name.split(' ')[0]}`)}
        sub={L(
          `${user.businessName} · du ${dateShort(first, language)} au ${dateShort(last, language)}${isLive ? '' : ' · données de démonstration'}`,
          `${user.businessName} · ${dateShort(first, language)} to ${dateShort(last, language)}${isLive ? '' : ' · demo data'}`,
          `${user.businessName} · من ${dateShort(first, language)} إلى ${dateShort(last, language)}${isLive ? '' : ' · بيانات تجريبية'}`,
        )}
        actions={
          <>
            <Segmented
              label={L('Période', 'Range', 'الفترة')}
              value={range}
              onChange={setRange}
              options={RANGES.map((r) => ({ id: r, label: L(`${r} j`, `${r}d`, `${r} يوم`) }))}
            />
            <button type="button" className="ui-btn" onClick={exportCsv}><Download size={15} />{L('Exporter', 'Export', 'تصدير')}</button>
          </>
        }
      />

      <div className="ui-tasks">
        {tasks.map((t) => {
          const Icon = t.icon;
          return (
            <Link key={t.to} to={t.to} className={`ui-task${t.n > 0 ? ' is-hot' : ''}`}>
              <span className="ui-task-ic"><Icon size={18} /></span>
              <span><b>{t.n}</b><span>{t.label}</span></span>
              <ChevronRight size={16} />
            </Link>
          );
        })}
      </div>

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        {KPIS.map((x) => (
          <div className="ui-kpi" key={x.id}>
            <span className="ui-kpi-label">{x.label}</span>
            <div className="ui-kpi-row">
              <span className="ui-kpi-value">{x.value}{x.unit && <small>{x.unit}</small>}</span>
              {x.delta}
            </div>
            <span className="ui-kpi-note">{L(`vs ${range} jours précédents`, `vs previous ${range} days`, `مقارنة بـ ${range} يوماً السابقة`)}</span>
            <Sparkline data={x.series} />
          </div>
        ))}
      </section>

      <div className="ui-grid-2">
        <Panel
          title={L('Commandes par jour', 'Orders per day', 'الطلبيات يومياً')}
          sub={L('Selon leur statut de livraison', 'By delivery outcome', 'حسب حالة التوصيل')}
          actions={<Legend series={series} />}
        >
          <StackedColumns data={days} series={series} lang={language} height={260} />
        </Panel>

        <Panel
          title={L('Wilayas les plus actives', 'Top wilayas', 'الولايات الأكثر نشاطاً')}
          sub={L('Commandes, et taux de livraison à droite', 'Orders, delivery rate on the right', 'الطلبيات، ونسبة التسليم على اليمين')}
          actions={<Link to="/dashboard/analytics/locations" className="ui-link">{L('Les 69', 'All 69', 'كل الـ69')}<ChevronRight size={14} /></Link>}
        >
          <BarList
            items={wilayas.map((w) => ({
              key: w.code,
              label: `${w.code} ${language === 'ar' ? w.ar : w.name}`,
              value: w.orders,
              aside: pct(w.rate, 0),
              title: `${w.name}: ${w.orders} · ${pct(w.rate)}`,
            }))}
          />
        </Panel>
      </div>

      <div className="ui-grid-2b">
        <Panel
          flush
          title={L('Dernières commandes', 'Latest orders', 'آخر الطلبيات')}
          actions={<Link to="/dashboard/orders" className="ui-link">{L('Toutes', 'All orders', 'الكل')}<ChevronRight size={14} /></Link>}
        >
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>{L('Commande', 'Order', 'الطلبية')}</th>
                  <th>{L('Client', 'Customer', 'الزبون')}</th>
                  <th className="is-num">{L('Montant', 'Amount', 'المبلغ')}</th>
                  <th>{L('Statut', 'Status', 'الحالة')}</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((o) => (
                  <tr key={o.id} onClick={() => navigate(`/dashboard/orders?q=${o.id}`)}>
                    <td><span className="ui-cell"><b className="ui-mono">{o.id}</b><small>{dateTime(o.createdAt, language)}</small></span></td>
                    <td><span className="ui-cell"><b>{o.customerName}</b><small>{o.wilayaCode} {o.wilayaName}</small></span></td>
                    <td className="is-num"><b style={{ color: 'var(--t1)', fontWeight: 600 }}>{fmtDZD(o.total)}</b></td>
                    <td><Status status={o.status} lang={language} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel
          flush
          title={L('Transporteurs', 'Couriers', 'شركات التوصيل')}
          sub={L('Sur les 69 wilayas', 'Across the 69 wilayas', 'على مستوى 69 ولاية')}
          actions={<Link to="/dashboard/couriers" className="ui-link">{L('Gérer', 'Manage', 'إدارة')}<ChevronRight size={14} /></Link>}
        >
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>{L('Transporteur', 'Courier', 'الناقل')}</th>
                  <th className="is-num">{L('Livraison', 'Delivered', 'التسليم')}</th>
                  <th className="is-num">{L('Délai', 'Lead time', 'المدة')}</th>
                  <th className="is-num">{L('Part', 'Share', 'الحصة')}</th>
                </tr>
              </thead>
              <tbody>
                {COURIERS.map((c) => (
                  <tr key={c.id} style={{ cursor: 'default' }}>
                    <td><span className="ui-cell"><b>{c.name}</b><small>{L(`${c.wilayas} wilayas attribuées`, `${c.wilayas} wilayas assigned`, `${c.wilayas} ولاية`)}</small></span></td>
                    <td className="is-num">{pct(c.rate)}</td>
                    <td className="is-num">{L(`${fmt(c.days, 1)} j`, `${fmt(c.days, 1)} d`, `${fmt(c.days, 1)} يوم`)}</td>
                    <td className="is-num">{pct(c.share, 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </div>
  );
}
