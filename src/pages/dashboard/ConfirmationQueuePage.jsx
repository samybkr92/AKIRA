import React, { useMemo, useState } from 'react';
import { Phone, PhoneOff, Check, X, MessageCircle, ShieldAlert, Copy, MapPin, Clock } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';

const MAX_ATTEMPTS = 3;

export default function ConfirmationQueuePage() {
  const { user, orders, updateOrder, addNotification, addBlacklistPhone, language } = useAkira();
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);
  const queue = useMemo(
    () => orders.filter((o) => o.status === 'Pending').sort((a, b) => a.antiRetourScore - b.antiRetourScore),
    [orders]
  );
  const [selectedId, setSelectedId] = useState(null);
  const [copied, setCopied] = useState(false);
  const current = queue.find((o) => o.id === selectedId) || queue[0];

  const doneToday = orders.filter((o) => o.confirmedAt).length;
  const cancelled = orders.filter((o) => o.status === 'Cancelled').length;
  const rate = doneToday + cancelled ? Math.round((doneToday / (doneToday + cancelled)) * 100) : 0;

  const script = current
    ? L(
        `Salam ${current.customerName.split(' ')[0]}, m3ak ${user.businessName}. Commande ta3ek « ${current.items[0].name} » b ${current.total.toLocaleString('fr-FR')} DA, livraison ${current.deliveryType === 'Home' ? 'l dar' : 'stop-desk'} f ${current.commune}. Nconfirmiw ?`,
        `Hello ${current.customerName.split(' ')[0]}, this is ${user.businessName}. Your order "${current.items[0].name}" for ${current.total.toLocaleString()} DZD, ${current.deliveryType === 'Home' ? 'home delivery' : 'stop-desk pickup'} in ${current.commune}. Shall we confirm?`,
        `سلام ${current.customerName.split(' ')[0]}، معاك ${user.businessName}. طلبيتك « ${current.items[0].name} » بـ ${current.total.toLocaleString('fr-FR')} دج، التوصيل ${current.deliveryType === 'Home' ? 'للدار' : 'للمكتب'} في ${current.commune}. نأكدو؟`
      )
    : '';

  const confirm = () => {
    updateOrder(current.id, { status: 'Shipped', confirmedAt: new Date().toISOString(), confirmedBy: 'call' });
    addNotification(L('Commande confirmée', 'Order confirmed', 'تم تأكيد الطلبية'), `${current.id} · ${current.customerName} → ${current.courier}`, 'success');
    setSelectedId(null);
  };
  const noAnswer = () => {
    const n = (current.callAttempts || 0) + 1;
    if (n >= MAX_ATTEMPTS) {
      updateOrder(current.id, { status: 'Cancelled', callAttempts: n, cancelReason: 'unreachable' });
      addNotification(L('Commande annulée', 'Order cancelled', 'تم إلغاء الطلبية'), L(`${current.id} : injoignable après ${MAX_ATTEMPTS} tentatives. Aucun frais de livraison engagé.`, `${current.id}: unreachable after ${MAX_ATTEMPTS} attempts. No shipping fee spent.`, `${current.id}: لا رد بعد ${MAX_ATTEMPTS} محاولات.`), 'warning');
      setSelectedId(null);
    } else {
      updateOrder(current.id, { callAttempts: n, lastAttemptAt: new Date().toISOString() });
    }
  };
  const cancel = (blacklist) => {
    updateOrder(current.id, { status: 'Cancelled', cancelReason: blacklist ? 'fraud' : 'customer' });
    if (blacklist) addBlacklistPhone(current.phone, L('Signalé depuis la file d\'appel', 'Flagged from call queue', 'بلاغ من قائمة الاتصال'));
    else addNotification(L('Commande annulée', 'Order cancelled', 'تم إلغاء الطلبية'), `${current.id} · ${current.customerName}`, 'info');
    setSelectedId(null);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(script); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard unavailable */ }
  };

  const tone = (s) => (s >= 75 ? 'ok' : s >= 50 ? 'mid' : 'bad');

  return (
    <div className="pg">
      <header className="pg-head">
        <div>
          <span className="ak-kicker">{L('Confirmation avant expédition', 'Confirm before shipping', 'التأكيد قبل الشحن')}</span>
          <h1>{L("File d'appel", 'Call queue', 'قائمة الاتصال')}</h1>
          <p>{L('Les commandes à risque passent ici avant de partir chez le transporteur. Les moins fiables en premier.', 'Risky orders stop here before reaching the courier. Least reliable first.', 'الطلبيات الخطرة تمر من هنا قبل الموزع. الأقل موثوقية أولاً.')}</p>
        </div>
      </header>

      <section className="pg-kpis">
        <div className="pg-kpi is-hot"><span>{L('À appeler', 'To call', 'للاتصال')}</span><b>{queue.length}</b></div>
        <div className="pg-kpi"><span>{L('Confirmées', 'Confirmed', 'مؤكدة')}</span><b>{doneToday}</b></div>
        <div className="pg-kpi"><span>{L('Annulées avant envoi', 'Cancelled pre-ship', 'ملغاة قبل الشحن')}</span><b>{cancelled}</b></div>
        <div className="pg-kpi"><span>{L('Taux de confirmation', 'Confirmation rate', 'نسبة التأكيد')}</span><b>{rate}<i>%</i></b></div>
      </section>

      {queue.length === 0 ? (
        <section className="pg-card pg-empty">
          <Check size={30} />
          <h2>{L('File vide. Tout est confirmé.', 'Queue empty. Everything is confirmed.', 'القائمة فارغة. كل شيء مؤكد.')}</h2>
          <p>{L('Les nouvelles commandes de votre boutique apparaîtront ici.', 'New storefront orders will appear here.', 'الطلبيات الجديدة ستظهر هنا.')}</p>
        </section>
      ) : (
        <section className="pg-split">
          <div className="pg-card pg-list">
            {queue.map((o) => (
              <button type="button" key={o.id} className={`pg-row${current.id === o.id ? ' is-on' : ''}`} onClick={() => setSelectedId(o.id)}>
                <span className={`pg-score is-${tone(o.antiRetourScore)}`}>{o.antiRetourScore}</span>
                <span className="pg-row-main">
                  <b>{o.customerName}</b>
                  <small>{o.id} · {o.wilayaName} · {o.total.toLocaleString('fr-FR')} DZD</small>
                </span>
                <span className="pg-dots">{Array.from({ length: MAX_ATTEMPTS }).map((_, i) => <i key={i} className={i < (o.callAttempts || 0) ? 'is-on' : ''} />)}</span>
              </button>
            ))}
          </div>

          <div className="pg-card pg-detail" key={current.id}>
            <div className="pg-detail-top">
              <div>
                <small>{current.id} · {current.courier} · {current.deliveryType}</small>
                <h2>{current.customerName}</h2>
              </div>
              <span className={`pg-score pg-score--lg is-${tone(current.antiRetourScore)}`}>{current.antiRetourScore}<i>/100</i></span>
            </div>

            <a className="pg-phone" href={`tel:${current.phone}`} dir="ltr"><Phone size={20} />{current.phone.replace(/(\d{4})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4')}</a>

            <div className="pg-facts">
              <span><MapPin size={14} />{current.commune}, {current.wilayaName} - {current.address}</span>
              <span><Clock size={14} />{L('Tentatives', 'Attempts', 'المحاولات')} : {current.callAttempts || 0} / {MAX_ATTEMPTS}</span>
              <span>{current.items.map((i) => `${i.qty} × ${i.name}`).join(', ')} - <b>{current.total.toLocaleString('fr-FR')} DZD</b></span>
            </div>

            <div className="pg-script">
              <div><span>{L('Script', 'Script', 'النص')}</span><button type="button" onClick={copy}><Copy size={13} />{copied ? L('Copié', 'Copied', 'تم النسخ') : L('Copier', 'Copy', 'نسخ')}</button></div>
              <p>{script}</p>
            </div>

            <div className="pg-actions">
              <button type="button" className="ak-btn" onClick={confirm}><Check size={17} />{L('Confirmer et expédier', 'Confirm & ship', 'تأكيد وشحن')}</button>
              <button type="button" className="ak-btn ak-btn--ghost" onClick={noAnswer}><PhoneOff size={16} />{L('Pas de réponse', 'No answer', 'لا رد')}</button>
              <a className="ak-btn ak-btn--ghost" target="_blank" rel="noreferrer" href={`https://wa.me/213${current.phone.slice(1)}?text=${encodeURIComponent(script)}`}><MessageCircle size={16} />WhatsApp</a>
              <button type="button" className="pg-link" onClick={() => cancel(false)}><X size={14} />{L('Annuler la commande', 'Cancel order', 'إلغاء الطلبية')}</button>
              <button type="button" className="pg-link is-bad" onClick={() => cancel(true)}><ShieldAlert size={14} />{L('Annuler + liste noire', 'Cancel + blacklist', 'إلغاء + قائمة سوداء')}</button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
