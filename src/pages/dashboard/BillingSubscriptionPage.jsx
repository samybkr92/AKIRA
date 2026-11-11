import React, { useState } from 'react';
import { Check, FileText, ArrowUpRight } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import AkiraLogo from '../../components/common/AkiraLogo';
import { PageHeader, Panel, Segmented, Drawer, fmt, fmtDZD, pick } from '../../components/ui/kit';

const PLANS = ['starter', 'pro', 'business'];

export default function BillingSubscriptionPage() {
  const { user, currentPlan, usage, invoices, upgradePlan, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [cycle, setCycle] = useState(user.billingCycle || 'monthly');
  const [target, setTarget] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const monthly = (p) => (cycle === 'annual' ? Math.round(p.priceAnnual / 12) : p.priceMonthly);
  const meters = [
    { id: 'orders', label: L('Commandes COD', 'COD orders', 'طلبيات COD'), used: usage.ordersUsed, max: currentPlan.orderLimit },
    { id: 'wa', label: L('Messages WhatsApp', 'WhatsApp messages', 'رسائل واتساب'), used: usage.whatsappUsed, max: currentPlan.whatsappLimit },
    { id: 'ai', label: L('Questions à l\'assistant', 'Assistant questions', 'أسئلة المساعد'), used: usage.aiRequestsUsed, max: currentPlan.aiRequestsLimit },
  ];
  const plans = SUBSCRIPTION_PLANS.filter((p) => PLANS.includes(p.id));
  const targetPlan = plans.find((p) => p.id === target);
  const statusLabel = (s) => (s === 'Paid' ? L('Payée', 'Paid', 'مدفوعة') : s);

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Abonnement', 'Billing', 'الاشتراك')}
        sub={L('Votre forfait, ce que vous consommez ce mois-ci et vos factures.', 'Your plan, what you use this month and your invoices.', 'باقتك، استهلاكك هذا الشهر وفواتيرك.')}
        actions={<Segmented label={L('Facturation', 'Billing cycle', 'دورة الفوترة')} value={cycle} onChange={setCycle} options={[{ id: 'monthly', label: L('Mensuel', 'Monthly', 'شهري') }, { id: 'annual', label: L('Annuel −20 %', 'Yearly −20%', 'سنوي −20٪') }]} />}
      />

      <div className="ui-grid-2b">
        <Panel className="bi-plan">
          <div className="bi-plan-top">
            <div>
              <span className="bi-kicker">{L('Forfait actuel', 'Current plan', 'الباقة الحالية')}</span>
              <h2>{currentPlan.name}</h2>
              {user.isTrialActive && <span className="bi-trial">{L(`Essai gratuit · ${user.trialDaysRemaining} jours restants`, `Free trial · ${user.trialDaysRemaining} days left`, `تجربة مجانية · ${user.trialDaysRemaining} يوماً متبقياً`)}</span>}
            </div>
            <div className="bi-price"><b dir="ltr">{fmt(monthly(currentPlan))}</b><span>DZD / {L('mois', 'month', 'شهر')}</span></div>
          </div>
          <div className="bi-meters">
            {meters.map((m) => {
              const k = Math.min(1, m.used / (m.max || 1));
              return (
                <div key={m.id} className={k > 0.85 ? 'is-hot' : ''}>
                  <div><span>{m.label}</span><b dir="ltr">{fmt(m.used)} / {fmt(m.max)}</b></div>
                  <i><em style={{ width: `${k * 100}%` }} /></i>
                </div>
              );
            })}
          </div>
          <p className="bi-pay">{L('Paiement par Edahabia ou CIB via Chargily Pay. Les compteurs repartent à zéro le 1er de chaque mois.', 'Paid by Edahabia or CIB through Chargily Pay. Counters reset on the 1st of each month.', 'الدفع بالذهبية أو CIB عبر Chargily Pay. تُصفّر العدادات في الأول من كل شهر.')}</p>
        </Panel>

        <Panel flush title={L('Factures', 'Invoices', 'الفواتير')}>
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead><tr><th>{L('Facture', 'Invoice', 'الفاتورة')}</th><th className="is-num">{L('Montant', 'Amount', 'المبلغ')}</th><th>{L('Statut', 'Status', 'الحالة')}</th></tr></thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} onClick={() => setReceipt(inv)}>
                    <td><span className="ui-cell"><b className="ui-mono">{inv.id}</b><small>{inv.date} · {inv.plan.replace(' Plan', '')}</small></span></td>
                    <td className="is-num"><span dir="ltr">{fmtDZD(inv.amountDZD)}</span></td>
                    <td><span className="ui-status is-ok"><i />{statusLabel(inv.status)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <section className="bi-plans">
        {plans.map((p) => {
          const current = p.id === currentPlan.id;
          return (
            <Panel key={p.id} className={`bi-card${current ? ' is-current' : ''}`}>
              <div className="bi-card-top">
                <h3>{p.name}</h3>
                {current && <span className="bi-badge">{L('Actuel', 'Current', 'الحالية')}</span>}
              </div>
              <div className="bi-price"><b dir="ltr">{fmt(monthly(p))}</b><span>DZD / {L('mois', 'month', 'شهر')}</span></div>
              <ul>
                <li><Check size={15} /><span dir="auto">{fmt(p.orderLimit)} {L('commandes / mois', 'orders / month', 'طلبية / شهر')}</span></li>
                <li><Check size={15} /><span>{fmt(p.whatsappLimit)} {L('messages WhatsApp', 'WhatsApp messages', 'رسالة واتساب')}</span></li>
                <li><Check size={15} /><span>{fmt(p.aiRequestsLimit)} {L('questions à l\'assistant', 'assistant questions', 'سؤال للمساعد')}</span></li>
                <li><Check size={15} /><span>{p.teamMembersLimit} {p.teamMembersLimit > 1 ? L('membres d\'équipe', 'team members', 'أعضاء فريق') : L('utilisateur', 'user', 'مستخدم')}</span></li>
                {p.id !== 'starter' && <li><Check size={15} /><span>{L('Score anti-retour et confirmation WhatsApp', 'Anti-return score and WhatsApp confirmation', 'تقييم المرتجعات وتأكيد واتساب')}</span></li>}
              </ul>
              <button type="button" className={`ui-btn${current || p.priceMonthly < currentPlan.priceMonthly ? '' : ' ui-btn--primary'}`} disabled={current} onClick={() => setTarget(p.id)}>
                {current ? L('Forfait actuel', 'Current plan', 'الباقة الحالية') : <><ArrowUpRight size={15} />{L(`Passer à ${p.name}`, `Switch to ${p.name}`, `الانتقال إلى ${p.name}`)}</>}
              </button>
            </Panel>
          );
        })}
      </section>

      <Drawer
        open={!!targetPlan}
        onClose={() => setTarget(null)}
        title={targetPlan ? L(`Passer à ${targetPlan.name}`, `Switch to ${targetPlan.name}`, `الانتقال إلى ${targetPlan.name}`) : ''}
        sub={L('Le changement est immédiat, la facture arrive dans la liste.', 'The change is immediate; the invoice appears in your list.', 'التغيير فوري وتظهر الفاتورة في القائمة.')}
        footer={targetPlan && <button type="button" className="ui-btn ui-btn--primary" onClick={() => { upgradePlan(targetPlan.id, cycle); setTarget(null); }}><Check size={15} />{L('Confirmer et payer', 'Confirm and pay', 'تأكيد والدفع')}</button>}
      >
        {targetPlan && (
          <div className="ui-lines">
            <div><span>{L('Forfait', 'Plan', 'الباقة')}</span><b>{targetPlan.name}</b></div>
            <div><span>{L('Facturation', 'Billing', 'الفوترة')}</span><b>{cycle === 'annual' ? L('Annuelle', 'Yearly', 'سنوية') : L('Mensuelle', 'Monthly', 'شهرية')}</b></div>
            <div><span>{L('Paiement', 'Payment', 'الدفع')}</span><b>Edahabia / CIB</b></div>
            <div className="is-total"><span>{L('À payer aujourd\'hui', 'Due today', 'المستحق اليوم')}</span><b dir="ltr">{fmtDZD(cycle === 'annual' ? targetPlan.priceAnnual : targetPlan.priceMonthly)}</b></div>
          </div>
        )}
      </Drawer>

      <Drawer
        open={!!receipt}
        onClose={() => setReceipt(null)}
        title={receipt ? receipt.id : ''}
        sub={receipt ? receipt.date : ''}
        footer={receipt && <button type="button" className="ui-btn" onClick={() => window.print()}><FileText size={15} />{L('Imprimer', 'Print', 'طباعة')}</button>}
      >
        {receipt && (
          <div className="bi-receipt">
            <AkiraLogo size={26} />
            <div className="ui-lines">
              <div><span>{L('Forfait', 'Plan', 'الباقة')}</span><b>{receipt.plan}</b></div>
              <div><span>{L('Moyen de paiement', 'Payment method', 'وسيلة الدفع')}</span><b>{receipt.paymentMethod}</b></div>
              <div><span>{L('Transaction', 'Transaction', 'المعاملة')}</span><b className="ui-mono">{receipt.transactionId}</b></div>
              <div className="is-total"><span>{L('Montant payé', 'Amount paid', 'المبلغ المدفوع')}</span><b dir="ltr">{fmtDZD(receipt.amountDZD)}</b></div>
            </div>
            <p className="pd-preview">{L('Akira Commerce Technologies · Alger, Algérie', 'Akira Commerce Technologies · Algiers, Algeria', 'Akira Commerce Technologies · الجزائر العاصمة')}</p>
          </div>
        )}
      </Drawer>
    </div>
  );
}
