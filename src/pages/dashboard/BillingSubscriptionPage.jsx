import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, FileText, ArrowUpRight, CreditCard, Landmark, ShieldCheck, Loader2, AlertTriangle } from 'lucide-react';
import { api } from '../../lib/api';
import { useAkira } from '../../context/AkiraContext';
import { SUBSCRIPTION_PLANS } from '../../data/mockData';
import AkiraLogo from '../../components/common/AkiraLogo';
import { PageHeader, Panel, Segmented, Drawer, fmt, fmtDZD, pick } from '../../components/ui/kit';

const PLANS = ['starter', 'pro', 'business'];

export default function BillingSubscriptionPage() {
  const { user, setUser, currentPlan, usage, invoices, setInvoices, upgradePlan, language, isLive, refreshLive } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [cycle, setCycle] = useState(user.billingCycle || 'monthly');
  const [target, setTarget] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [method, setMethod] = useState('edahabia');
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');
  const [params, setParams] = useSearchParams();
  const returned = params.get('payment');
  const [check, setCheck] = useState(returned ? { state: 'checking' } : null);

  // Back from Chargily: ask the server until the payment is settled (webhook or direct check).
  useEffect(() => {
    if (!returned || !isLive) return undefined;
    let alive = true;
    let n = 0;
    const tick = async () => {
      n += 1;
      try {
        const r = await api(`pay/${returned}`);
        if (!alive) return;
        if (r.status === 'paid') {
          setCheck({ state: 'paid', planId: r.planId, cycle: r.cycle, amount: r.amount });
          setUser((prev) => ({ ...prev, ...Object.fromEntries(['planId', 'billingCycle', 'isTrialActive', 'trialDaysRemaining', 'trialEndsAt', 'planPaidUntil', 'planActive'].map((k) => [k, r.user[k]])) }));
          if (r.invoice) setInvoices((prev) => [r.invoice, ...prev.filter((i) => i.id !== r.invoice.id)]);
          refreshLive();
          return;
        }
        if (['failed', 'canceled', 'expired'].includes(r.status)) { setCheck({ state: 'failed', status: r.status }); return; }
        if (n >= 16) { setCheck({ state: 'waiting' }); return; }
        setCheck({ state: 'checking' });
        setTimeout(() => { if (alive) tick(); }, 2500);
      } catch {
        if (alive) setCheck({ state: 'waiting' });
      }
    };
    tick();
    return () => { alive = false; };
  }, [returned, isLive]);

  const closeCheck = () => { setCheck(null); params.delete('payment'); params.delete('result'); setParams(params, { replace: true }); };

  const pay = async () => {
    setPaying(true);
    setPayError('');
    try {
      const r = await api('pay/checkout', { method: 'POST', body: { planId: target, cycle, method, locale: language } });
      window.location.assign(r.checkoutUrl);
    } catch (e) {
      setPaying(false);
      setPayError(e.code === 'payments_not_configured'
        ? L('Le paiement en ligne n\'est pas encore activé sur cette plateforme. Réessayez bientôt.', 'Online payment is not switched on yet. Try again soon.', 'الدفع الإلكتروني غير مفعّل بعد. أعد المحاولة قريباً.')
        : L('Chargily n\'a pas répondu. Réessayez dans un instant.', 'Chargily did not answer. Try again in a moment.', 'لم يستجب Chargily. أعد المحاولة بعد قليل.'));
    }
  };
  const paidUntil = user.planPaidUntil && new Date(user.planPaidUntil) > new Date() ? new Date(user.planPaidUntil) : null;
  const longDate = (d) => new Date(d).toLocaleDateString(language === 'ar' ? 'ar-DZ' : language === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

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

      {check && (
        <div className={`bi-check is-${check.state}`} role="status">
          {check.state === 'checking' && <><Loader2 size={18} className="bi-spin" /><span>{L('Vérification du paiement auprès de Chargily…', 'Checking the payment with Chargily…', 'جارٍ التحقق من الدفع لدى Chargily…')}</span></>}
          {check.state === 'paid' && <><Check size={18} /><span>{L(`Paiement reçu : ${fmt(check.amount)} DZD. Votre forfait ${(plans.find((p) => p.id === check.planId) || {}).name || ''} est actif.`, `Payment received: ${fmt(check.amount)} DZD. Your ${(plans.find((p) => p.id === check.planId) || {}).name || ''} plan is active.`, `تم استلام الدفع: ${fmt(check.amount)} دج. باقة ${(plans.find((p) => p.id === check.planId) || {}).name || ''} مفعّلة.`)}</span></>}
          {check.state === 'failed' && <><AlertTriangle size={18} /><span>{L('Le paiement n\'a pas abouti. Aucun montant n\'a été prélevé. Vous pouvez réessayer.', 'The payment did not go through. Nothing was charged. You can try again.', 'لم يكتمل الدفع. لم يُخصم أي مبلغ. يمكنك إعادة المحاولة.')}</span></>}
          {check.state === 'waiting' && <><Loader2 size={18} /><span>{L('Chargily n\'a pas encore confirmé. Le forfait s\'activera tout seul dès la confirmation.', 'Chargily has not confirmed yet. The plan will switch on by itself once it does.', 'لم يؤكد Chargily بعد. ستُفعّل الباقة تلقائياً عند التأكيد.')}</span></>}
          {check.state !== 'checking' && <button type="button" className="ui-btn" onClick={closeCheck}>OK</button>}
        </div>
      )}

      <div className="ui-grid-2b">
        <Panel className="bi-plan">
          <div className="bi-plan-top">
            <div>
              <span className="bi-kicker">{L('Forfait actuel', 'Current plan', 'الباقة الحالية')}</span>
              <h2>{currentPlan.name}</h2>
              {user.isTrialActive && <span className="bi-trial">{L(`Essai gratuit · ${user.trialDaysRemaining} jours restants`, `Free trial · ${user.trialDaysRemaining} days left`, `تجربة مجانية · ${user.trialDaysRemaining} يوماً متبقياً`)}</span>}
              {isLive && paidUntil && <span className="bi-trial is-paid">{L(`Payé jusqu'au ${longDate(paidUntil)}`, `Paid until ${longDate(paidUntil)}`, `مدفوع حتى ${longDate(paidUntil)}`)}</span>}
              {isLive && !paidUntil && !user.isTrialActive && <span className="bi-trial is-late">{L('Essai terminé · choisissez un forfait', 'Trial over · pick a plan', 'انتهت التجربة · اختر باقة')}</span>}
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
              {isLive && current ? (
                <button type="button" className="ui-btn ui-btn--primary" onClick={() => setTarget(p.id)}>
                  <CreditCard size={15} />{paidUntil ? L('Prolonger', 'Extend', 'تمديد') : L('Payer ce forfait', 'Pay for this plan', 'ادفع هذه الباقة')}
                </button>
              ) : (
                <button type="button" className={`ui-btn${current || p.priceMonthly < currentPlan.priceMonthly ? '' : ' ui-btn--primary'}`} disabled={current} onClick={() => setTarget(p.id)}>
                  {current ? L('Forfait actuel', 'Current plan', 'الباقة الحالية') : <><ArrowUpRight size={15} />{L(`Passer à ${p.name}`, `Switch to ${p.name}`, `الانتقال إلى ${p.name}`)}</>}
                </button>
              )}
            </Panel>
          );
        })}
      </section>

      <Drawer
        open={!!targetPlan}
        onClose={() => { if (!paying) { setTarget(null); setPayError(''); } }}
        title={targetPlan ? (targetPlan.id === currentPlan.id ? L(`Payer ${targetPlan.name}`, `Pay for ${targetPlan.name}`, `دفع ${targetPlan.name}`) : L(`Passer à ${targetPlan.name}`, `Switch to ${targetPlan.name}`, `الانتقال إلى ${targetPlan.name}`)) : ''}
        sub={isLive
          ? L('Vous payez sur la page sécurisée de Chargily, puis vous revenez ici. Le forfait s\'active dès la confirmation.', 'You pay on Chargily\'s secure page, then come back here. The plan starts as soon as it is confirmed.', 'تدفع في صفحة Chargily الآمنة ثم تعود إلى هنا. تُفعّل الباقة فور التأكيد.')
          : L('Ceci est la démo : aucun paiement réel. Créez un compte pour payer par Edahabia ou CIB.', 'This is the demo: no real payment. Create an account to pay by Edahabia or CIB.', 'هذا عرض تجريبي: لا دفع حقيقي. أنشئ حساباً للدفع بالذهبية أو CIB.')}
        footer={targetPlan && (isLive ? (
          <button type="button" className="ui-btn ui-btn--primary" onClick={pay} disabled={paying} aria-busy={paying}>
            {paying ? <Loader2 size={15} className="bi-spin" /> : <ShieldCheck size={15} />}
            {paying ? L('Ouverture de Chargily…', 'Opening Chargily…', 'جارٍ فتح Chargily…') : L(`Payer ${fmt(cycle === 'annual' ? targetPlan.priceAnnual : targetPlan.priceMonthly)} DZD`, `Pay ${fmt(cycle === 'annual' ? targetPlan.priceAnnual : targetPlan.priceMonthly)} DZD`, `ادفع ${fmt(cycle === 'annual' ? targetPlan.priceAnnual : targetPlan.priceMonthly)} دج`)}
          </button>
        ) : (
          <>
            <button type="button" className="ui-btn" onClick={() => { upgradePlan(targetPlan.id, cycle); setTarget(null); }}>{L('Simuler (démo)', 'Simulate (demo)', 'محاكاة (عرض)')}</button>
            <Link to="/register" className="ui-btn ui-btn--primary"><Check size={15} />{L('Créer un compte pour payer', 'Create an account to pay', 'أنشئ حساباً للدفع')}</Link>
          </>
        ))}
      >
        {targetPlan && (
          <>
            {isLive && (
              <div className="bi-methods" role="radiogroup" aria-label={L('Moyen de paiement', 'Payment method', 'وسيلة الدفع')}>
                {[
                  ['edahabia', CreditCard, L('Carte Edahabia', 'Edahabia card', 'بطاقة الذهبية'), L('Algérie Poste', 'Algérie Poste', 'بريد الجزائر')],
                  ['cib', Landmark, L('Carte CIB', 'CIB card', 'بطاقة CIB'), L('Toutes les banques', 'Any bank', 'جميع البنوك')],
                ].map(([id, Icon, label, hint]) => (
                  <button key={id} type="button" role="radio" aria-checked={method === id} className={method === id ? 'is-on' : ''} onClick={() => setMethod(id)}>
                    <Icon size={20} /><span><b>{label}</b><small>{hint}</small></span><i />
                  </button>
                ))}
              </div>
            )}
            <div className="ui-lines">
              <div><span>{L('Forfait', 'Plan', 'الباقة')}</span><b>{targetPlan.name}</b></div>
              <div><span>{L('Durée', 'Period', 'المدة')}</span><b>{cycle === 'annual' ? L('12 mois', '12 months', '12 شهراً') : L('1 mois', '1 month', 'شهر واحد')}</b></div>
              <div><span>{L('Paiement', 'Payment', 'الدفع')}</span><b>{isLive ? (method === 'cib' ? 'CIB' : 'Edahabia') : 'Edahabia / CIB'} · Chargily Pay</b></div>
              <div className="is-total"><span>{L('À payer aujourd\'hui', 'Due today', 'المستحق اليوم')}</span><b dir="ltr">{fmtDZD(cycle === 'annual' ? targetPlan.priceAnnual : targetPlan.priceMonthly)}</b></div>
            </div>
            {payError && <p className="bi-error" role="alert"><AlertTriangle size={15} />{payError}</p>}
          </>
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
