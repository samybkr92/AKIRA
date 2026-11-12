import React from 'react';
import { Link, useParams, useLocation, useOutletContext } from 'react-router-dom';
import { Check, MessageCircle, Truck, Banknote } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import { fmt, pick } from '../../components/ui/kit';

export default function StorefrontSuccess() {
  const { orders, language } = useAkira();
  const { orderId } = useParams();
  const { state } = useLocation();
  const { slug, status } = useOutletContext();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  // Real shops pass the order along; customers never read other orders back from the server.
  const o = state?.order?.id === orderId ? state.order : status === 'demo' ? orders.find((x) => x.id === orderId) : null;
  const w = o && ALGERIA_WILAYAS.find((x) => x.code === o.wilayaCode);
  const days = w ? Math.ceil(w.avgDays) : 2;

  return (
    <div className="sto-done">
      <span className="sto-done-ic"><Check size={30} strokeWidth={2.5} /></span>
      <h1>{o ? L(`Merci ${o.customerName.split(' ')[0]}, c'est noté.`, `Thank you ${o.customerName.split(' ')[0]}, it's on its way.`, `شكراً ${o.customerName.split(' ')[0]}، تم تسجيل طلبيتك.`) : L('Commande reçue.', 'Order received.', 'تم استلام الطلبية.')}</h1>
      {o && <p className="sto-sub">{L('Commande', 'Order', 'الطلبية')} <b className="ui-mono">{o.id}</b></p>}
      <ol className="sto-steps">
        <li><MessageCircle size={18} /><span><b>{L('Confirmation sur WhatsApp', 'Confirmation on WhatsApp', 'التأكيد على واتساب')}</b><small>{L('Vous recevez un message dans quelques minutes : répondez pour confirmer.', 'You get a message in a few minutes: reply to confirm.', 'ستصلك رسالة خلال دقائق: ردّ للتأكيد.')}</small></span></li>
        <li><Truck size={18} /><span><b>{L(`Livraison en ${days} jour${days > 1 ? 's' : ''} environ`, `Delivery in about ${days} day${days > 1 ? 's' : ''}`, `التوصيل خلال ${days} ${days > 2 ? 'أيام' : 'يوم'} تقريباً`)}</b><small>{o ? `${o.deliveryType === 'Stop-Desk' ? L('Au bureau du livreur', 'At the courier office', 'في مكتب شركة التوصيل') : L('À domicile', 'To your door', 'إلى المنزل')} · ${language === 'ar' && w ? w.ar : o.wilayaName}` : ''}</small></span></li>
        <li><Banknote size={18} /><span><b>{o ? L(`Payez ${fmt(o.total)} DA à la réception`, `Pay ${fmt(o.total)} DA when it arrives`, `ادفع ${fmt(o.total)} دج عند الاستلام`) : L('Payez à la réception', 'Pay when it arrives', 'ادفع عند الاستلام')}</b><small>{L('En espèces, après avoir vérifié le produit.', 'In cash, after checking the product.', 'نقداً، بعد التحقق من المنتج.')}</small></span></li>
      </ol>
      <Link to={`/store/${slug}`} className="sto-btn">{L('Retour à la boutique', 'Back to the store', 'العودة إلى المتجر')}</Link>
    </div>
  );
}
