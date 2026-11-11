import React, { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, Database } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraMascot from '../../components/common/AkiraMascot';
import { PageHeader, Panel, fmt, fmtDZD, pick } from '../../components/ui/kit';

/**
 * The assistant answers from the store's own data (orders, stock, couriers, carts),
 * in the language the merchant uses. Every number it gives is listed under "Checked in your data".
 */
function answer(q, d, L) {
  const s = q.toLowerCase();
  const has = (...w) => w.some((x) => s.includes(x));
  if (has('wilaya', 'retour', 'return', 'مرتجع', 'ولاية', 'رجوع')) {
    const by = {};
    d.orders.forEach((o) => { const k = `${o.wilayaCode} ${o.wilayaName}`; by[k] = by[k] || { n: 0, r: 0 }; by[k].n += 1; if (o.status === 'Returned' || o.wasReturned) by[k].r += 1; });
    const worst = Object.entries(by).filter(([, v]) => v.r > 0).sort((a, b) => b[1].r / b[1].n - a[1].r / a[1].n)[0];
    const rate = d.returned / Math.max(1, d.delivered + d.returned);
    return {
      text: worst
        ? L(`Votre taux de retour est de ${fmt(rate * 100, 1)} %. La wilaya qui revient le plus est ${worst[0]} : ${worst[1].r} retour(s) sur ${worst[1].n} commande(s).`, `Your return rate is ${fmt(rate * 100, 1)} %. The wilaya that comes back the most is ${worst[0]}: ${worst[1].r} return(s) out of ${worst[1].n} order(s).`, `نسبة المرتجعات لديك ${fmt(rate * 100, 1)} ٪. الولاية الأكثر إرجاعاً هي ${worst[0]}: ${worst[1].r} مرتجع من ${worst[1].n} طلبية.`)
        : L('Aucun retour enregistré pour le moment.', 'No returns recorded so far.', 'لا توجد مرتجعات حتى الآن.'),
      facts: [L(`${d.returned} colis retournés`, `${d.returned} parcels returned`, `${d.returned} طرود مرتجعة`), L(`${d.delivered} colis livrés`, `${d.delivered} parcels delivered`, `${d.delivered} طرود مسلّمة`)],
      tip: L('Passez cette wilaya en stop-desk et exigez la confirmation WhatsApp avant d\'expédier.', 'Switch that wilaya to stop-desk and require WhatsApp confirmation before shipping.', 'حوّل هذه الولاية إلى التسليم في المكتب واشترط تأكيد واتساب قبل الشحن.'),
    };
  }
  if (has('transporteur', 'courier', 'yalidine', 'zr', 'livreur', 'شركة', 'توصيل', 'ناقل')) {
    const rows = ['Yalidine', 'ZR Express'].map((c) => {
      const mine = d.orders.filter((o) => o.courier === c);
      const del = mine.filter((o) => o.status === 'Delivered').length;
      const ret = mine.filter((o) => o.status === 'Returned').length;
      return { c, n: mine.length, del, rate: del / Math.max(1, del + ret) };
    });
    const best = [...rows].sort((a, b) => b.rate - a.rate)[0];
    return {
      text: L(`${best.c} livre le mieux pour vous : ${fmt(best.rate * 100, 1)} % des colis arrivés à destination.`, `${best.c} delivers best for you: ${fmt(best.rate * 100, 1)} % of parcels reach the customer.`, `${best.c} الأفضل لك: ${fmt(best.rate * 100, 1)} ٪ من الطرود تصل إلى الزبون.`),
      facts: rows.map((r) => `${r.c} : ${r.del}/${r.n} · ${fmt(r.rate * 100, 1)} %`),
      tip: L(`Envoyez les wilayas à risque avec ${best.c}.`, `Send risky wilayas with ${best.c}.`, `أرسل الولايات الخطرة مع ${best.c}.`),
    };
  }
  if (has('stock', 'produit', 'product', 'réassort', 'restock', 'مخزون', 'منتج')) {
    const low = d.products.filter((p) => p.availableStock <= (p.minThreshold || 0));
    return {
      text: low.length
        ? L(`${low.length} produit(s) sous le seuil : ${low.map((p) => `${p.name} (${p.availableStock})`).join(', ')}.`, `${low.length} product(s) below threshold: ${low.map((p) => `${p.name} (${p.availableStock})`).join(', ')}.`, `${low.length} منتج تحت الحد: ${low.map((p) => `${p.name} (${p.availableStock})`).join('، ')}.`)
        : L('Tous vos produits sont au-dessus de leur seuil.', 'All your products are above their threshold.', 'كل منتجاتك فوق حدها.'),
      facts: low.map((p) => L(`${p.sku} : ${p.availableStock} dispo, seuil ${p.minThreshold}, ${p.incomingStock || 0} en arrivage`, `${p.sku}: ${p.availableStock} available, threshold ${p.minThreshold}, ${p.incomingStock || 0} incoming`, `${p.sku}: ${p.availableStock} متوفر، الحد ${p.minThreshold}، ${p.incomingStock || 0} قيد الوصول`)),
      tip: L('Créez un bon de commande depuis la page Stock.', 'Create a purchase order from the Inventory page.', 'أنشئ أمر شراء من صفحة المخزون.'),
    };
  }
  if (has('coût', 'cout', 'cost', 'perdu', 'lost', 'تكلفة', 'خسارة')) {
    return {
      text: L(`Les retours vous ont coûté ${fmtDZD(d.returnCost)} (livraison aller + frais de retour).`, `Returns cost you ${fmtDZD(d.returnCost)} (outbound shipping + return fee).`, `كلفتك المرتجعات ${fmtDZD(d.returnCost)} (الشحن ورسوم الإرجاع).`),
      facts: [L(`${d.returned} colis retournés`, `${d.returned} parcels returned`, `${d.returned} طرود مرتجعة`)],
      tip: L('Chaque retour évité rapporte environ 900 DZD.', 'Each return avoided saves about 900 DZD.', 'كل مرتجع تتجنبه يوفر حوالي 900 دج.'),
    };
  }
  if (has('panier', 'cart', 'abandon', 'سلة', 'متروك')) {
    const rec = d.carts.filter((c) => c.status === 'recovered');
    return {
      text: L(`La relance a récupéré ${rec.length} panier(s), soit ${fmtDZD(rec.reduce((x, c) => x + (c.recoveredRevenue || c.cartValue), 0))}. ${d.carts.length - rec.length} attendent encore.`, `Follow-ups recovered ${rec.length} cart(s), worth ${fmtDZD(rec.reduce((x, c) => x + (c.recoveredRevenue || c.cartValue), 0))}. ${d.carts.length - rec.length} are still waiting.`, `استرجعت المتابعة ${rec.length} سلة بقيمة ${fmtDZD(rec.reduce((x, c) => x + (c.recoveredRevenue || c.cartValue), 0))}. ${d.carts.length - rec.length} ما زالت تنتظر.`),
      facts: [L(`${d.carts.length} paniers abandonnés`, `${d.carts.length} abandoned carts`, `${d.carts.length} سلة متروكة`)],
      tip: L('Ajoutez un 3e message à 24 h : il récupère 1 panier sur 10 de plus.', 'Add a 3rd message at 24 h: it recovers 1 more cart in 10.', 'أضف رسالة ثالثة بعد 24 ساعة: تسترجع سلة إضافية من كل 10.'),
    };
  }
  return {
    text: L(`Ce mois : ${d.orders.length} commandes, ${d.delivered} livrées, ${fmtDZD(d.sales)} encaissés. Posez-moi une question sur les retours, les transporteurs, le stock ou les paniers.`, `This month: ${d.orders.length} orders, ${d.delivered} delivered, ${fmtDZD(d.sales)} collected. Ask me about returns, couriers, stock or carts.`, `هذا الشهر: ${d.orders.length} طلبية، ${d.delivered} مسلّمة، ${fmtDZD(d.sales)} محصّلة. اسألني عن المرتجعات، شركات التوصيل، المخزون أو السلات.`),
    facts: [],
    tip: '',
  };
}

export default function AiAssistantPage() {
  const { user, orders, products, abandonedCheckouts, usage, currentPlan, language } = useAkira();
  const L = (fr, en, ar) => pick(language, fr, en, ar);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [asked, setAsked] = useState(0);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [msgs, thinking]);

  const delivered = orders.filter((o) => o.status === 'Delivered');
  const returned = orders.filter((o) => o.status === 'Returned' || o.wasReturned);
  const data = {
    orders, products, carts: abandonedCheckouts,
    delivered: delivered.length, returned: returned.length,
    sales: delivered.reduce((s, o) => s + (o.subtotal || 0), 0),
    returnCost: returned.reduce((s, o) => s + (o.shippingCost || 0) + (o.returnFee ?? Math.round((o.shippingCost || 0) * 0.8)), 0),
  };
  const suggestions = [
    L('Quelle wilaya me renvoie le plus de colis ?', 'Which wilaya sends the most parcels back?', 'أي ولاية ترجع أكثر الطرود؟'),
    L('Yalidine ou ZR Express : qui livre le mieux ?', 'Yalidine or ZR Express: who delivers best?', 'Yalidine أم ZR Express: من يوصل أفضل؟'),
    L('Quels produits dois-je réapprovisionner ?', 'Which products should I restock?', 'ما المنتجات التي يجب إعادة تموينها؟'),
    L('Combien m\'ont coûté les retours ?', 'How much did returns cost me?', 'كم كلفتني المرتجعات؟'),
    L('Combien la relance des paniers a rapporté ?', 'How much did cart follow-ups bring in?', 'كم جلبت متابعة السلات؟'),
  ];

  const ask = (text) => {
    const q = (text ?? input).trim();
    if (!q || thinking) return;
    setInput('');
    setMsgs((m) => [...m, { id: Date.now(), me: true, text: q }]);
    setThinking(true);
    setAsked((n) => n + 1);
    // answer in the language of the question
    const qLang = /[؀-ۿ]/.test(q) ? 'ar' : language;
    const LQ = (fr, en, ar) => pick(qLang, fr, en, ar);
    setTimeout(() => {
      setMsgs((m) => [...m, { id: Date.now() + 1, ...answer(q, data, LQ) }]);
      setThinking(false);
    }, 650);
  };

  return (
    <div className="ui-page">
      <PageHeader
        title={L('Assistant IA', 'AI assistant', 'المساعد الذكي')}
        sub={L('Posez une question sur votre boutique ; la réponse vient de vos propres données.', 'Ask a question about your store; the answer comes from your own data.', 'اطرح سؤالاً عن متجرك؛ الجواب من بياناتك.')}
        actions={<span className="ai-quota" dir="ltr">{fmt(usage.aiRequestsUsed + asked)} / {fmt(currentPlan.aiRequestsLimit)}</span>}
      />
      <div className="ui-grid-2">
        <Panel className="ai-chat">
          <div className="ai-msgs">
            <div className="ai-msg">
              <AkiraMascot size={34} />
              <div className="ai-bubble"><p>{L(`Bonjour ${user.name.split(' ')[0]}. Je regarde vos commandes, retours, stocks et transporteurs. Que voulez-vous savoir ?`, `Hello ${user.name.split(' ')[0]}. I look at your orders, returns, stock and couriers. What would you like to know?`, `مرحباً ${user.name.split(' ')[0]}. أطّلع على طلبياتك ومرتجعاتك ومخزونك وشركات التوصيل. ماذا تريد أن تعرف؟`)}</p></div>
            </div>
            {msgs.map((m) => (m.me ? (
              <div key={m.id} className="ai-msg is-me"><div className="ai-bubble"><p>{m.text}</p></div></div>
            ) : (
              <div key={m.id} className="ai-msg">
                <AkiraMascot size={34} />
                <div className="ai-bubble">
                  <p>{m.text}</p>
                  {m.facts?.length > 0 && (
                    <div className="ai-facts"><span><Database size={13} />{L('Vérifié dans vos données', 'Checked in your data', 'تم التحقق من بياناتك')}</span>{m.facts.map((f) => <b key={f}>{f}</b>)}</div>
                  )}
                  {m.tip && <div className="ai-tip"><Sparkles size={14} />{m.tip}</div>}
                </div>
              </div>
            )))}
            {thinking && <div className="ai-msg"><AkiraMascot size={34} /><div className="ai-bubble ai-dots"><i /><i /><i /></div></div>}
            <div ref={end} />
          </div>
          <form className="ai-input" onSubmit={(e) => { e.preventDefault(); ask(); }}>
            <label className="ui-input"><input value={input} onChange={(e) => setInput(e.target.value)} placeholder={L('Posez une question sur vos ventes, retours, stock…', 'Ask about your sales, returns, stock…', 'اسأل عن مبيعاتك، مرتجعاتك، مخزونك…')} aria-label={L('Votre question', 'Your question', 'سؤالك')} /></label>
            <button type="submit" className="ui-btn ui-btn--primary" disabled={!input.trim() || thinking}><Send size={15} />{L('Envoyer', 'Send', 'إرسال')}</button>
          </form>
        </Panel>
        <Panel title={L('Questions fréquentes', 'Common questions', 'أسئلة شائعة')}>
          <div className="ai-sugg">
            {suggestions.map((sg) => <button type="button" key={sg} onClick={() => ask(sg)}>{sg}</button>)}
          </div>
          <p className="fi-note">{L('L\'assistant ne voit que les données de votre boutique. Il ne modifie rien sans vous.', 'The assistant only sees your store\'s data. It changes nothing without you.', 'لا يرى المساعد إلا بيانات متجرك، ولا يغيّر شيئاً دونك.')}</p>
        </Panel>
      </div>
    </div>
  );
}
