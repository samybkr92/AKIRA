import React, { useState } from 'react';
import { Send, Check, CheckCheck, MessageCircle } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { PageHeader, Panel, Toggle, fmt, pick } from '../../components/ui/kit';

/** The automatic messages, in the three languages the store sells in. Variables are filled in the preview. */
const TEMPLATES = [
  {
    id: 'confirm',
    name: ['Confirmation de commande', 'Order confirmation', 'تأكيد الطلبية'],
    when: ['Dès qu\'une commande arrive', 'As soon as an order comes in', 'فور وصول الطلبية'],
    text: [
      'Salam {name} 👋 Votre commande {order} chez {store} ({amount}) est prête. Confirmez pour qu\'on l\'expédie aujourd\'hui.',
      'Hi {name} 👋 Your order {order} from {store} ({amount}) is ready. Confirm and we ship it today.',
      'السلام {name} 👋 طلبيتك {order} من {store} ({amount}) جاهزة. أكّد ونشحنها اليوم.',
    ],
    buttons: [['Confirmer', 'Annuler'], ['Confirm', 'Cancel'], ['تأكيد', 'إلغاء']],
    rate: 0.78,
  },
  {
    id: 'shipped',
    name: ['Colis expédié', 'Parcel shipped', 'تم شحن الطرد'],
    when: ['Quand le bordereau est créé', 'When the label is created', 'عند إنشاء البوليصة'],
    text: [
      'Votre colis est parti avec {courier} 🚚 Suivi : {tracking}. Préparez {amount} à la livraison.',
      'Your parcel is on its way with {courier} 🚚 Tracking: {tracking}. Have {amount} ready on delivery.',
      'طردك في الطريق مع {courier} 🚚 رقم التتبع: {tracking}. جهّز {amount} عند الاستلام.',
    ],
    buttons: [['Suivre mon colis'], ['Track my parcel'], ['تتبع طردي']],
    rate: 0.64,
  },
  {
    id: 'desk',
    name: ['Arrivé au stop-desk', 'Ready at the stop-desk', 'وصل إلى المكتب'],
    when: ['Quand le colis arrive en agence', 'When the parcel reaches the agency', 'عند وصول الطرد للوكالة'],
    text: [
      'Salam {name}, votre colis vous attend à l\'agence {courier} de {wilaya} (8h30 - 17h). Montant : {amount}.',
      'Hi {name}, your parcel is waiting at the {courier} agency in {wilaya} (8:30 am - 5 pm). Amount: {amount}.',
      'السلام {name}، طردك ينتظرك في وكالة {courier} بـ{wilaya} (8:30 - 17:00). المبلغ: {amount}.',
    ],
    buttons: [['J\'arrive aujourd\'hui', 'Demain'], ['Coming today', 'Tomorrow'], ['آتي اليوم', 'غداً']],
    rate: 0.71,
  },
];
const fill = (t, L, store = 'DzAir Tech') => t
  .replace('{name}', 'Mohamed')
  .replace('{order}', 'ORD-9849')
  .replace('{store}', store)
  .replace(/\{amount\}/g, '7 250 DA')
  .replace(/\{courier\}/g, 'Yalidine')
  .replace('{tracking}', 'YAL-DZ-991823')
  .replace('{wilaya}', L('Alger', 'Algiers', 'الجزائر'));

export default function WhatsAppPage() {
  const { user, usage, currentPlan, addNotification, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const li = language === 'ar' ? 2 : language === 'en' ? 1 : 0;
  const [sel, setSel] = useState('confirm');
  const [on, setOn] = useState({ confirm: true, shipped: true, desk: true });
  const [testNum, setTestNum] = useState('0550 12 34 89');
  const [sent, setSent] = useState(false);
  const tpl = TEMPLATES.find((t) => t.id === sel);

  const sendTest = (e) => {
    e.preventDefault();
    setSent(true);
    addNotification(L('Message de test envoyé', 'Test message sent', 'تم إرسال رسالة تجريبية'), L(`« ${tpl.name[0]} » envoyé au ${testNum}.`, `"${tpl.name[1]}" sent to ${testNum}.`, `«${tpl.name[2]}» أُرسلت إلى ${testNum}.`), 'success');
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <div className="ui-page">
      <PageHeader
        title="WhatsApp"
        sub={L('Les messages automatiques que vos clients reçoivent, de la confirmation au stop-desk.', 'The automatic messages your customers receive, from confirmation to the stop-desk.', 'الرسائل التلقائية التي يتلقاها زبائنك، من التأكيد إلى المكتب.')}
      />

      <section className="ui-kpis" aria-label={L('Indicateurs', 'Key figures', 'المؤشرات')}>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Messages ce mois', 'Messages this month', 'رسائل هذا الشهر')}</span><span className="ui-kpi-value"><span dir="ltr">{fmt(usage.whatsappUsed)}<small>/ {fmt(currentPlan.whatsappLimit)}</small></span></span><span className="ui-kpi-note">{L('inclus dans votre forfait', 'included in your plan', 'ضمن باقتك')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Réponse à la confirmation', 'Confirmation replies', 'الرد على التأكيد')}</span><span className="ui-kpi-value"><span dir="ltr">78 %</span></span><span className="ui-kpi-note">{L('répondent en moins d\'une heure', 'reply within an hour', 'يردّون خلال ساعة')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Messages actifs', 'Active messages', 'الرسائل المفعّلة')}</span><span className="ui-kpi-value">{Object.values(on).filter(Boolean).length}<small>/ {TEMPLATES.length}</small></span><span className="ui-kpi-note">{L('envoyés automatiquement', 'sent automatically', 'تُرسل تلقائياً')}</span></div>
        <div className="ui-kpi"><span className="ui-kpi-label">{L('Numéro expéditeur', 'Sender number', 'رقم المرسل')}</span><span className="ui-kpi-value wa-num" dir="ltr">+213 550 12 34 89</span><span className="ui-kpi-note"><span className="ui-status is-ok"><i />{L('Vérifié par Meta', 'Verified by Meta', 'موثّق من Meta')}</span></span></div>
      </section>

      <div className="ui-grid-2b">
        <Panel title={L('Messages automatiques', 'Automatic messages', 'الرسائل التلقائية')} sub={L('Cliquez un message pour le voir tel que le client le reçoit.', 'Click a message to see it as the customer gets it.', 'اضغط على رسالة لتراها كما يستقبلها الزبون.')}>
          <div className="wa-list">
            {TEMPLATES.map((t) => (
              <div key={t.id} className={`wa-item${sel === t.id ? ' is-on' : ''}`}>
                <button type="button" className="wa-item-main" onClick={() => setSel(t.id)}>
                  <span className="wa-ic"><MessageCircle size={17} /></span>
                  <span className="ui-cell"><b>{t.name[li]}</b><small>{t.when[li]} · <span dir="ltr">{fmt(t.rate * 100)} %</span> {L('de réponses', 'reply', 'ردود')}</small></span>
                </button>
                <Toggle checked={on[t.id]} onChange={(v) => setOn({ ...on, [t.id]: v })} label={<span className="ui-sr">{t.name[li]}</span>} />
              </div>
            ))}
          </div>
          <form className="wa-test" onSubmit={sendTest}>
            <label className="ui-field">{L('Envoyer un test à', 'Send a test to', 'إرسال تجربة إلى')}<span className="ui-input"><input value={testNum} onChange={(e) => setTestNum(e.target.value)} dir="ltr" /></span></label>
            <button type="submit" className="ui-btn ui-btn--primary">{sent ? <><Check size={15} />{L('Envoyé', 'Sent', 'أُرسلت')}</> : <><Send size={15} />{L('Envoyer', 'Send', 'إرسال')}</>}</button>
          </form>
        </Panel>

        <Panel className="wa-preview-panel">
          <div className="wa-phone" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="wa-top"><span className="wa-avatar">{(user.businessName || 'S').slice(0, 1).toUpperCase()}</span><span className="ui-cell"><b>{user.businessName}</b><small>{L('Compte professionnel', 'Business account', 'حساب تجاري')}</small></span></div>
            <div className="wa-chat">
              <div className="wa-day">{L('Aujourd\'hui', 'Today', 'اليوم')}</div>
              <div className="wa-bubble">
                <p>{fill(tpl.text[li], L, user.businessName)}</p>
                <small dir="ltr">10:24 <CheckCheck size={14} /></small>
              </div>
              <div className="wa-buttons">{tpl.buttons[li].map((b) => <span key={b}>{b}</span>)}</div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
