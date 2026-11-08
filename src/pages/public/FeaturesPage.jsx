import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, MapPin, Boxes, MessageSquare, Truck, Check, ArrowUpRight, Zap, Sparkles, Clock
} from 'lucide-react';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function FeaturesPage() {
  const { language } = useAkira();
  const [activeTab, setActiveTab] = useState('antiretour');
  const [simPhone, setSimPhone] = useState('0550123489');
  const [simConfirmed, setSimConfirmed] = useState(false);
  const isAr = language === 'ar';

  const features = [
    {
      id: 'antiretour',
      icon: ShieldCheck,
      title: isAr ? 'الذكاء ضد الراجع' : 'Anti-Retour Intelligence',
      badge: 'Core Engine',
      tagline: isAr ? 'تصفية الطلبيات الوهمية قبل دفع مصاريف الشحن' : 'Éliminez les commandes fantômes avant de payer le transporteur.',
      description: isAr 
        ? 'في الجزائر، كل طرد راجع يكلف بين 800 و 1400 دج. يقوم أكيرا بتحليل بادئات الهواتف (موبيليس، جيزي، أوريدو) ومطابقة الـ 58 ولاية لاحتساب مؤشر ثقة فوري من 0 إلى 100.'
        : 'En Algérie, chaque colis rejeté coûte entre 800 et 1 400 DZD. Akira analyse les préfixes opérateurs (Mobilis, Djezzy, Ooredoo) et le croisement postal 58 wilayas pour calculer un score instantané de 0 à 100.',
      points: isAr ? [
        'كشف تلقائي للأرقام غير الكاملة والمشبوهة',
        'مقارنة فورية مع قاعدة بيانات الاحتيال الوطنية',
        'تأكيد إجباري عبر واتساب للطلبيات المشكوك فيها',
        'اقتراح الاستلام من المكتب للولايات عالية المخاطر',
        'توفير مباشر لأموالك بالدينار الجزائري'
      ] : [
        'Validation algorithmique des faux numéros et indicatifs erronés',
        'Croisement instantané avec la base nationale des incidents COD',
        'Confirmation WhatsApp interactive avant émission du bordereau',
        'Recommandation automatique du Stop-Desk pour les zones à friction',
        'Économies nettes affichées en DZD avant chaque expédition'
      ],
      metricNumber: '94%',
      metricLabel: isAr ? 'نسبة التسليم الناجح' : 'Taux de Livraison Moyen',
      metricNote: isAr ? 'لدى المتاجر النشطة على أكيرا' : 'Cohortes marchandes vérifiées'
    },
    {
      id: 'checkout',
      icon: Zap,
      title: isAr ? 'صفحة دفع COD فائقة السرعة' : 'Smart COD Checkout',
      badge: 'Haute Conversion',
      tagline: isAr ? 'أسرع صفحة دفع مصممة لشبكات 3G/4G في الجزائر' : 'Le tunnel 1-page ultra-rapide taillé pour le mobile algérien.',
      description: isAr
        ? 'مصممة خصيصاً للمشتري الجزائري: تعبئة سريعة في 3 حقول، قائمة رسمية لـ 58 ولاية مع بلدياتها، واحتساب فوري لفارق السعر بين التوصيل للمنزل وللمكتب مع خيار الدفع بالبطاقة الذهبية.'
        : 'Spécialement optimisé pour les réseaux 3G et 4G : formulaire fluide en 3 étapes, sélecteur officiel 58 wilayas et communes, calcul en direct Stop-Desk vs Domicile et intégration Chargily Pay.',
      points: isAr ? [
        'نموذج خفيف جداً يفتح في أقل من ثانية',
        'دعم رسمي لجميع بلديات الـ 58 ولاية',
        'توضيح فوري لأسعار الشحن بدون مفاجآت',
        'حافز خصم عند الدفع بالبطاقة الذهبية أو CIB',
        'التقاط فوري للبيانات لاسترجاع السلات المتروكة'
      ] : [
        'Formulaire ultra-léger 1-page adapté aux connexions lentes',
        'Sélecteur officiel 58 Wilayas avec communes dynamiques',
        'Transparence totale des frais selon le mode (Stop-Desk / Domicile)',
        'Option paiement BaridiMob / Edahabia / CIB intégrée',
        'Capture automatique des coordonnées pour relance paniers'
      ],
      metricNumber: '< 20s',
      metricLabel: isAr ? 'متوسط وقت الطلب' : 'Temps Moyen de Commande',
      metricNote: isAr ? 'سهل وسريع على الهاتف' : 'Expérience mobile optimisée'
    },
    {
      id: 'whatsapp',
      icon: MessageSquare,
      title: isAr ? 'أتمتة الواتساب التفاعلي' : 'WhatsApp Automation',
      badge: 'Confirmation 1-Clic',
      tagline: isAr ? 'تأكيد الطلبيات آلياً بالدارجة والفرنسية' : 'Automatisez la confirmation des commandes en Darija et Français.',
      description: isAr
        ? 'أرسل رسائل تفاعلية بأزرار نقر واحدة [تأكيد] و [إلغاء]. وفر على فريق الاتصال ساعات المكفوفين مع توثيق رسمي لكل موافقة قبل تجهيز الطرد.'
        : 'Envoyez des messages interactifs avec boutons cliquables [Confirmer] et [Annuler]. Libérez vos télé-opérateurs et conservez une preuve horodatée.',
      points: isAr ? [
        'أزرار تفاعلية بنقرة واحدة بدون كتابة',
        'قوالب ذكية بالدارجة الجزائرية والفرنسية',
        'إرسال تلقائي لرابط تتبع يليدين وزر إكسبريس',
        'تحديث فوري لحالة الطلب في لوحة التحكم',
        'توافق كامل مع متطلبات Meta Cloud API'
      ] : [
        'Boutons d\'action directe : [Confirmer la livraison] et [Modifier]',
        'Variables dynamiques en Darija algérienne & Français',
        'Transmission automatique du code de suivi Yalidine / ZR Express',
        'Mise à jour en temps réel du statut après confirmation',
        'Conformité stricte aux quotas Meta Cloud API'
      ],
      metricNumber: '82%',
      metricLabel: isAr ? 'نسبة التأكيد التلقائي' : 'Taux de Confirmation',
      metricNote: isAr ? 'خلال 30 دقيقة من الطلب' : 'Moins de 30 min après checkout'
    },
    {
      id: 'logistics',
      icon: Truck,
      title: isAr ? 'التوجيه اللوجستي الموحد' : 'Réseau Multi-Transporteurs',
      badge: 'Yalidine & ZR Express',
      tagline: isAr ? 'توليد البوردرو وطباعته بنقرة واحدة' : 'Édition instantanée des bordereaux thermiques 100x150mm.',
      description: isAr
        ? 'اربط حساباتك في يليدين، زر إكسبريس، مايسترو وبروكوليس. قم بإنشاء ملصقات الشحن الرسمية بنقرة واحدة وتتبع التحصيل المالي لكل ولاية.'
        : 'Connectez vos comptes marchands Yalidine Express, ZR Express, Maystro et Procolis. Imprimez vos bordereaux au format thermique 100x150mm et suivez vos encaissements DZD.',
      points: isAr ? [
        'طباعة بنقرة واحدة بصيغتي A4 والحراري 100x150mm',
        'توجيه ذكي للناقل الأسرع والأرخص حسب الولاية',
        'تتبع حي: مشحون، في المركز، تم التسليم، راجع',
        'جدولة الاستلام اليومي مع الناقل آلياً',
        'مطابقة تلقائية للمبالغ المحصلة مع كشوفات الناقل'
      ] : [
        'Impression en masse thermique 100x150mm et PDF A4',
        'Sélection automatique du meilleur transporteur par commune',
        'Suivi du statut en direct : En Hub, En Cours, Livré, Retourné',
        'Planification des ramassages quotidiens en un clic',
        'Rapprochement comptable des versements COD transporteurs'
      ],
      metricNumber: '1-Clic',
      metricLabel: isAr ? 'إصدار البوردرو' : 'Génération Bordereaux',
      metricNote: isAr ? 'مع الباركود الرسمي' : 'Format thermique certifié'
    },
    {
      id: 'wilayas',
      icon: MapPin,
      title: isAr ? 'ذكاء الـ 58 ولاية' : 'Wilaya Intelligence 58',
      badge: 'Cartographie DZ',
      tagline: isAr ? 'اعرف أين تربح وأين تخسر في كل ولاية وبلدية' : 'Visualisez la rentabilité nette de chaque zone géographique.',
      description: isAr
        ? 'استكشف أداء التسليم عبر الـ 58 ولاية: قارن نجاح التوصيل للمنزل مقابل المكتب، حدد بؤر الطرود الراجعة، واضبط ميزانياتك الإعلانية على تيك توك وميتا حسب ربحية المناطق.'
        : 'Explorez la performance de livraison sur les 58 wilayas. Comparez le succès Domicile vs Stop-Desk, isolez les zones à risque et optimisez vos publicités Meta et TikTok.',
      points: isAr ? [
        'خريطة تفاعلية للـ 58 ولاية مع تصنيف بالألوان',
        'تفصيل على مستوى البلديات والدوائر الكبرى',
        'مقارنة مباشرة بين يليدين وزر إكسبريس لكل منطقة',
        'حساب الأرباح الصافية بعد خصم مصاريف الراجع',
        'تصدير فوري لملفات CSV للتحليل المالي'
      ] : [
        'Visualisation interactive des 58 Wilayas avec filtres par zone',
        'Données détaillées par commune pour les grands centres urbains',
        'Comparatif de rapidité : Yalidine vs ZR Express par wilaya',
        'Calcul du profit net déduit des frais de transport et retours',
        'Exportation CSV complète pour vos bilans comptables'
      ],
      metricNumber: '58',
      metricLabel: isAr ? 'ولاية متصلة بالكامل' : 'Wilayas Connectées',
      metricNote: isAr ? 'بما فيها ولايات الجنوب العشر' : 'Du Nord jusqu\'au Grand Sud'
    },
    {
      id: 'inventory',
      icon: Boxes,
      title: isAr ? 'إدارة المخزون وعزل الراجع' : 'Stock & Quarantaine',
      badge: 'Protection Marges',
      tagline: isAr ? 'عزل الطرود الراجعة وتفتيشها قبل إعادة طرحها' : 'Inspection rigoureuse des retours avant remise en vente.',
      description: isAr
        ? 'تتبع المخزون المتاح، المحجوز، والقادم في الوقت الفعلي. الطرود الراجعة تدخل مباشرة في قسم العزل للتفتيش والتأكد من سلامة التغليف قبل إعادتها للمخزن.'
        : 'Suivez vos stocks disponibles, réservés et en transit. Les colis retournés passent obligatoirement par une zone de quarantaine pour vérification avant réintégration en inventaire.',
      points: isAr ? [
        'حجز آلي للمخزون فور الطلب وتحريره عند الإلغاء',
        'مسار عمل مخصص لتفتيش الطرود الراجعة وملاحظة الأضرار',
        'تنبيهات فورية عند وصول المخزون للحد الأدنى',
        'توقع احتياجات التوريد بناءً على سرعة المبيعات',
        'تسجيل فواتير الشراء وحساب تكلفة الوحدة بدقة'
      ] : [
        'Réservation instantanée lors de la commande et libération si annulée',
        'Workflow d\'inspection quarantaine des colis refusés',
        'Seuils d\'alerte configurables pour éviter les ruptures',
        'Prévision des réapprovisionnements selon la vélocité des ventes',
        'Gestion des bons de commande fournisseurs avec coût d\'achat'
      ],
      metricNumber: '100%',
      metricLabel: isAr ? 'دقة الجرد الميداني' : 'Fiabilité Inventaire',
      metricNote: isAr ? 'حماية من التلف والنقص' : 'Protocole d\'inspection validé'
    }
  ];

  const current = features.find(f => f.id === activeTab) || features[0];

  return (
    <div className="features-page font-sans text-[#fbf7f0] min-h-screen">
      <HalftoneWaveBackground className="pt-28 pb-20 px-6 sm:px-12 relative overflow-hidden" bgColor="#0a0806" dotColor="245, 239, 230" accentColor="200, 134, 78">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center relative z-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18130e]/90 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-black/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#c8864e] animate-ping" />
            <span>{isAr ? 'البنية التقنية المتقدمة' : 'Architecture Produit V4.0'}</span>
            <span className="text-white/20">•</span>
            <span>{isAr ? 'الجزائر 58 ولاية' : '58 Wilayas Algérie'}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#fbf7f0] tracking-tight leading-[1.08] max-w-4xl" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {isAr ? <>الترسانة الذكية لتجارة <span className="text-[#c8864e]">COD عالية الربحية</span>.</> : <>L'infrastructure d'élite pour le <span className="text-[#c8864e]">COD algérien</span>.</>}
          </h1>

          <p className="mt-6 text-base sm:text-xl text-[#ded2be] max-w-2xl leading-relaxed">
            {isAr 
              ? 'كل وحدة داخل أكيرا بُنيت لأجل غاية واحدة: حماية أرباحك من الطرود الراجعة وتحويل التجارة الإلكترونية في الجزائر إلى ماكينة نمو مؤتمتة.'
              : 'Chaque module Akira a été conçu pour un objectif fondamental : sécuriser vos marges nettes, pulvériser les retours transporteurs et automatiser votre expansion.'}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 bg-[#140f0b]/90 border border-[#804d2a]/40 p-4 sm:p-5 rounded-3xl backdrop-blur-md shadow-2xl max-w-xl">
            <AkiraMascot size={70} mood="happy" showGlow={true} />
            <div className="text-left sm:text-start text-xs sm:text-sm text-[#ded2be]">
              <div className="font-bold text-[#fbf7f0] flex items-center gap-2">
                <span>{isAr ? 'أكيرا — رفيقك الذكي' : 'Akira — Votre copilote opérationnel'}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#804d2a]/30 text-[#c8864e] text-[10px] uppercase font-bold">Bot Actif</span>
              </div>
              <p className="mt-1 text-[#ded2be]/80 leading-snug">
                {isAr ? 'مرحباً! لقد قمت ببرمجة هذه الوحدات الست لتفادي أي خسارة مالية قبل إرسال أول طرد.' : 'Salam ! J\'ai conçu ces six moteurs pour protéger chaque dinar avant même que votre colis ne quitte votre entrepôt.'}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/register" className="px-8 py-4 rounded-full bg-[#fbf7f0] hover:bg-[#ded2be] text-[#0a0806] font-bold text-sm tracking-wide transition shadow-xl shadow-[#804d2a]/20 flex items-center gap-2 transform hover:-translate-y-0.5">
              <span>{isAr ? 'ابدأ تجربتك المجانية 14 يوماً' : 'Démarrer l\'essai gratuit 14 jours'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link to="/dashboard" className="px-8 py-4 rounded-full bg-[#18130e] hover:bg-[#221811] text-[#fbf7f0] border border-[rgba(230,185,141,0.25)] font-semibold text-sm transition flex items-center gap-2">
              <span>{isAr ? 'استكشف لوحة التحكم الحية' : 'Tester la démo en direct'}</span>
            </Link>
          </div>
        </div>
      </HalftoneWaveBackground>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-6 -mt-6 relative z-20">
        <div className="bg-[#140f0b]/95 backdrop-blur-xl border border-[rgba(230,185,141,0.2)] rounded-2xl p-2 shadow-2xl flex flex-wrap gap-1.5 justify-center">
          {features.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${isActive ? 'bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] shadow-md shadow-[#804d2a]/30 border border-[#c8864e]/40' : 'text-[#ded2be]/80 hover:text-[#fbf7f0] hover:bg-[#221810]'}`}>
                <Icon className="w-4 h-4" />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Detail */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-[#120e0a] border border-[rgba(230,185,141,0.18)] rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold uppercase tracking-wider">
                <current.icon className="w-3.5 h-3.5" />
                <span>{current.badge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-[#fbf7f0] tracking-tight leading-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
                {current.tagline}
              </h2>

              <p className="text-sm sm:text-base text-[#ded2be] leading-relaxed">
                {current.description}
              </p>

              <div className="space-y-3 pt-2">
                {current.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#804d2a]/25 border border-[#804d2a]/50 text-[#c8864e] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="text-xs sm:text-sm text-[#ded2be]/90">{pt}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link to="/register" className="px-6 py-3 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-xs shadow-lg shadow-[#804d2a]/30 border border-[#c8864e]/30 transition flex items-center gap-2">
                  <span>{isAr ? 'تفعيل الميزة الآن' : 'Activer ce module'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link to="/dashboard" className="px-6 py-3 rounded-full bg-[#18130e] hover:bg-[#221810] text-[#ded2be] hover:text-[#fbf7f0] border border-[rgba(230,185,141,0.18)] font-semibold text-xs transition">
                  {isAr ? 'عرض في لوحة التحكم' : 'Voir dans le dashboard'}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#18130e] border border-[rgba(230,185,141,0.2)] rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.12)] pb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#a69580]">{current.metricLabel}</span>
                    <div className="text-3xl sm:text-4xl font-black text-[#c8864e] font-mono mt-0.5">
                      {current.metricNumber}
                    </div>
                  </div>
                  <span className="text-xs text-[#ded2be]/70 text-right max-w-[130px] font-medium leading-tight">
                    {current.metricNote}
                  </span>
                </div>

                {activeTab === 'antiretour' && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-[#fbf7f0] block">{isAr ? 'اختبار كشف المخاطر المباشر' : 'Simulateur de Risque Téléphonique'}</span>
                    <input type="text" value={simPhone} onChange={(e) => setSimPhone(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[#100b08] border border-[rgba(230,185,141,0.2)] text-[#fbf7f0] font-mono text-xs outline-none focus:border-[#804d2a]" placeholder="0550123489" />
                    <div className="p-3.5 rounded-xl bg-[#221810] border border-[#804d2a]/30 flex items-center justify-between">
                      <span className="text-xs text-[#ded2be]">Score de Confiance :</span>
                      <span className="text-sm font-mono font-bold text-emerald-400">92/100 (SÉCURISÉ)</span>
                    </div>
                  </div>
                )}

                {activeTab === 'checkout' && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-[#fbf7f0] block">{isAr ? 'محاكاة سرعة الدفع' : 'Simulateur Tunnel Mobile 1-Page'}</span>
                    <div className="p-4 rounded-xl bg-[#100b08] border border-[rgba(230,185,141,0.15)] space-y-2 text-xs">
                      <div className="flex justify-between"><span className="text-[#a69580]">Mode Sélectionné :</span><strong className="text-[#c8864e]">Bureau Stop-Desk (-250 DZD)</strong></div>
                      <div className="flex justify-between"><span className="text-[#a69580]">Wilaya Destination :</span><strong className="text-[#fbf7f0]">Alger (16) — Bab Ezzouar</strong></div>
                      <div className="flex justify-between border-t border-white/5 pt-2"><span className="text-[#a69580]">Total Livraison Incluse :</span><strong className="text-emerald-400 font-mono">4,900 DZD</strong></div>
                    </div>
                  </div>
                )}

                {activeTab === 'whatsapp' && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-[#fbf7f0] block">{isAr ? 'معاينة رسالة التأكيد' : 'Aperçu Message WhatsApp COD'}</span>
                    <div className="p-4 rounded-2xl bg-[#0b141a] border border-emerald-500/20 text-xs text-[#e9edef] space-y-3">
                      <p className="leading-relaxed">Salam Mohamed ! Votre commande #AK-8921 sur DzAir Tech d'un montant de 7,300 DZD est prête.</p>
                      <button onClick={() => setSimConfirmed(!simConfirmed)} className={`w-full py-2 rounded-lg font-bold text-xs transition ${simConfirmed ? 'bg-emerald-600 text-white' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'}`}>
                        {simConfirmed ? '✓ Commande Confirmée !' : '👉 [Confirmer la livraison]'}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'logistics' && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-[#fbf7f0] block">{isAr ? 'معاينة البوردرو الحراري' : 'Bordereau Thermique 100x150mm'}</span>
                    <div className="p-4 rounded-xl bg-white text-black font-mono text-[11px] space-y-1.5 shadow-md">
                      <div className="flex justify-between font-bold border-b border-black/20 pb-1"><span>YALIDINE EXPRESS</span><span>STOP-DESK</span></div>
                      <div className="text-[10px] text-gray-700">DEST : ORAN (31) - AGENCE MARAVAL</div>
                      <div className="text-sm font-black tracking-widest text-center py-2">||||| | |||| |||| || |</div>
                      <div className="flex justify-between font-bold border-t border-black/20 pt-1"><span>MONTANT COD :</span><span>7,300 DZD</span></div>
                    </div>
                  </div>
                )}

                {activeTab === 'wilayas' && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-[#fbf7f0] block">{isAr ? 'مؤشرات الأداء الجهوية' : 'Télémétrie 58 Wilayas en Direct'}</span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-3 rounded-xl bg-[#100b08] border border-[rgba(230,185,141,0.12)]"><span className="text-[#a69580] text-[10px] block">Grand Alger (16)</span><strong className="text-emerald-400 font-mono text-sm">94.8%</strong></div>
                      <div className="p-3 rounded-xl bg-[#100b08] border border-[rgba(230,185,141,0.12)]"><span className="text-[#a69580] text-[10px] block">Oran (31)</span><strong className="text-emerald-400 font-mono text-sm">92.1%</strong></div>
                    </div>
                  </div>
                )}

                {activeTab === 'inventory' && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-[#fbf7f0] block">{isAr ? 'مسار عزل الطرود الراجعة' : 'Circuit Quarantaine Colis Refusé'}</span>
                    <div className="p-3.5 rounded-xl bg-[#221810] border border-[#804d2a]/30 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 text-amber-400 font-bold"><Clock className="w-3.5 h-3.5" /><span>En Attente d'Inspection</span></div>
                      <p className="text-[11px] text-[#ded2be]/80">Colis retourné par ZR Express. Contrôle du scellé d'origine requis avant restockage.</p>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-3xl bg-gradient-to-r from-[#24160f] via-[#1a120c] to-[#120e0a] border border-[#804d2a]/40 p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <h2 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight leading-tight" style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}>
            {isAr ? 'جاهز لحماية أرباحك وتنمية متجرك؟' : 'Prêt à propulser votre commerce ?'}
          </h2>
          <p className="text-sm sm:text-base text-[#ded2be] max-w-xl mx-auto">
            {isAr ? 'انضم إلى مئات التجار الجزائريين الذين خفضوا نسبة الطرود الراجعة بـ 34% وزادوا أرباحهم الصافية.' : 'Rejoignez des centaines de marchands algériens qui ont réduit leurs retours de 34% et sécurisé leur trésorerie.'}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link to="/register" className="px-8 py-4 rounded-full bg-[#fbf7f0] hover:bg-[#ded2be] text-[#0a0806] font-bold text-sm tracking-wide transition shadow-xl shadow-[#804d2a]/30">
              {isAr ? 'ابدأ تجربتك المجانية الآن' : 'Créer un compte marchand'}
            </Link>
            <Link to="/pricing" className="px-8 py-4 rounded-full bg-[#18130e] hover:bg-[#221810] text-[#fbf7f0] border border-[rgba(230,185,141,0.2)] font-semibold text-sm transition">
              {isAr ? 'عرض خطط الأسعار' : 'Consulter les tarifs'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
