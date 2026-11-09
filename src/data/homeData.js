export const getWilayaData = (isAr) => ({
  '16': { name: isAr ? '16 الجزائر' : '16 Alger', stopDesk: '450 DZD', home: '750 DZD', topCourier: 'Yalidine Express', speed: '24h', rate: '95.4%' },
  '31': { name: isAr ? '31 وهران' : '31 Oran', stopDesk: '500 DZD', home: '800 DZD', topCourier: 'Yalidine Express', speed: '24h - 48h', rate: '93.8%' },
  '25': { name: isAr ? '25 قسنطينة' : '25 Constantine', stopDesk: '500 DZD', home: '800 DZD', topCourier: 'ZR Express', speed: '24h - 48h', rate: '92.6%' },
  '19': { name: isAr ? '19 سطيف' : '19 Sétif', stopDesk: '450 DZD', home: '750 DZD', topCourier: 'Yalidine Express', speed: '24h', rate: '94.1%' },
  '09': { name: isAr ? '09 البليدة' : '09 Blida', stopDesk: '400 DZD', home: '700 DZD', topCourier: 'Yalidine Express', speed: '24h', rate: '96.2%' },
  '30': { name: isAr ? '30 ورقلة' : '30 Ouargla', stopDesk: '650 DZD', home: '1050 DZD', topCourier: 'ZR Express', speed: '48h - 72h', rate: '89.4%' },
});

export const getTestimonials = (isAr, isEn) => [
  {
    name: "Mohamed A.",
    store: "DzAir Tech",
    city: isAr ? "الجزائر العاصمة (16)" : "Alger (16)",
    quote: isAr 
      ? "كنا نخسر أكثر من 30% من الطرود في الراجع. بعد تفعيل أكيرا وتأكيدات واتساب الآلية انخفضت النسبة إلى 7% فقط!"
      : isEn
      ? "We used to lose 30% of our orders to returns. With Akira and automated WhatsApp follow-ups in Darija, our return rate dropped to 7%."
      : "On perdait plus de 30% de nos colis en retours. Avec Akira et la confirmation automatique WhatsApp en Darija, on est descendus à 7% !"
  },
  {
    name: "Yasmine B.",
    store: "Oran Cosmetics",
    city: isAr ? "وهران (31)" : "Oran (31)",
    quote: isAr 
      ? "بوالص يليدين تطبع بضغطة زر واحدة بدون نسخ ولصق. وفرنا ساعتين كاملتين يومياً في تجهيز الشحنات."
      : isEn
      ? "Yalidine labels print in 1 click without copying and pasting tracking numbers. We save two hours every single day."
      : "Les bordereaux Yalidine s'impriment en 1 clic sans copier-coller. On gagne 2 heures chaque jour en préparation de commandes."
  },
  {
    name: "Bilal K.",
    store: "Constantine Gear",
    city: isAr ? "قسنطينة (25)" : "Constantine (25)",
    quote: isAr 
      ? "المطابقة المالية بالدينار الجزائري جعلتنا نعرف بدقة أرباحنا الصافية بعد خصم مصاريف التوصيل والراجع."
      : isEn
      ? "DZD cash reconciliation helped us track real profits after courier deductions and delivery costs across 58 wilayas."
      : "La réconciliation financière DZD nous a permis de voir nos vraies marges nettes après déduction des frais de livraison."
  }
];

export const getFaqs = (isAr, isEn) => [
  {
    q: isAr ? 'هل يعمل أكيرا مع شركات التوصيل الجزائرية المعتمدة؟' : isEn ? 'Does Akira connect with Algerian couriers?' : 'Akira fonctionne-t-il avec les transporteurs algériens ?',
    a: isAr ? 'نعم، أكيرا يرتبط مباشرة عبر API مع يليدين إكسبريس (Yalidine)، زر إكسبريس (ZR Express)، مايسترو دليفري (Maystro)، وبروكوليس (Procolis).' : isEn ? 'Yes, Akira integrates directly with Yalidine Express, ZR Express, Maystro, and Procolis for instant label printing and live tracking.' : 'Oui, Akira intègre directement les API de Yalidine Express, ZR Express, Maystro et Procolis pour l\'édition automatique des bordereaux et le suivi en direct.'
  },
  {
    q: isAr ? 'كيف يساعد أكيرا في تقليل الطرود المرجوعة (Anti-Retour)؟' : isEn ? 'How does the Anti-Return engine reduce failed deliveries?' : 'Comment le moteur Anti-Retour réduit-il les colis retournés ?',
    a: isAr ? 'يقوم أكيرا بفحص صيغة الرقم (موبيليس 06، جيزي 07، أوريدو 05)، كشف الأرقام الوهمية، وإرسال تأكيد آلي بالدارجة عبر واتساب للتحقق من البلدية وتأكيد الاستلام.' : isEn ? 'Akira identifies phantom numbers (05, 06, 07), checks historic return scores, and sends automated WhatsApp follow-ups in Darija to confirm address.' : 'Akira analyse la validité du préfixe téléphonique, filtre les faux numéros, compare les scores de fiabilité et déclenche des validations WhatsApp en Darija.'
  },
  {
    q: isAr ? 'هل أحتاج لبطاقة بنكية لبدء التجربة المجانية؟' : isEn ? 'Do I need a credit card for the free trial?' : 'Faut-il une carte bancaire pour démarrer l\'essai ?',
    a: isAr ? 'لا على الإطلاق. تفتح حسابك في أقل من دقيقة وتستفيد من 14 يوماً وصول كامل لكافة المميزات بدون أي بطاقة بنكية.' : isEn ? 'No card required. You get 14 days of full access to all features across 58 wilayas.' : 'Aucune carte bancaire requise. Vous disposez de 14 jours d\'accès complet pour tester la plateforme sur vos commandes réelles.'
  },
  {
    q: isAr ? 'هل الدفع والاشتراك متوافق مع الدينار الجزائري DZD؟' : isEn ? 'Are subscription plans billed in Algerian Dinars?' : 'Les tarifs sont-ils en Dinars Algériens (DZD) ?',
    a: isAr ? 'نعم، جميع خطط الأسعار معروضة ومفوترة بالدينار الجزائري DZD عبر بريدي موب، البطاقة الذهبية، أو التحويل البنكي.' : isEn ? 'Yes, all prices are in Algerian Dinars (DZD) with BaridiMob, Dahabia card, or bank transfer.' : 'Absolument, toutes nos formules sont facturées en Dinars Algériens (DZD) avec règlement par BaridiMob, carte Edahabia ou virement.'
  }
];

