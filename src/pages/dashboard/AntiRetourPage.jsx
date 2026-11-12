import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, ShieldCheck, ChevronRight, PhoneCall } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { getLanding } from '../../data/landingContent';
import { scorePhone } from '../../components/landing/Simulator';
import { kpis, dailyFromOrders } from '../../data/analytics';
import {
  PageHeader, Panel, Segmented, Status, Risk, Toggle, BarList, Empty,
  CHART, fmt, pct, dateShort, pick, riskTier,
} from '../../components/ui/kit';

const KEY = 'akira_ar_settings';
const DEFAULTS = { threshold: 60, autoBlock: true, deskSouth: true, callHome: false };
function loadSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return DEFAULTS; }
}

export default function AntiRetourPage() {
  const { orders, blacklist, addBlacklistPhone, removeBlacklistPhone, language, isLive } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [cfg, setCfg] = useState(loadSettings);
  const set = (patch) => setCfg((prev) => {
    const next = { ...prev, ...patch };
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
    return next;
  });

  const scored = orders.filter((o) => typeof o.antiRetourScore === 'number');
  const avg = scored.length ? scored.reduce((s, o) => s + o.antiRetourScore, 0) / scored.length : 0;
  const open = scored.filter((o) => ['Pending', 'Shipped', 'In Transit'].includes(o.status));
  const needCall = open.filter((o) => o.antiRetourScore < cfg.threshold).sort((a, b) => a.antiRetourScore - b.antiRetourScore);
  const tiers = [
    { key: 'ok', label: L('Fiable (75+)', 'Reliable (75+)', 'موثوق (75+)'), value: scored.filter((o) => riskTier(o.antiRetourScore) === 'ok').length },
    { key: 'warn', label: L('À vérifier (50+)', 'Check (50+)', 'للتحقق (50+)'), value: scored.filter((o) => riskTier(o.antiRetourScore) === 'warn').length },
    { key: 'bad', label: L('Risqué (< 50)', 'Risky (< 50)', 'خطر (< 50)'), value: scored.filter((o) => riskTier(o.antiRetourScore) === 'bad').length },
  ];
  const k30 = useMemo(() => (isLive ? kpis(30, dailyFromOrders(orders, 60)) : kpis(30)), [isLive, orders]);

  /* blacklist form */
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const validPhone = /^0[567]\d{8}$/.test(phone.replace(/\s/g, ''));
  const addEntry = (e) => {
    e.preventDefault();
    if (!validPhone) return;
    addBlacklistPhone(phone, reason.trim() || L('Signalement marchand', 'Reported by merchant', 'بلاغ من التاجر'));
    setPhone('');
    setReason('');
  };

  /* phone tester */
  const copy = getLanding(language).sim;
  const [tPhone, setTPhone] = useState('0661 42 87 15');
  const [tWilaya, setTWilaya] = useState('16');
  const [tMode, setTMode] = useState('home');
  const test = scorePhone(tPhone, tWilaya, tMode, copy.reasons);
  const listed = blacklist.some((b) => b.phone === tPhone.replace(/\D/g, ''));
  const testScore = listed && cfg.autoBlock ? Math.min(test.score, 12) : test.score;

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Anti-retour', 'Anti-return', 'مكافحة المرتجعات')}
        sub={L(
          'Chaque commande reçoit un score avant expédition. Sous votre seuil, elle passe par la file d’appel.',
          'Every order is scored before shipping. Below your threshold, it goes to the call queue.',
          'كل طلبية تحصل على تقييم قبل الشحن. تحت الحد الذي تختاره، تمر بقائمة الاتصال.',
        )}
        actions={<Link to="/dashboard/confirmation" className="ui-btn ui-btn--primary"><PhoneCall size={15} />{L("Ouvrir la file d'appel", 'Open call queue', 'فتح قائمة الاتصال')}</Link>}
      />

      <section className="ui-kpis">
        <div className="ui-kpi">
          <span className="ui-kpi-label">{L('Score moyen', 'Average score', 'متوسط التقييم')}</span>
          <span className="ui-kpi-value">{fmt(avg)}<small>/ 100</small></span>
          <span className="ui-kpi-note">{L(`${scored.length} commandes notées`, `${scored.length} orders scored`, `${scored.length} طلبية مُقيّمة`)}</span>
        </div>
        <div className="ui-kpi">
          <span className="ui-kpi-label">{L('Sous le seuil', 'Below threshold', 'تحت الحد')}</span>
          <span className="ui-kpi-value">{needCall.length}</span>
          <span className="ui-kpi-note">{L(`commandes ouvertes, seuil ${cfg.threshold}`, `open orders, threshold ${cfg.threshold}`, `طلبيات مفتوحة، الحد ${cfg.threshold}`)}</span>
        </div>
        <div className="ui-kpi">
          <span className="ui-kpi-label">{L('Taux de retour, 30 j', 'Return rate, 30d', 'نسبة الإرجاع، 30 يوماً')}</span>
          <span className="ui-kpi-value">{pct(1 - k30.rate.value)}</span>
          <span className="ui-kpi-note">{isLive ? L('30 derniers jours', 'last 30 days', 'آخر 30 يوماً') : L('données de démonstration', 'demo data', 'بيانات تجريبية')}</span>
        </div>
        <div className="ui-kpi">
          <span className="ui-kpi-label">{L('Numéros bloqués', 'Blocked numbers', 'أرقام محظورة')}</span>
          <span className="ui-kpi-value">{blacklist.length}</span>
          <span className="ui-kpi-note">{cfg.autoBlock ? L('blocage automatique actif', 'auto block on', 'الحظر التلقائي مفعّل') : L('blocage automatique coupé', 'auto block off', 'الحظر التلقائي متوقف')}</span>
        </div>
      </section>

      <div className="ui-grid-2">
        <Panel
          flush
          title={L('Commandes à confirmer par appel', 'Orders to confirm by phone', 'طلبيات للتأكيد بالهاتف')}
          sub={L(`Commandes ouvertes avec un score sous ${cfg.threshold}`, `Open orders scoring below ${cfg.threshold}`, `طلبيات مفتوحة بتقييم أقل من ${cfg.threshold}`)}
          actions={<Link to="/dashboard/orders" className="ui-link">{L('Commandes', 'Orders', 'الطلبيات')}<ChevronRight size={14} /></Link>}
        >
          {needCall.length === 0 ? (
            <Empty icon={ShieldCheck} title={L('Rien à risque', 'Nothing at risk', 'لا شيء في خطر')} text={L('Toutes les commandes ouvertes passent votre seuil.', 'Every open order clears your threshold.', 'كل الطلبيات المفتوحة تتجاوز الحد.')} />
          ) : (
            <div className="ui-table-wrap">
              <table className="ui-table">
                <thead>
                  <tr>
                    <th>{L('Commande', 'Order', 'الطلبية')}</th>
                    <th>{L('Client', 'Customer', 'الزبون')}</th>
                    <th>{L('Score', 'Score', 'التقييم')}</th>
                    <th>{L('Statut', 'Status', 'الحالة')}</th>
                  </tr>
                </thead>
                <tbody>
                  {needCall.map((o) => (
                    <tr key={o.id} style={{ cursor: 'default' }}>
                      <td><span className="ui-cell"><b className="ui-mono">{o.id}</b><small>{o.wilayaCode} {o.wilayaName}</small></span></td>
                      <td><span className="ui-cell"><b>{o.customerName}</b><small className="ui-mono" dir="ltr">{o.phone}</small></span></td>
                      <td><Risk score={o.antiRetourScore} /></td>
                      <td><Status status={o.status} lang={language} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title={L('Règles', 'Rules', 'القواعد')} sub={L('Enregistrées sur cet appareil', 'Saved on this device', 'محفوظة على هذا الجهاز')}>
          <label className="ui-field" htmlFor="ar-threshold">
            <span style={{ display: 'flex', justifyContent: 'space-between' }}>
              {L("Seuil d'appel obligatoire", 'Mandatory call threshold', 'حد المكالمة الإلزامية')}
              <b style={{ color: 'var(--t1)', fontVariantNumeric: 'tabular-nums' }}>{cfg.threshold}</b>
            </span>
            <input id="ar-threshold" className="ui-range" type="range" min="30" max="90" step="5" value={cfg.threshold} onChange={(e) => set({ threshold: Number(e.target.value) })} />
            <small>
              {L(
                `${needCall.length} commande(s) ouverte(s) sur ${open.length} passent par la file d'appel.`,
                `${needCall.length} of ${open.length} open orders go to the call queue.`,
                `${needCall.length} من ${open.length} طلبية مفتوحة تمر بقائمة الاتصال.`,
              )}
            </small>
          </label>
          <div style={{ marginTop: 8 }}>
            <Toggle checked={cfg.autoBlock} onChange={(v) => set({ autoBlock: v })} label={L('Bloquer la liste noire', 'Block the blacklist', 'حظر القائمة السوداء')} hint={L('Une commande d’un numéro bloqué est retenue avant expédition.', 'Orders from a blocked number are held before shipping.', 'تُوقف طلبية الرقم المحظور قبل الشحن.')} />
            <Toggle checked={cfg.deskSouth} onChange={(v) => set({ deskSouth: v })} label={L('Stop-desk pour le Sud', 'Stop-desk for the South', 'المكتب لولايات الجنوب')} hint={L('Proposer le stop-desk par défaut aux wilayas du Grand Sud.', 'Offer stop-desk by default to far-south wilayas.', 'اقتراح الاستلام من المكتب افتراضياً لولايات الجنوب.')} />
            <Toggle checked={cfg.callHome} onChange={(v) => set({ callHome: v })} label={L('Appeler toute livraison à domicile', 'Call every home delivery', 'الاتصال بكل توصيل منزلي')} hint={L('Plus sûr, mais plus de travail pour l’équipe.', 'Safer, but more work for the team.', 'أكثر أماناً، لكن عمل أكثر للفريق.')} />
          </div>
          <div style={{ marginTop: 18, paddingTop: 16, boxShadow: 'inset 0 1px 0 var(--hl)' }}>
            <h3 className="ui-sec-title">{L('Répartition des scores', 'Score distribution', 'توزيع التقييمات')}</h3>
            <BarList items={tiers} color={CHART.info} />
          </div>
        </Panel>
      </div>

      <div className="ui-grid-2b">
        <Panel flush title={L('Liste noire', 'Blacklist', 'القائمة السوداء')} sub={L('Numéros refusés à l’expédition', 'Numbers refused for shipping', 'أرقام مرفوضة للشحن')}>
          <form className="ui-toolbar" onSubmit={addEntry}>
            <label className="ui-input" style={{ flex: '0 1 200px' }}>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0550 00 00 00" inputMode="tel" dir="ltr" aria-label={L('Numéro', 'Number', 'الرقم')} />
            </label>
            <label className="ui-input" style={{ flex: '1 1 220px', maxWidth: 'none' }}>
              <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder={L('Motif (facultatif)', 'Reason (optional)', 'السبب (اختياري)')} aria-label={L('Motif', 'Reason', 'السبب')} />
            </label>
            <button type="submit" className="ui-btn ui-btn--primary" disabled={!validPhone}><Plus size={15} />{L('Bloquer', 'Block', 'حظر')}</button>
          </form>
          {blacklist.length === 0 ? (
            <Empty icon={ShieldCheck} title={L('Liste vide', 'Empty list', 'القائمة فارغة')} text={L('Ajoutez un numéro qui refuse ses colis.', 'Add a number that refuses parcels.', 'أضف رقماً يرفض طروده.')} />
          ) : (
            <div className="ui-table-wrap">
              <table className="ui-table">
                <thead>
                  <tr>
                    <th>{L('Numéro', 'Number', 'الرقم')}</th>
                    <th>{L('Motif', 'Reason', 'السبب')}</th>
                    <th>{L('Ajouté le', 'Added', 'تاريخ الإضافة')}</th>
                    <th className="is-tight" />
                  </tr>
                </thead>
                <tbody>
                  {blacklist.map((b) => (
                    <tr key={b.id} style={{ cursor: 'default' }}>
                      <td><b className="ui-mono" dir="ltr" style={{ color: 'var(--t1)' }}>{b.phone}</b></td>
                      <td style={{ whiteSpace: 'normal', lineHeight: 1.4 }}>{b.reason}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>{dateShort(b.date, language)}</td>
                      <td className="is-tight">
                        <button type="button" className="ui-icon-btn" onClick={() => removeBlacklistPhone(b.id)} aria-label={L(`Débloquer ${b.phone}`, `Unblock ${b.phone}`, `إلغاء حظر ${b.phone}`)} title={L('Débloquer', 'Unblock', 'إلغاء الحظر')}>
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title={L('Tester un numéro', 'Test a number', 'اختبار رقم')} sub={L('Le même calcul que pour une vraie commande', 'Same scoring as a real order', 'نفس حساب الطلبية الحقيقية')}>
          <div style={{ display: 'grid', gap: 12 }}>
            <label className="ui-field">
              {copy.phone}
              <span className="ui-input"><input value={tPhone} onChange={(e) => setTPhone(e.target.value)} inputMode="tel" dir="ltr" /></span>
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'end' }}>
              <label className="ui-field">
                {copy.wilaya}
                <select className="ui-select" value={tWilaya} onChange={(e) => setTWilaya(e.target.value)}>
                  {ALGERIA_WILAYAS.map((w) => <option key={w.code} value={w.code}>{w.code} {language === 'ar' ? w.ar : w.name}</option>)}
                </select>
              </label>
              <Segmented value={tMode} onChange={setTMode} label={copy.mode} options={[{ id: 'home', label: copy.home }, { id: 'desk', label: copy.desk }]} />
            </div>
          </div>
          <div style={{ marginTop: 18, paddingTop: 16, boxShadow: 'inset 0 1px 0 var(--hl)', display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <span style={{ fontSize: 13.5, color: 'var(--t2)', fontWeight: 600 }}>
                {testScore < cfg.threshold ? L("Ira dans la file d'appel", 'Goes to the call queue', 'ستذهب لقائمة الاتصال') : L('Expédition directe', 'Ships directly', 'شحن مباشر')}
              </span>
              <Risk score={testScore} />
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8, fontSize: 13.5 }}>
              {(listed && cfg.autoBlock ? [{ k: 'bad', t: copy.reasons.black }, ...test.reasons] : test.reasons).map((r) => (
                <li key={r.t} className={`ui-status is-${r.k === 'mid' ? 'warn' : r.k}`} style={{ fontWeight: 500, color: 'var(--t2)', whiteSpace: 'normal' }}><i />{r.t}</li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
    </div>
  );
}
