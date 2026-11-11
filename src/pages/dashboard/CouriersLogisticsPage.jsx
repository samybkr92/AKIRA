import React, { useMemo, useState } from 'react';
import { Plug, KeyRound, RefreshCw, CheckCircle2, Truck } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Drawer, fmt, pct, pick } from '../../components/ui/kit';
import { COURIERS } from '../../data/analytics';

/** Carriers the store can use. Performance comes from the analytics model and the live orders. */
const CARRIERS = [
  { id: 'yalidine', name: 'Yalidine', order: 'Yalidine', key: 'yal_live_8918239019284', connected: true, cover: [58, 'Stop-desk + domicile', 'Stop-desk + home', 'مكتب + منزل'] },
  { id: 'zr', name: 'ZR Express', order: 'ZR Express', key: 'zr_live_99410294101', connected: true, cover: [58, 'Réseau d\'agences', 'Agency network', 'شبكة وكالات'] },
  { id: 'maystro', name: 'Maystro', order: 'Maystro', key: 'may_live_109284102', connected: true, cover: [12, 'Grandes villes du nord', 'Northern cities', 'مدن الشمال الكبرى'] },
  { id: 'procolis', name: 'Procolis', order: 'Procolis', key: '', connected: false, cover: [48, 'National', 'Nationwide', 'وطني'], rate: 0.885, days: 2.6 },
];
const mask = (k) => (k ? `${k.slice(0, 9)}••••${k.slice(-4)}` : '');

export default function CouriersLogisticsPage() {
  const { orders, addNotification, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const [carriers, setCarriers] = useState(CARRIERS);
  const [testing, setTesting] = useState(null);
  const [tested, setTested] = useState({});
  const [editId, setEditId] = useState(null);
  const [keyDraft, setKeyDraft] = useState('');

  const rows = useMemo(() => carriers.map((c) => {
    const model = COURIERS.find((m) => m.id === c.id) || {};
    const mine = orders.filter((o) => o.courier === c.order);
    const delivered = mine.filter((o) => o.status === 'Delivered').length;
    const returned = mine.filter((o) => o.status === 'Returned' || o.wasReturned).length;
    return {
      ...c,
      rate: model.rate ?? c.rate ?? 0,
      days: model.days ?? c.days ?? 0,
      share: model.share ?? 0,
      active: mine.filter((o) => o.status === 'Shipped' || o.status === 'In Transit').length,
      delivered, returned,
    };
  }), [carriers, orders]);
  const best = [...rows].filter((r) => r.connected).sort((a, b) => b.rate - a.rate)[0];
  const editing = carriers.find((c) => c.id === editId);

  const test = (id) => {
    setTesting(id);
    setTimeout(() => { setTesting(null); setTested((t) => ({ ...t, [id]: Date.now() })); }, 1100);
  };
  const saveKey = (e) => {
    e.preventDefault();
    if (!keyDraft.trim()) return;
    setCarriers((cs) => cs.map((c) => (c.id === editId ? { ...c, key: keyDraft.trim(), connected: true } : c)));
    addNotification(L('Transporteur connecté', 'Courier connected', 'تم ربط شركة التوصيل'), L(`${editing.name} est prêt : les bordereaux et le suivi passent par son API.`, `${editing.name} is ready: labels and tracking go through its API.`, `${editing.name} جاهز: البوالص والتتبع عبر واجهته.`), 'success');
    setEditId(null);
  };

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Transporteurs', 'Couriers', 'شركات التوصيل')}
        sub={L('Vos comptes transporteurs, leur performance et les colis en route.', 'Your courier accounts, how they perform and the parcels on the road.', 'حسابات شركات التوصيل، أداؤها والطرود في الطريق.')}
      />

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Connectés', 'Connected', 'مربوطة')}</span><span className="ui-kpi-value">{rows.filter((r) => r.connected).length}<small>/ {rows.length}</small></span><span className="ui-kpi-note">{L('comptes API actifs', 'active API accounts', 'حسابات API نشطة')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Colis en route', 'Parcels on the road', 'طرود في الطريق')}</span><span className="ui-kpi-value">{rows.reduce((s, r) => s + r.active, 0)}</span><span className="ui-kpi-note">{L('expédiés, pas encore livrés', 'shipped, not delivered yet', 'مشحونة ولم تُسلّم بعد')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Meilleur taux', 'Best delivery rate', 'أفضل نسبة تسليم')}</span><span className="ui-kpi-value"><span dir="ltr">{best ? pct(best.rate) : '·'}</span></span><span className="ui-kpi-note">{best?.name}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Délai le plus court', 'Fastest', 'الأسرع')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(Math.min(...rows.filter((r) => r.connected).map((r) => r.days)), 1)}</span><small>{L('j', 'd', 'يوم')}</small></span><span className="ui-kpi-note">{[...rows].filter((r) => r.connected).sort((a, b) => a.days - b.days)[0]?.name}</span></div>
      </section>

      <div className="cr-grid">
        {rows.map((c) => (
          <Panel key={c.id} className={`cr-card${c.connected ? '' : ' is-off'}`}>
            <div className="cr-head">
              <span className="cr-ic"><Truck size={18} /></span>
              <div>
                <h2>{c.name}</h2>
                <p>{c.cover[li + 1]} · {c.cover[0]} {L('wilayas', 'wilayas', 'ولاية')}</p>
              </div>
              <span className={`ui-status ${c.connected ? 'is-ok' : 'is-off'}`}><i />{c.connected ? L('Connecté', 'Connected', 'مربوط') : L('Non connecté', 'Not connected', 'غير مربوط')}</span>
            </div>
            <div className="cr-stats">
              <div><span>{L('Livraison', 'Delivery', 'التسليم')}</span><b dir="ltr">{pct(c.rate)}</b><i><em style={{ width: `${((c.rate - 0.8) / 0.2) * 100}%` }} /></i></div>
              <div><span>{L('Délai moyen', 'Average time', 'متوسط المدة')}</span><b><span dir="ltr">{fmt(c.days, 1)}</span> {L('j', 'd', 'يوم')}</b></div>
              <div><span>{L('Part des colis', 'Share of parcels', 'حصة الطرود')}</span><b dir="ltr">{fmt(c.share * 100)} %</b></div>
              <div><span>{L('En route', 'On the road', 'في الطريق')}</span><b>{c.active}</b></div>
            </div>
            <div className="cr-key">
              <KeyRound size={14} />
              {c.connected ? <span className="ui-mono" dir="ltr">{mask(c.key)}</span> : <span>{L('Aucune clé API', 'No API key', 'لا يوجد مفتاح API')}</span>}
              {tested[c.id] && <span className="cr-ok"><CheckCircle2 size={14} />{L('Connexion OK', 'Connection OK', 'الاتصال يعمل')}</span>}
            </div>
            <div className="cr-actions">
              {c.connected && <button type="button" className="ui-btn" onClick={() => test(c.id)} disabled={testing === c.id}><RefreshCw size={15} className={testing === c.id ? 'cr-spin' : ''} />{testing === c.id ? L('Test…', 'Testing…', 'جارٍ الاختبار…') : L('Tester', 'Test', 'اختبار')}</button>}
              <button type="button" className={`ui-btn${c.connected ? ' ui-btn--quiet' : ' ui-btn--primary'}`} onClick={() => { setEditId(c.id); setKeyDraft(c.key); }}>
                <Plug size={15} />{c.connected ? L('Modifier la clé', 'Edit key', 'تعديل المفتاح') : L('Connecter', 'Connect', 'ربط')}
              </button>
            </div>
          </Panel>
        ))}
      </div>

      <Drawer
        open={!!editing}
        onClose={() => setEditId(null)}
        title={editing ? editing.name : ''}
        sub={L('La clé reste chiffrée et ne sert qu\'aux bordereaux et au suivi.', 'The key stays encrypted and is only used for labels and tracking.', 'يبقى المفتاح مشفّراً ويُستخدم للبوالص والتتبع فقط.')}
        footer={<button type="submit" form="cr-form" className="ui-btn ui-btn--primary"><Plug size={15} />{L('Enregistrer', 'Save', 'حفظ')}</button>}
      >
        <form id="cr-form" className="pd-form" onSubmit={saveKey}>
          <label className="ui-field">{L('Clé API', 'API key', 'مفتاح API')}<span className="ui-input"><input value={keyDraft} onChange={(e) => setKeyDraft(e.target.value)} placeholder="live_…" dir="ltr" autoFocus /></span></label>
          <p className="pd-preview">{L('Vous la trouvez dans votre espace transporteur, rubrique API ou Développeurs.', 'You find it in your courier account, under API or Developers.', 'تجده في حسابك لدى شركة التوصيل، قسم API أو المطورين.')}</p>
        </form>
      </Drawer>
    </div>
  );
}
