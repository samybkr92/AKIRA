/* Words for the landing film: the chapters over the 3D scene, and the text drawn inside the 3D screens. */
const fr = {
  kicker: 'Anti-retour pour le COD algérien',
  heroTitle: ['Livrez les', '69 wilayas.', 'Sans les retours.'],
  heroSub: "Akira note chaque commande, la fait confirmer sur WhatsApp et prépare le bordereau. Avant l'expédition, quand il est encore temps.",
  watch: 'Voir le film',
  scroll: 'Faites défiler',
  chapters: [
    { id: 'score', n: '01', label: 'Score', title: ['Chaque commande,', 'notée.'], text: 'Opérateur, wilaya, liste noire, historique de livraison. Akira donne une note sur 100 avant chaque envoi.' },
    { id: 'confirm', n: '02', label: 'Confirmation', title: ['Confirmée', 'sur WhatsApp.'], text: 'Le message part en darija ou en français. Le client répond 1 et la commande passe en expédition.' },
    { id: 'label', n: '03', label: 'Bordereau', title: ['Le bordereau,', 'déjà imprimé.'], text: 'Yalidine, ZR Express ou Maystro, au tarif de la wilaya. Un clic par commande, ou cinquante en lot.' },
    { id: 'route', n: '04', label: 'Livraison', title: ['69 wilayas.', 'Un seul flux.'], text: "Chaque wilaya garde son transporteur et son délai. Vous suivez chaque colis jusqu'à l'encaissement." },
    { id: 'risk', n: '05', label: 'Anti-retour', title: ['Le retour,', 'bloqué au départ.'], text: "Score trop bas ou numéro sur liste noire : la commande attend un appel au lieu de partir." },
    { id: 'app', n: '06', label: 'Tableau de bord', title: ['Tout votre COD,', 'un seul écran.'], text: 'Commandes, appels, retours et encaissements. En français, en arabe ou en anglais.' },
  ],
  stats: [['69', 'wilayas'], ['1 541', 'communes'], ['3', 'transporteurs']],
  hoverHint: 'Survolez une wilaya',
  courierNames: ['Yalidine', 'ZR Express', 'Maystro'],
  days: 'j',
  tex: {
    newOrder: 'Nouvelle commande', customer: 'Rachid B. · 30 Ouargla · Stop-desk',
    scoreLabel: 'Score anti-retour', ship: 'Expédition directe', scoring: 'Analyse en cours',
    factors: ['Opérateur Djezzy reconnu', 'Wilaya bien desservie', '4 livraisons réussies'],
    confirm: 'Confirmer et expédier',
    chatName: 'Rachid B.', chatSub: 'WhatsApp · via Akira', chatDay: "Aujourd'hui",
    chat: [
      { me: true, t: 'Salam Rachid, votre commande AirFlow Pro (7 250 DA) part demain vers Ouargla.' },
      { me: true, t: 'Répondez 1 pour confirmer, 2 pour annuler.' },
      { me: false, t: '1' },
      { me: true, t: 'Merci, commande confirmée. Retrait au stop-desk Ouargla Centre.' },
    ],
    chatPh: 'Message', cod: 'À encaisser', to: 'Destinataire', desk: 'Stop-desk Ouargla Centre', from: 'Expéditeur : DzAir Tech Store, 16 Alger',
  },
};

const en = {
  kicker: 'Return control for Algerian COD',
  heroTitle: ['Deliver all', '69 wilayas.', 'Without returns.'],
  heroSub: 'Akira scores every order, gets it confirmed on WhatsApp and prepares the label. Before it ships, while there is still time.',
  watch: 'Watch the film',
  scroll: 'Scroll',
  chapters: [
    { id: 'score', n: '01', label: 'Score', title: ['Every order,', 'scored.'], text: 'Carrier, wilaya, blacklist, delivery history. Akira gives a score out of 100 before each shipment.' },
    { id: 'confirm', n: '02', label: 'Confirmation', title: ['Confirmed', 'on WhatsApp.'], text: 'The message goes out in Darija or French. The customer replies 1 and the order moves to shipping.' },
    { id: 'label', n: '03', label: 'Label', title: ['The label,', 'already printed.'], text: "Yalidine, ZR Express or Maystro, at the wilaya's rate. One click per order, or fifty at once." },
    { id: 'route', n: '04', label: 'Delivery', title: ['69 wilayas.', 'One flow.'], text: 'Each wilaya keeps its courier and lead time. You follow every parcel until the cash is collected.' },
    { id: 'risk', n: '05', label: 'Anti-return', title: ['The return,', 'stopped at the start.'], text: 'Score too low or number on the blacklist: the order waits for a call instead of leaving.' },
    { id: 'app', n: '06', label: 'Dashboard', title: ['All your COD,', 'one screen.'], text: 'Orders, calls, returns and cash. In French, Arabic or English.' },
  ],
  stats: [['69', 'wilayas'], ['1,541', 'communes'], ['3', 'couriers']],
  hoverHint: 'Point at a wilaya',
  courierNames: ['Yalidine', 'ZR Express', 'Maystro'],
  days: 'd',
  tex: {
    newOrder: 'New order', customer: 'Rachid B. · 30 Ouargla · Stop-desk',
    scoreLabel: 'Anti-return score', ship: 'Ships directly', scoring: 'Scoring',
    factors: ['Djezzy number recognised', 'Well served wilaya', '4 successful deliveries'],
    confirm: 'Confirm and ship',
    chatName: 'Rachid B.', chatSub: 'WhatsApp · via Akira', chatDay: 'Today',
    chat: [
      { me: true, t: 'Salam Rachid, your AirFlow Pro order (7,250 DA) leaves tomorrow for Ouargla.' },
      { me: true, t: 'Reply 1 to confirm, 2 to cancel.' },
      { me: false, t: '1' },
      { me: true, t: 'Thanks, order confirmed. Pick-up at stop-desk Ouargla Centre.' },
    ],
    chatPh: 'Message', cod: 'To collect', to: 'Recipient', desk: 'Stop-desk Ouargla Centre', from: 'Sender: DzAir Tech Store, 16 Algiers',
  },
};

const ar = {
  kicker: 'مكافحة المرتجعات للدفع عند الاستلام',
  heroTitle: ['وصّل إلى', '69 ولاية.', 'بدون مرتجعات.'],
  heroSub: 'أكيرا يقيّم كل طلبية، ويؤكدها على واتساب، ويجهّز البوليصة. قبل الشحن، حين لا يزال هناك وقت.',
  watch: 'شاهد الفيلم',
  scroll: 'مرّر للأسفل',
  chapters: [
    { id: 'score', n: '01', label: 'التقييم', title: ['كل طلبية،', 'مقيّمة.'], text: 'المتعامل، الولاية، القائمة السوداء، سجل التوصيل. أكيرا يعطي علامة من 100 قبل كل إرسال.' },
    { id: 'confirm', n: '02', label: 'التأكيد', title: ['مؤكدة', 'على واتساب.'], text: 'تنطلق الرسالة بالدارجة أو بالفرنسية. يجيب الزبون بـ 1 فتنتقل الطلبية إلى الشحن.' },
    { id: 'label', n: '03', label: 'البوليصة', title: ['البوليصة،', 'جاهزة للطباعة.'], text: 'يليدين أو ZR Express أو مايسترو، بسعر الولاية. نقرة لكل طلبية، أو خمسون دفعة واحدة.' },
    { id: 'route', n: '04', label: 'التوصيل', title: ['69 ولاية.', 'مسار واحد.'], text: 'كل ولاية تحتفظ بناقلها ومدة توصيلها. تتابع كل طرد حتى تحصيل المال.' },
    { id: 'risk', n: '05', label: 'مكافحة المرتجعات', title: ['المرتجع،', 'يُوقف قبل الانطلاق.'], text: 'تقييم منخفض أو رقم في القائمة السوداء: تنتظر الطلبية مكالمة بدل أن تنطلق.' },
    { id: 'app', n: '06', label: 'لوحة التحكم', title: ['كل تجارتك،', 'في شاشة واحدة.'], text: 'الطلبيات والمكالمات والمرتجعات والتحصيل. بالعربية أو الفرنسية أو الإنجليزية.' },
  ],
  stats: [['69', 'ولاية'], ['1 541', 'بلدية'], ['3', 'ناقلين']],
  hoverHint: 'مرّر على ولاية',
  courierNames: ['يليدين', 'ZR Express', 'مايسترو'],
  days: 'يوم',
  tex: {
    newOrder: 'طلبية جديدة', customer: 'رشيد ب. · 30 ورقلة · مكتب',
    scoreLabel: 'تقييم المرتجعات', ship: 'شحن مباشر', scoring: 'جارٍ التقييم',
    factors: ['رقم جيزي معروف', 'ولاية مخدومة جيداً', '4 توصيلات ناجحة'],
    confirm: 'تأكيد وشحن',
    chatName: 'رشيد ب.', chatSub: 'واتساب · عبر أكيرا', chatDay: 'اليوم',
    chat: [
      { me: true, t: 'السلام رشيد، طلبيتك AirFlow Pro (7 250 دج) تنطلق غداً نحو ورقلة.' },
      { me: true, t: 'أجب بـ 1 للتأكيد، 2 للإلغاء.' },
      { me: false, t: '1' },
      { me: true, t: 'شكراً، تم تأكيد الطلبية. الاستلام من مكتب ورقلة المركز.' },
    ],
    chatPh: 'رسالة', cod: 'المبلغ المستحق', to: 'المستلم', desk: 'مكتب ورقلة المركز', from: 'المرسل: DzAir Tech Store، 16 الجزائر',
  },
};

export const FILM = { fr, en, ar };
export const getFilm = (lang) => FILM[lang] || fr;
