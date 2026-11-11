import React, { useState } from 'react';
import { Send, Check, ShoppingBag } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Tabs, Empty, fmt, fmtDZD, dateTime, pick } from '../../components/ui/kit';

const STEPS = [
  { id: '30m', delay: ['30 min après', '30 min after', 'بعد 30 دقيقة'], msg: ['Vous avez oublié quelque chose ? Votre panier vous attend, paiement à la livraison.', 'Forgot something? Your cart is waiting, pay on delivery.', 'نسيت شيئاً؟ سلتك في انتظارك، الدفع عند الاستلام.'] },
  { id: '6h', delay: ['6 h après', '6 h after', 'بعد 6 ساعات'], msg: ['Votre commande est réservée jusqu\'à ce soir. Livraison rapide dans votre wilaya.', 'Your order is held for you until tonight. Fast delivery to your wilaya.', 'طلبيتك محجوزة لك حتى المساء. توصيل سريع إلى ولايتك.'] },
  { id: '24h', delay: ['24 h après', '24 h after', 'بعد 24 ساعة'], msg: ['Dernier rappel : vos articles retournent en stock demain.', 'Last reminder: your items go back into stock tomorrow.', 'تذكير أخير: منتجاتك تعود إلى المخزون غداً.'] },
];
const nextStep = (c) => {
  const done = STEPS.findIndex((s) => (c.stage || '').endsWith(s.id));
  return STEPS[Math.min(STEPS.length - 1, done + 1)];
};

export default function AbandonedRecoveryPage() {
  const { abandonedCheckouts, recoveryCampaigns, triggerRecoveryMessage, markCheckoutRecovered, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const [tab, setTab] = useState('open');

  const open = abandonedCheckouts.filter((c) => c.status !== 'recovered');
  const recovered = abandonedCheckouts.filter((c) => c.status === 'recovered');
  const lists = { open, recovered, all: abandonedCheckouts };
  const shown = lists[tab];
  const stats = recoveryCampaigns[0]?.stats || {};
  const recoveredValue = recovered.reduce((s, c) => s + (c.recoveredRevenue || c.cartValue || 0), 0);

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Paniers abandonnés', 'Abandoned carts', 'السلات المتروكة')}
        sub={L('Les clients qui ont rempli le formulaire sans valider. Akira les relance sur WhatsApp en 3 messages.', 'Customers who filled in the form without confirming. Akira follows up on WhatsApp in 3 messages.', 'زبائن ملأوا الاستمارة دون تأكيد. يتابعهم أكيرا على واتساب بثلاث رسائل.')}
      />

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('À relancer', 'To follow up', 'للمتابعة')}</span><span className="ui-kpi-value">{open.length}</span><span className="ui-kpi-note"><span dir="ltr">{fmtDZD(open.reduce((s, c) => s + c.cartValue, 0))}</span> {L('en attente', 'waiting', 'في الانتظار')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Récupérés', 'Recovered', 'مسترجعة')}</span><span className="ui-kpi-value">{recovered.length}</span><span className="ui-kpi-note"><span dir="ltr">{fmtDZD(recoveredValue)}</span></span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Taux de récupération', 'Recovery rate', 'نسبة الاسترجاع')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(stats.conversionRate || 0, 1)} %</span></span><span className="ui-kpi-note">{L('sur 30 jours', 'over 30 days', 'خلال 30 يوماً')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Messages envoyés', 'Messages sent', 'رسائل مرسلة')}</span><span className="ui-kpi-value">{fmt(stats.messagesSent || 0)}</span><span className="ui-kpi-note"><span dir="ltr">{fmt(stats.messagesDelivered || 0)}</span> {L('remis', 'delivered', 'وصلت')}</span></div>
      </section>

      <div className="ui-grid-2">
        <Panel flush>
          <div className="cu-bar">
            <Tabs value={tab} onChange={setTab} items={[
              { id: 'open', label: L('À relancer', 'To follow up', 'للمتابعة'), count: open.length },
              { id: 'recovered', label: L('Récupérés', 'Recovered', 'مسترجعة'), count: recovered.length },
              { id: 'all', label: L('Tous', 'All', 'الكل'), count: abandonedCheckouts.length },
            ]} />
          </div>
          {shown.length === 0 ? <Empty icon={ShoppingBag} title={L('Rien à relancer.', 'Nothing to follow up.', 'لا شيء للمتابعة.')} /> : (
            <div className="ab-list">
              {shown.map((c) => {
                const step = nextStep(c);
                const done = c.status === 'recovered';
                return (
                  <article key={c.id} className={`ab-row${done ? ' is-done' : ''}`}>
                    <div className="ab-who">
                      <span className="ui-cell"><b>{c.customerName}</b><small><span className="ui-mono" dir="ltr">{c.phone}</span> · {c.wilayaCode} {c.wilayaName}</small></span>
                      <b className="ab-val" dir="ltr">{fmtDZD(c.cartValue)}</b>
                    </div>
                    <p className="ab-items">{c.items.map((i) => `${i.qty} × ${i.name}`).join(', ')}</p>
                    <div className="ab-foot">
                      <span className="ab-dots" aria-label={L(`${c.messagesSent} messages envoyés`, `${c.messagesSent} messages sent`, `${c.messagesSent} رسائل`)}>
                        {STEPS.map((s, i) => <i key={s.id} className={i < c.messagesSent ? 'is-on' : ''} />)}
                        <small>{done ? L('Commande créée', 'Order created', 'تم إنشاء الطلبية') + (c.recoveredOrderId ? ` · ${c.recoveredOrderId}` : '') : `${L('Dernier message', 'Last message', 'آخر رسالة')} ${c.lastMessageAt ? dateTime(c.lastMessageAt, language) : '·'}`}</small>
                      </span>
                      {!done && (
                        <span className="ab-actions">
                          <button type="button" className="ui-btn ui-btn--quiet" onClick={() => triggerRecoveryMessage(c.id, step.id)}><Send size={14} />{L('Relancer', 'Send reminder', 'إرسال تذكير')}</button>
                          <button type="button" className="ui-btn" onClick={() => markCheckoutRecovered(c.id)}><Check size={15} />{L('Récupéré', 'Recovered', 'مسترجعة')}</button>
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Panel>

        <Panel title={L('La séquence', 'The sequence', 'التسلسل')} sub={L('Envoyée automatiquement tant que le client n\'a pas commandé.', 'Sent automatically until the customer orders.', 'تُرسل تلقائياً حتى يطلب الزبون.')}>
          <ol className="ab-steps">
            {STEPS.map((s, i) => (
              <li key={s.id}>
                <span className="ab-n">{i + 1}</span>
                <div><b>{s.delay[li]}</b><p>{s.msg[li]}</p></div>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </div>
  );
}
