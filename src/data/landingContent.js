// Landing copy in three languages. Rules followed here (design-taste-frontend + ux-copy):
// headline <= 8 words, supporting line <= 25 words, one label per CTA intent, no em-dashes,
// no invented performance stats.

const fr = {
  cta: { start: 'Essayer gratuitement', demo: 'Voir la démo', contact: 'Nous contacter', plans: 'Voir tous les tarifs' },
  hero: {
    title: ['Livrez les 58 wilayas.', 'Sans les retours.'],
    sub: "Akira note chaque commande, fait confirmer le client sur WhatsApp et choisit le bon transporteur, avant l'expédition.",
  },
  beats: [
    { t: 'Chaque commande reçoit une note.', d: "Numéro, adresse, historique, wilaya. Les commandes à risque s'arrêtent ici, pas chez le livreur." },
    { t: 'Le client confirme sur WhatsApp.', d: "Un message en darija, une réponse, une adresse corrigée. Sans réponse, la commande passe à votre équipe d'appel." },
    { t: 'À chaque wilaya, son transporteur.', d: 'Yalidine, ZR Express ou Maystro : le colis part avec celui qui livre le mieux là-bas.' },
  ],
  statement: "Un colis refusé se paie deux fois : l'aller, puis le retour. Akira agit avant l'expédition, quand il est encore temps de confirmer, corriger ou annuler.",
  tourTitle: 'Ce que vous voyez chaque matin.',
  tour: [
    { t: 'Le risque, avant le bordereau', d: 'Chaque commande est notée sur 100. Vous fixez le seuil, la liste noire bloque les numéros déjà signalés.', img: 'antiretour', to: '/dashboard/antiretour' },
    { t: "Une file d'appel qui se vide", d: 'Les commandes à confirmer arrivent triées par risque, avec le script en darija et le compteur de tentatives.', img: 'confirmation', to: '/dashboard/confirmation' },
    { t: 'Les retours ne se perdent plus', d: 'Motif, coût réel, remise en stock ou seconde tentative : chaque colis revenu est traité.', img: 'returns', to: '/dashboard/returns' },
    { t: 'Votre marge, au dinar près', d: 'Encaissements des transporteurs, frais de livraison et frais de retour : ce qui vous reste vraiment.', img: 'finance', to: '/dashboard/finance' },
  ],
  tourLink: 'Ouvrir cet écran',
  simTitle: 'Testez un numéro, tout de suite.',
  simSub: "Le même calcul que dans l'application, sur le numéro de votre choix.",
  sim: {
    phone: 'Numéro du client', wilaya: 'Wilaya', mode: 'Livraison', home: 'Domicile', desk: 'Stop-desk',
    score: 'Score', verdicts: { ok: 'À expédier', mid: 'À confirmer avant envoi', bad: 'À bloquer' },
    reasons: {
      format: 'Format invalide : 10 chiffres commençant par 05, 06 ou 07',
      operator: 'Opérateur reconnu', pattern: 'Suite de chiffres répétée, numéro suspect', black: 'Numéro présent dans la liste noire',
      south: 'Wilaya éloignée : délai long, retours plus fréquents', north: 'Wilaya bien desservie',
      desk: 'Stop-desk : le client vient chercher son colis', home: 'Domicile : confirmation conseillée', history: 'livraisons réussies connues',
    },
    try: 'Exemples', orders: 'Commandes par mois', rate: 'Taux de retour actuel', cost: "Coût d'un retour",
    avoided: 'Retours évités', oneIn: '1 sur',
    lost: 'Ce que les retours vous coûtent chaque mois', saved: 'Ce que vous gardez dans ce scénario',
    note: 'Simulation à partir de vos propres chiffres. Elle ne constitue pas un engagement de résultat.',
  },
  pricingTitle: 'Un prix clair, en dinars.',
  pricingSub: "14 jours d'essai sur toutes les formules. Sans carte bancaire.",
  perMonth: 'DZD / mois', ordersMo: 'commandes par mois', popular: 'La plus choisie',
  plans: [
    { name: 'Starter', price: '4 900', orders: '300', f: 'Score anti-retour, bordereaux Yalidine et ZR Express, boutique COD.' },
    { name: 'Pro', price: '9 900', orders: '1 500', f: "WhatsApp en darija, file d'appel, centre de retours, assistant IA." },
    { name: 'Business', price: '21 900', orders: '6 000', f: 'Équipe et rôles, routage multi-transporteurs, support prioritaire.' },
  ],
  faqTitle: 'Questions fréquentes',
  closeTitle: ['Votre prochain colis', 'arrive chez le client.'],
  closeSub: 'Créez votre compte et importez vos commandes. Sans carte bancaire.',
};

const en = {
  cta: { start: 'Start free', demo: 'See the demo', contact: 'Contact us', plans: 'See all plans' },
  hero: {
    title: ['Deliver all 58 wilayas.', 'Without the returns.'],
    sub: 'Akira scores every order, gets the customer to confirm on WhatsApp and picks the right courier, before anything ships.',
  },
  beats: [
    { t: 'Every order gets a score.', d: 'Phone, address, history, wilaya. Risky orders stop here, not at the courier.' },
    { t: 'The customer confirms on WhatsApp.', d: 'One message in Darija, one reply, one corrected address. No reply sends the order to your call team.' },
    { t: 'Each wilaya, its best courier.', d: 'Yalidine, ZR Express or Maystro: the parcel leaves with whoever delivers best there.' },
  ],
  statement: 'A refused parcel is paid for twice: the trip out, then the trip back. Akira acts before shipping, while there is still time to confirm, correct or cancel.',
  tourTitle: 'What you see every morning.',
  tour: [
    { t: 'The risk, before the label', d: 'Every order is scored out of 100. You set the threshold, the blacklist blocks numbers already reported.', img: 'antiretour', to: '/dashboard/antiretour' },
    { t: 'A call queue that empties', d: 'Orders to confirm arrive sorted by risk, with the Darija script and the attempt counter.', img: 'confirmation', to: '/dashboard/confirmation' },
    { t: 'Returns stop getting lost', d: 'Reason, real cost, restock or second attempt: every returned parcel is handled.', img: 'returns', to: '/dashboard/returns' },
    { t: 'Your margin, to the dinar', d: 'Courier remittances, delivery fees and return fees: what you actually keep.', img: 'finance', to: '/dashboard/finance' },
  ],
  tourLink: 'Open this screen',
  simTitle: 'Test a number right now.',
  simSub: 'The same calculation as in the app, on a number you choose.',
  sim: {
    phone: 'Customer phone', wilaya: 'Wilaya', mode: 'Delivery', home: 'Home', desk: 'Stop-desk',
    score: 'Score', verdicts: { ok: 'Ship it', mid: 'Confirm before shipping', bad: 'Block it' },
    reasons: {
      format: 'Invalid format: 10 digits starting with 05, 06 or 07',
      operator: 'Carrier recognised', pattern: 'Repeated digits, suspicious number', black: 'Number found in the blacklist',
      south: 'Remote wilaya: long transit, more returns', north: 'Well served wilaya',
      desk: 'Stop-desk: the customer collects the parcel', home: 'Home delivery: confirmation advised', history: 'known successful deliveries',
    },
    try: 'Examples', orders: 'Orders per month', rate: 'Current return rate', cost: 'Cost of one return',
    avoided: 'Returns avoided', oneIn: '1 in',
    lost: 'What returns cost you every month', saved: 'What you keep in this scenario',
    note: 'A simulation based on your own figures. It is not a guaranteed result.',
  },
  pricingTitle: 'Clear pricing, in dinars.',
  pricingSub: '14-day trial on every plan. No credit card.',
  perMonth: 'DZD / month', ordersMo: 'orders per month', popular: 'Most chosen',
  plans: [
    { name: 'Starter', price: '4,900', orders: '300', f: 'Anti-return score, Yalidine and ZR Express labels, COD storefront.' },
    { name: 'Pro', price: '9,900', orders: '1,500', f: 'WhatsApp in Darija, call queue, returns center, AI assistant.' },
    { name: 'Business', price: '21,900', orders: '6,000', f: 'Team and roles, multi-courier routing, priority support.' },
  ],
  faqTitle: 'Frequently asked questions',
  closeTitle: ['Your next parcel', 'reaches the customer.'],
  closeSub: 'Create your account and import your orders. No credit card.',
};

const ar = {
  cta: { start: 'جرّب مجاناً', demo: 'شاهد العرض', contact: 'تواصل معنا', plans: 'كل الأسعار' },
  hero: {
    title: ['وصّل إلى 58 ولاية.', 'بلا مرتجعات.'],
    sub: 'أكيرا يقيّم كل طلبية، يؤكدها مع الزبون عبر واتساب ويختار أفضل موزّع، قبل الشحن.',
  },
  beats: [
    { t: 'كل طلبية تحصل على نقطة.', d: 'الرقم، العنوان، السجل، الولاية. الطلبيات الخطرة تتوقف هنا، لا عند الموزّع.' },
    { t: 'الزبون يؤكد عبر واتساب.', d: 'رسالة بالدارجة، رد واحد، عنوان مصحّح. بلا رد تنتقل الطلبية إلى فريق الاتصال.' },
    { t: 'لكل ولاية أفضل موزّع.', d: 'يليدين، زر إكسبريس أو مايسترو: الطرد يخرج مع من يوصل أفضل هناك.' },
  ],
  statement: 'الطرد المرفوض يُدفع ثمنه مرتين: الذهاب ثم العودة. أكيرا يتدخل قبل الشحن، حين ما زال الوقت متاحاً للتأكيد أو التصحيح أو الإلغاء.',
  tourTitle: 'ما تراه كل صباح.',
  tour: [
    { t: 'الخطر قبل البوليصة', d: 'كل طلبية تُقيَّم من 100. أنت تحدد العتبة، والقائمة السوداء تحجب الأرقام المبلّغ عنها.', img: 'antiretour', to: '/dashboard/antiretour' },
    { t: 'قائمة اتصال تفرغ', d: 'الطلبيات التي تحتاج تأكيداً تصل مرتبة حسب الخطر، مع النص بالدارجة وعدّاد المحاولات.', img: 'confirmation', to: '/dashboard/confirmation' },
    { t: 'المرتجعات لا تضيع', d: 'السبب، التكلفة الحقيقية، الإرجاع للمخزون أو محاولة ثانية: كل طرد راجع يُعالج.', img: 'returns', to: '/dashboard/returns' },
    { t: 'هامشك بالدينار', d: 'تحصيلات الموزّعين، مصاريف التوصيل والمرتجعات: ما يبقى لك فعلاً.', img: 'finance', to: '/dashboard/finance' },
  ],
  tourLink: 'افتح هذه الشاشة',
  simTitle: 'اختبر رقماً الآن.',
  simSub: 'نفس الحساب الموجود في التطبيق، على رقم تختاره.',
  sim: {
    phone: 'رقم الزبون', wilaya: 'الولاية', mode: 'التوصيل', home: 'المنزل', desk: 'المكتب',
    score: 'النقطة', verdicts: { ok: 'يُشحن', mid: 'يُؤكَّد قبل الشحن', bad: 'يُحجب' },
    reasons: {
      format: 'صيغة خاطئة: 10 أرقام تبدأ بـ 05 أو 06 أو 07',
      operator: 'متعامل معروف', pattern: 'أرقام مكررة، رقم مشبوه', black: 'الرقم موجود في القائمة السوداء',
      south: 'ولاية بعيدة: مدة أطول ومرتجعات أكثر', north: 'ولاية تغطيتها جيدة',
      desk: 'المكتب: الزبون يستلم طرده بنفسه', home: 'المنزل: يُنصح بالتأكيد', history: 'توصيلات ناجحة معروفة',
    },
    try: 'أمثلة', orders: 'الطلبيات شهرياً', rate: 'نسبة المرتجعات الحالية', cost: 'تكلفة المرتجع الواحد',
    avoided: 'مرتجعات يتم تفاديها', oneIn: '1 من',
    lost: 'ما تكلفه المرتجعات كل شهر', saved: 'ما تحتفظ به في هذا السيناريو',
    note: 'محاكاة مبنية على أرقامك. ليست ضماناً للنتيجة.',
  },
  pricingTitle: 'سعر واضح، بالدينار.',
  pricingSub: '14 يوماً تجربة على كل الخطط. بدون بطاقة بنكية.',
  perMonth: 'دج / شهر', ordersMo: 'طلبية شهرياً', popular: 'الأكثر اختياراً',
  plans: [
    { name: 'Starter', price: '4 900', orders: '300', f: 'نقطة مكافحة المرتجعات، بوالص يليدين وزر إكسبريس، متجر COD.' },
    { name: 'Pro', price: '9 900', orders: '1 500', f: 'واتساب بالدارجة، قائمة الاتصال، مركز المرتجعات، مساعد ذكي.' },
    { name: 'Business', price: '21 900', orders: '6 000', f: 'فريق وصلاحيات، توجيه متعدد الموزّعين، دعم ذو أولوية.' },
  ],
  faqTitle: 'أسئلة شائعة',
  closeTitle: ['طردك القادم', 'يصل إلى الزبون.'],
  closeSub: 'أنشئ حسابك واستورد طلبياتك. بدون بطاقة بنكية.',
};

export const LANDING = { fr, en, ar };
export const getLanding = (lang) => LANDING[lang] || fr;
