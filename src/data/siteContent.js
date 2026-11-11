/* Copy for the inner pages of the website. Plain and true: no invented results. */
const L3 = (fr, en, ar) => ({ fr, en, ar });
export const pick = (o, lang) => (o && typeof o === 'object' && 'fr' in o ? o[lang] || o.fr : o);

export const FEATURES = {
  kicker: L3('Fonctionnalités', 'Features', 'المزايا'),
  title: L3(['Six outils.', 'Un seul flux COD.'], ['Six tools.', 'One COD flow.'], ['ست أدوات.', 'مسار واحد للدفع عند الاستلام.']),
  sub: L3(
    "De la commande reçue à l'argent encaissé : Akira note, fait confirmer, imprime, suit et contrôle les retours, dans les 69 wilayas.",
    'From the order received to the cash collected: Akira scores, gets it confirmed, prints, tracks and checks returns, across the 69 wilayas.',
    'من استلام الطلبية إلى تحصيل المال: أكيرا يقيّم، يؤكد، يطبع، يتابع ويفحص المرتجعات، في 69 ولاية.',
  ),
  items: [
    {
      id: 'score', img: '/film/antiretour.webp',
      title: L3('Score anti-retour', 'Anti-return score', 'تقييم المرتجعات'),
      line: L3('Une note sur 100 avant chaque expédition.', 'A score out of 100 before each shipment.', 'علامة من 100 قبل كل شحنة.'),
      points: L3(
        ['Format du numéro et opérateur (Mobilis, Djezzy, Ooredoo)', 'Liste noire partagée avec votre équipe', 'Historique de livraison du client', 'Seuil réglable : sous la note, la commande attend un appel'],
        ['Number format and carrier (Mobilis, Djezzy, Ooredoo)', 'Blacklist shared with your team', 'Customer delivery history', 'Adjustable threshold: below it, the order waits for a call'],
        ['صيغة الرقم والمتعامل (موبيليس، جيزي، أوريدو)', 'قائمة سوداء مشتركة مع فريقك', 'سجل توصيل الزبون', 'حد قابل للضبط: تحته تنتظر الطلبية مكالمة'],
      ),
    },
    {
      id: 'calls', img: '/film/calls.webp',
      title: L3("File d'appel et WhatsApp", 'Call queue and WhatsApp', 'قائمة الاتصال وواتساب'),
      line: L3('Les commandes à risque appelées en premier.', 'Risky orders called first.', 'الطلبيات الخطرة يُتصل بها أولاً.'),
      points: L3(
        ["Une file triée par score, avec le script d'appel", 'Message de confirmation en darija ou en français', 'Réponse 1 ou 2 : la commande avance toute seule', 'Chaque appel et chaque réponse gardés dans la commande'],
        ['A queue sorted by score, with the call script', 'Confirmation message in Darija or French', 'Reply 1 or 2: the order moves on by itself', 'Every call and reply kept on the order'],
        ['قائمة مرتبة حسب التقييم مع نص المكالمة', 'رسالة تأكيد بالدارجة أو بالفرنسية', 'رد 1 أو 2: تتقدم الطلبية وحدها', 'كل مكالمة وكل رد محفوظ في الطلبية'],
      ),
    },
    {
      id: 'labels', img: '/film/orders.webp',
      title: L3('Bordereaux et transporteurs', 'Labels and couriers', 'البوالص وشركات التوصيل'),
      line: L3('Yalidine, ZR Express ou Maystro, au tarif de la wilaya.', "Yalidine, ZR Express or Maystro, at the wilaya's rate.", 'يليدين أو ZR Express أو مايسترو، بسعر الولاية.'),
      points: L3(
        ['Un transporteur choisi par wilaya', 'Bordereau en un clic, ou en lot', 'Domicile ou stop-desk, frais affichés avant envoi', 'Suivi du colis jusqu\'au versement'],
        ['One courier chosen per wilaya', 'Label in one click, or in bulk', 'Home or stop-desk, fees shown before sending', 'Parcel tracking until the payout'],
        ['ناقل لكل ولاية', 'بوليصة بنقرة أو دفعة واحدة', 'منزل أو مكتب، الرسوم ظاهرة قبل الإرسال', 'تتبع الطرد حتى التحويل'],
      ),
    },
    {
      id: 'wilayas', img: '/film/wilayas.webp',
      title: L3('Les 69 wilayas', 'The 69 wilayas', 'الولايات الـ69'),
      line: L3('Où vous livrez bien, où les colis reviennent.', 'Where you deliver well, where parcels come back.', 'أين توصل جيداً، وأين ترجع الطرود.'),
      points: L3(
        ['Commandes, livraisons et retours par wilaya', 'Comparaison des transporteurs zone par zone', '1 541 communes dans les tarifs', 'Export CSV pour votre comptabilité'],
        ['Orders, deliveries and returns per wilaya', 'Couriers compared zone by zone', '1,541 communes in the rates', 'CSV export for your accounting'],
        ['الطلبيات والتوصيلات والمرتجعات حسب الولاية', 'مقارنة الناقلين منطقة بمنطقة', '1 541 بلدية في جدول الأسعار', 'تصدير CSV لمحاسبتك'],
      ),
    },
    {
      id: 'returns', img: '/film/returns.webp',
      title: L3('Centre de retours et stock', 'Returns center and stock', 'مركز المرتجعات والمخزون'),
      line: L3('Chaque colis revenu, contrôlé et compté.', 'Every returned parcel, checked and counted.', 'كل طرد راجع، مفحوص ومحسوب.'),
      points: L3(
        ['Motif du retour noté à la réception', 'Remise en stock, quarantaine ou perte', 'Coût de chaque retour dans vos chiffres', 'Stock réservé à la commande, libéré à l\'annulation'],
        ['Return reason noted on arrival', 'Back to stock, quarantine or loss', 'Cost of every return in your figures', 'Stock reserved on order, released on cancel'],
        ['سبب الإرجاع مسجل عند الاستلام', 'إعادة للمخزون أو عزل أو خسارة', 'تكلفة كل مرتجع في أرقامك', 'مخزون محجوز عند الطلب ومحرر عند الإلغاء'],
      ),
    },
    {
      id: 'store', img: '/film/store.webp',
      title: L3('Boutique COD et paniers', 'COD storefront and carts', 'متجر COD والسلات'),
      line: L3('Une boutique pensée pour le mobile algérien.', 'A store built for Algerian mobile shoppers.', 'متجر مصمم للهاتف في الجزائر.'),
      points: L3(
        ['Formulaire en une page, 69 wilayas et communes', 'Prix de livraison affiché avant la commande', 'Panier abandonné relancé sur WhatsApp', 'Chaque commande arrive notée dans Akira'],
        ['One-page form, 69 wilayas and communes', 'Delivery price shown before ordering', 'Abandoned cart followed up on WhatsApp', 'Every order arrives scored in Akira'],
        ['نموذج من صفحة واحدة، 69 ولاية وبلدياتها', 'سعر التوصيل ظاهر قبل الطلب', 'متابعة السلة المتروكة على واتساب', 'كل طلبية تصل مقيّمة في أكيرا'],
      ),
    },
  ],
  alsoLabel: L3('Et aussi', 'And also', 'وأيضاً'),
  alsoTitle: L3(['Ce qui tourne', 'en arrière-plan.'], ['What runs', 'in the background.'], ['ما يعمل', 'في الخلفية.']),
  also: [
    [L3('Équipe et rôles', 'Team and roles', 'الفريق والصلاحيات'), L3('Opérateurs, logistique et admin, chacun ses accès.', 'Operators, logistics and admin, each with their access.', 'الموظفون واللوجستيك والإدارة، لكل صلاحياته.')],
    [L3('Trois langues', 'Three languages', 'ثلاث لغات'), L3('Français, arabe et anglais, interface et messages.', 'French, Arabic and English, interface and messages.', 'العربية والفرنسية والإنجليزية، الواجهة والرسائل.')],
    [L3('Recherche ⌘K', '⌘K search', 'بحث ⌘K'), L3('Une commande, un client, une page, au clavier.', 'An order, a customer, a page, from the keyboard.', 'طلبية، زبون، صفحة، من لوحة المفاتيح.')],
    [L3('Encaissements', 'Cash collected', 'التحصيل'), L3('Versements transporteurs rapprochés des livraisons.', 'Courier payouts matched to deliveries.', 'مطابقة تحويلات الناقلين مع التوصيلات.')],
    [L3('Assistant IA', 'AI assistant', 'المساعد الذكي'), L3('Questions sur vos chiffres, réponses en clair.', 'Questions about your figures, plain answers.', 'أسئلة عن أرقامك، أجوبة واضحة.')],
    [L3('Paiement Chargily', 'Chargily payment', 'دفع Chargily'), L3('Abonnement payé par Edahabia ou CIB.', 'Plan paid by Edahabia or CIB.', 'اشتراك بالذهبية أو CIB.')],
  ],
  ctaTitle: L3(['Essayez-le', 'sur vos commandes.'], ['Try it', 'on your orders.'], ['جرّبه', 'على طلبياتك.']),
  ctaSub: L3("14 jours d'essai, sans carte bancaire.", '14-day trial, no credit card.', 'تجربة 14 يوماً، بدون بطاقة بنكية.'),
  cta: L3('Essayer gratuitement', 'Start free', 'جرّب مجاناً'),
  demo: L3('Ouvrir la démo', 'Open the demo', 'افتح العرض'),
};

export const PRICING = {
  kicker: L3('Tarifs', 'Pricing', 'الأسعار'),
  title: L3(['Un prix clair,', 'en dinars.'], ['Clear pricing,', 'in dinars.'], ['سعر واضح،', 'بالدينار.']),
  sub: L3("14 jours d'essai sur toutes les formules, sans carte bancaire. Paiement par Edahabia ou CIB via Chargily Pay.", '14-day trial on every plan, no credit card. Pay with Edahabia or CIB via Chargily Pay.', 'تجربة 14 يوماً على كل العروض بدون بطاقة بنكية. الدفع بالذهبية أو CIB عبر Chargily Pay.'),
  monthly: L3('Mensuel', 'Monthly', 'شهري'), yearly: L3('Annuel', 'Yearly', 'سنوي'), save: L3('20 % de remise', '20% off', 'خصم 20%'),
  perMonth: L3('DZD / mois', 'DZD / month', 'دج / شهر'), billedYear: L3('facturé', 'billed', 'تُدفع'), perYear: L3('DZD par an', 'DZD a year', 'دج سنوياً'),
  popular: L3('La plus choisie', 'Most chosen', 'الأكثر اختياراً'),
  choose: L3('Choisir', 'Choose', 'اختر'), start: L3('Essayer gratuitement', 'Start free', 'جرّب مجاناً'),
  orders: L3('commandes par mois', 'orders a month', 'طلبية شهرياً'),
  plans: {
    starter: { who: L3('Pour démarrer', 'To get started', 'للبداية'), f: L3(['Score anti-retour', 'Bordereaux Yalidine et ZR Express', 'Boutique COD', 'Tableau des 69 wilayas', 'Export CSV', 'Support par e-mail'], ['Anti-return score', 'Yalidine and ZR Express labels', 'COD storefront', '69-wilaya table', 'CSV export', 'Email support'], ['تقييم المرتجعات', 'بوالص يليدين وZR Express', 'متجر COD', 'جدول 69 ولاية', 'تصدير CSV', 'دعم بالبريد']) },
    pro: { who: L3('Pour appeler chaque jour', 'For daily calling', 'للاتصال اليومي'), f: L3(['Tout Starter, et :', "File d'appel et liste noire", 'Confirmation WhatsApp en darija', 'Relance des paniers abandonnés', 'Centre de retours et quarantaine', 'Assistant IA'], ['Everything in Starter, plus:', 'Call queue and blacklist', 'WhatsApp confirmation in Darija', 'Abandoned cart follow-up', 'Returns center and quarantine', 'AI assistant'], ['كل Starter، و:', 'قائمة الاتصال والقائمة السوداء', 'تأكيد واتساب بالدارجة', 'متابعة السلات المتروكة', 'مركز المرتجعات والعزل', 'مساعد ذكي']) },
    business: { who: L3('Pour les équipes', 'For teams', 'للفرق'), f: L3(['Tout Pro, et :', '10 boutiques et plusieurs dépôts', 'Séquences WhatsApp en plusieurs étapes', 'Analyse par commune et transporteur', "10 comptes d'équipe avec rôles", 'Support dédié sur WhatsApp'], ['Everything in Pro, plus:', '10 stores and several depots', 'Multi-step WhatsApp sequences', 'Commune and courier analysis', '10 team accounts with roles', 'Dedicated WhatsApp support'], ['كل Pro، و:', '10 متاجر وعدة مستودعات', 'سلاسل واتساب متعددة المراحل', 'تحليل حسب البلدية والناقل', '10 حسابات فريق بصلاحيات', 'دعم مخصص على واتساب']) },
  },
  entTitle: L3('Plus de 6 000 commandes par mois ?', 'More than 6,000 orders a month?', 'أكثر من 6 000 طلبية شهرياً؟'),
  entText: L3('Enterprise : volume sur mesure, intégrations transporteurs dédiées, export vers votre ERP et un interlocuteur à Alger.', 'Enterprise: custom volume, dedicated courier integrations, export to your ERP and a contact in Algiers.', 'Enterprise: حجم حسب الطلب، ربط مخصص مع الناقلين، تصدير إلى نظامك ومسؤول في الجزائر.'),
  entCta: L3("Parler à l'équipe", 'Talk to the team', 'تحدث مع الفريق'),
  compareLabel: L3('Comparer', 'Compare', 'مقارنة'), compareTitle: L3(['Ce que comprend', 'chaque formule.'], ['What each', 'plan includes.'], ['ما يتضمنه', 'كل عرض.']),
  rows: [
    [L3('Commandes par mois', 'Orders a month', 'طلبيات شهرياً'), '300', '1 500', '6 000'],
    [L3('Boutiques', 'Stores', 'المتاجر'), '1', '3', '10'],
    [L3('Score anti-retour', 'Anti-return score', 'تقييم المرتجعات'), true, true, true],
    [L3('Bordereaux transporteurs', 'Courier labels', 'بوالص الناقلين'), true, true, true],
    [L3("File d'appel et liste noire", 'Call queue and blacklist', 'قائمة الاتصال والقائمة السوداء'), false, true, true],
    [L3('Confirmation WhatsApp', 'WhatsApp confirmation', 'تأكيد واتساب'), false, true, true],
    [L3('Relance des paniers', 'Cart follow-up', 'متابعة السلات'), false, true, true],
    [L3('Centre de retours', 'Returns center', 'مركز المرتجعات'), false, true, true],
    [L3('Comptes équipe et rôles', 'Team accounts and roles', 'حسابات الفريق'), false, false, true],
    [L3('Plusieurs dépôts', 'Several depots', 'عدة مستودعات'), false, false, true],
  ],
  faqLabel: L3('Paiement', 'Billing', 'الدفع'), faqTitle: L3(['Questions', 'sur le paiement.'], ['Billing', 'questions.'], ['أسئلة', 'عن الدفع.']),
  faq: [
    [L3("Faut-il une carte pour l'essai ?", 'Do I need a card for the trial?', 'هل أحتاج بطاقة للتجربة؟'), L3('Non. 14 jours sur toutes les formules, sans carte bancaire.', 'No. 14 days on every plan, no credit card.', 'لا. 14 يوماً على كل العروض بدون بطاقة.')],
    [L3('Comment payer ?', 'How do I pay?', 'كيف أدفع؟'), L3('Par carte Edahabia ou CIB via Chargily Pay, chaque mois ou une fois par an.', 'With an Edahabia or CIB card via Chargily Pay, monthly or once a year.', 'ببطاقة الذهبية أو CIB عبر Chargily Pay، شهرياً أو سنوياً.')],
    [L3('Puis-je changer de formule ?', 'Can I change plans?', 'هل يمكنني تغيير العرض؟'), L3("Oui, à tout moment depuis la page Abonnement de l'application.", 'Yes, any time from the Billing page in the app.', 'نعم، في أي وقت من صفحة الاشتراك.')],
    [L3('Que se passe-t-il si je dépasse mon volume ?', 'What if I go over my volume?', 'ماذا لو تجاوزت حجمي؟'), L3('Passez à la formule suivante depuis la page Abonnement, le changement est immédiat.', 'Move to the next plan from the Billing page, the change is immediate.', 'انتقل إلى العرض التالي من صفحة الاشتراك، والتغيير فوري.')],
  ],
  pay: {
    title: L3('Paiement Chargily Pay', 'Chargily Pay checkout', 'الدفع عبر Chargily Pay'),
    amount: L3('Montant', 'Amount', 'المبلغ'), method: L3('Moyen de paiement', 'Payment method', 'وسيلة الدفع'),
    edahabia: L3('Carte Edahabia', 'Edahabia card', 'بطاقة الذهبية'), cib: L3('Carte CIB', 'CIB card', 'بطاقة CIB'),
    confirm: L3('Payer et activer', 'Pay and activate', 'ادفع وفعّل'), done: L3('Formule activée. Redirection vers votre abonnement.', 'Plan activated. Taking you to billing.', 'تم التفعيل. جارٍ التحويل إلى الاشتراك.'),
    demo: L3('Démo : aucun paiement réel.', 'Demo: no real payment.', 'عرض تجريبي: لا يوجد دفع حقيقي.'), close: L3('Fermer', 'Close', 'إغلاق'),
  },
  ent: {
    title: L3('Enterprise', 'Enterprise', 'Enterprise'), company: L3('Entreprise', 'Company', 'الشركة'), email: L3('E-mail professionnel', 'Work email', 'البريد المهني'),
    volume: L3('Commandes par mois', 'Orders a month', 'الطلبيات شهرياً'), send: L3('Envoyer la demande', 'Send the request', 'أرسل الطلب'),
    sent: L3("Demande reçue. L'équipe vous répond sous 24 h ouvrées.", 'Request received. The team replies within one business day.', 'تم استلام الطلب. يرد الفريق خلال يوم عمل.'),
  },
};

export const ABOUT = {
  kicker: L3('À propos', 'About', 'من نحن'),
  title: L3(['Conçu pour', 'le COD algérien.'], ['Built for', 'Algerian COD.'], ['مصمم', 'للدفع عند الاستلام في الجزائر.']),
  sub: L3("Akira est né d'un constat simple : en Algérie, on paie à la livraison, et chaque colis refusé coûte deux fois.", 'Akira started from a simple fact: in Algeria people pay on delivery, and every refused parcel costs twice.', 'وُلد أكيرا من ملاحظة بسيطة: في الجزائر يُدفع عند الاستلام، وكل طرد مرفوض يكلّف مرتين.'),
  manifesto: L3(
    "Un colis refusé se paie deux fois : l'aller, puis le retour. Akira agit avant l'expédition, quand il est encore temps de confirmer, corriger ou annuler.",
    'A refused parcel is paid for twice: the trip out, then the trip back. Akira acts before shipping, while there is still time to confirm, correct or cancel.',
    'الطرد المرفوض يُدفع مرتين: الذهاب ثم الإياب. أكيرا يتدخل قبل الشحن، حين لا يزال هناك وقت للتأكيد أو التصحيح أو الإلغاء.',
  ),
  valuesLabel: L3('Nos principes', 'Our principles', 'مبادئنا'),
  valuesTitle: L3(['Trois règles', 'qui ne bougent pas.'], ['Three rules', 'that do not move.'], ['ثلاث قواعد', 'لا تتغير.']),
  values: [
    [L3('Des chiffres réels', 'Real figures', 'أرقام حقيقية'), L3('Le score et les tarifs viennent de vos livraisons et des grilles des transporteurs, pas de promesses.', 'The score and rates come from your deliveries and the couriers\' price lists, not promises.', 'التقييم والأسعار مصدرها توصيلاتك وجداول الناقلين، لا الوعود.')],
    [L3('Vos données restent à vous', 'Your data stays yours', 'بياناتك تبقى لك'), L3('Chaque boutique est cloisonnée. Vos clients, numéros et marges ne sont ni revendus ni partagés.', 'Each store is walled off. Your customers, numbers and margins are never sold or shared.', 'كل متجر معزول. زبائنك وأرقامهم وهوامشك لا تُباع ولا تُشارك.')],
    [L3('Pensé pour le terrain', 'Built for the field', 'مصمم للميدان'), L3('Darija sur WhatsApp, stop-desk, 69 wilayas, paiement en dinars : la réalité du e-commerce algérien.', 'Darija on WhatsApp, stop-desk, 69 wilayas, payment in dinars: the reality of Algerian e-commerce.', 'الدارجة على واتساب، المكتب، 69 ولاية، الدفع بالدينار: واقع التجارة الإلكترونية في الجزائر.')],
  ],
  factsLabel: L3('En chiffres', 'In figures', 'بالأرقام'),
  factsTitle: L3(['Fait pour', 'tout le pays.'], ['Made for', 'the whole country.'], ['مصنوع', 'لكل البلاد.']),
  facts: [['69', L3('wilayas couvertes', 'wilayas covered', 'ولاية مغطاة')], ['1541', L3('communes dans les tarifs', 'communes in the rates', 'بلدية في الأسعار')], ['3', L3('transporteurs connectés', 'couriers connected', 'ناقلين متصلين')], ['3', L3('langues', 'languages', 'لغات')]],
  ctaTitle: L3(['Expédiez moins', 'de colis perdus.'], ['Ship fewer', 'lost parcels.'], ['اشحن طروداً', 'أقل ضياعاً.']),
};

export const CONTACT = {
  kicker: L3('Contact', 'Contact', 'اتصل بنا'),
  title: L3(['Parlons de', 'vos commandes.'], ["Let's talk about", 'your orders.'], ['لنتحدث', 'عن طلبياتك.']),
  sub: L3("Démonstration, intégration Yalidine ou ZR Express, facturation ou offre Enterprise : l'équipe répond sous 24 h ouvrées.", 'Demo, Yalidine or ZR Express integration, billing or Enterprise: the team replies within one business day.', 'عرض، ربط يليدين أو ZR Express، الفوترة أو Enterprise: يرد الفريق خلال يوم عمل.'),
  name: L3('Nom', 'Name', 'الاسم'), email: L3('E-mail', 'Email', 'البريد'), phone: L3('Téléphone', 'Phone', 'الهاتف'), topic: L3('Sujet', 'Topic', 'الموضوع'), message: L3('Message', 'Message', 'الرسالة'),
  topics: [
    ['sales', L3('Démonstration', 'Demo', 'عرض تجريبي')],
    ['couriers', L3('Transporteurs (Yalidine, ZR Express)', 'Couriers (Yalidine, ZR Express)', 'الناقلون (يليدين، ZR Express)')],
    ['billing', L3('Facturation Chargily Pay', 'Chargily Pay billing', 'فوترة Chargily Pay')],
    ['enterprise', L3('Offre Enterprise', 'Enterprise plan', 'عرض Enterprise')],
    ['support', L3('Support marchand', 'Merchant support', 'دعم التاجر')],
  ],
  send: L3('Envoyer le message', 'Send the message', 'أرسل الرسالة'),
  sent: L3("Message reçu. L'équipe vous répond sous 24 h ouvrées.", 'Message received. The team replies within one business day.', 'تم استلام رسالتك. يرد الفريق خلال يوم عمل.'),
  again: L3('Écrire un autre message', 'Write another message', 'اكتب رسالة أخرى'),
  where: L3('Où nous trouver', 'Where to find us', 'أين تجدنا'),
  address: L3('Cyberpark de Sidi Abdellah, Alger', 'Cyberpark of Sidi Abdellah, Algiers', 'سايبر بارك سيدي عبد الله، الجزائر'),
  hours: L3('Dimanche au jeudi, 9 h à 17 h', 'Sunday to Thursday, 9:00 to 17:00', 'من الأحد إلى الخميس، 9:00 إلى 17:00'),
  mail: 'contact@akira.dz',
};
