import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Check, 
  Truck, 
  Phone, 
  MessageSquare, 
  ExternalLink,
  DollarSign,
  Star,
  ShieldAlert
} from 'lucide-react';
import HomeAppPreview from '../../components/common/HomeAppPreview';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function HomePage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';

  // Interactive COD Profit Calculator
  const [monthlyOrders, setMonthlyOrders] = useState(450);

  // 58 Wilayas quick lookup
  const [selectedWilaya, setSelectedWilaya] = useState('16');

  // Calculations for COD savings
  const returnsAvoided = Math.round(monthlyOrders * 0.18);
  const moneySavedDZD = returnsAvoided * 1100;
  const hoursSaved = Math.round(monthlyOrders * 0.08);

  const wilayaData = {
    '16': { name: isAr ? '16 الجزائر' : '16 Alger', stopDesk: '450 DZD', home: '750 DZD', topCourier: 'Yalidine Express', speed: '24h', rate: '95.4%' },
    '31': { name: isAr ? '31 وهران' : '31 Oran', stopDesk: '500 DZD', home: '800 DZD', topCourier: 'Yalidine Express', speed: '24h - 48h', rate: '93.8%' },
    '25': { name: isAr ? '25 قسنطينة' : '25 Constantine', stopDesk: '500 DZD', home: '800 DZD', topCourier: 'ZR Express', speed: '24h - 48h', rate: '92.6%' },
    '19': { name: isAr ? '19 سطيف' : '19 Sétif', stopDesk: '450 DZD', home: '750 DZD', topCourier: 'Yalidine Express', speed: '24h', rate: '94.1%' },
    '09': { name: isAr ? '09 البليدة' : '09 Blida', stopDesk: '400 DZD', home: '700 DZD', topCourier: 'Yalidine Express', speed: '24h', rate: '96.2%' },
    '30': { name: isAr ? '30 ورقلة' : '30 Ouargla', stopDesk: '650 DZD', home: '1050 DZD', topCourier: 'ZR Express', speed: '48h - 72h', rate: '89.4%' },
  };

  const testimonials = [
    {
      name: "Mohamed A.",
      store: "DzAir Tech",
      city: isAr ? "الجزائر العاصمة (16)" : "Alger (16)",
      quote: isAr 
        ? "كنا نخسر أكثر من 30% من الطرود في الراجع. بعد تفعيل أكيرا وتأكيدات واتساب الآلية انخفضت النسبة إلى 7% فقط!"
        : "On perdait plus de 30% de nos colis en retours. Avec Akira et la confirmation automatique WhatsApp en Darija, on est descendus à 7% !"
    },
    {
      name: "Yasmine B.",
      store: "Oran Cosmetics",
      city: isAr ? "وهران (31)" : "Oran (31)",
      quote: isAr 
        ? "بوالص يليدين تطبع بضغطة زر واحدة بدون نسخ ولصق. ربحنا أكثر من ساعتين عمل كل مساء."
        : "L'édition des bordereaux Yalidine en 1 clic sans copier-coller nous fait gagner 2 heures chaque soir."
    },
    {
      name: "Karim H.",
      store: "Sétif Sportswear",
      city: isAr ? "سطيف (19)" : "Sétif (19)",
      quote: isAr 
        ? "اقتراح الاستلام من المكتب لولايات الجنوب وفّر لنا مبالغ ضخمة كنا ندفعها في التوصيل للمنازل بدون فائدة."
        : "La recommandation automatique du Stop-Desk pour les wilayas du Sud a protégé notre marge nette."
    }
  ];

  return (
    <div className="akira-home font-sans relative selection:bg-[#804d2a] selection:text-[#fbf7f0] bg-[#080604] text-[#fbf7f0]">
      
      {/* Ambient Lighting */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-[#804d2a]/20 blur-[140px] rounded-full" />
        <div className="absolute top-[35%] -left-[10%] w-[500px] h-[500px] bg-[#804d2a]/10 blur-[150px] rounded-full" />
        <div className="absolute top-[65%] -right-[10%] w-[500px] h-[500px] bg-[#c8864e]/10 blur-[150px] rounded-full" />
      </div>

      {/* =========================================================================
          1. HERO SECTION
      ========================================================================= */}
      <section className="relative z-10 pt-24 pb-16 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Kicker Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1c140d] border border-[#804d2a]/40 text-[#e6b98d] text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#804d2a]/20 mb-8 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{isAr ? '🦊 تعرّف على أكيرا • المنصة الأولى لحماية مبيعات الدفع عند الاستلام في الجزائر' : isEn ? '🦊 Meet Akira • The #1 Algerian Cash-on-Delivery Copilot' : '🦊 Rencontrez Akira • Le Copilote COD N°1 des Marchands Algériens'}</span>
        </div>

        {/* Master Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#fbf7f0] tracking-tight leading-[1.08] max-w-4xl">
          {isAr ? (
            <>
              تجارتك في الجزائر. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f6d3a8] via-[#e6b98d] to-[#c8864e]">
                بدون أي طرد مرتجع.
              </span>
            </>
          ) : isEn ? (
            <>
              Your Algerian COD store. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f6d3a8] via-[#e6b98d] to-[#c8864e]">
                Zero failed returns.
              </span>
            </>
          ) : (
            <>
              Votre e-commerce en Algérie. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f6d3a8] via-[#e6b98d] to-[#c8864e]">
                Sans aucun colis retourné.
              </span>
            </>
          )}
        </h1>

        {/* Clear Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-[#ded2be] max-w-2xl leading-relaxed">
          {isAr
            ? 'كل طرد راجع يكبّدك خسارة تفوق 1 100 دج. أكيرا يفحص الهواتف الوهمية، يؤكد الطلبيات تلقائياً عبر واتساب بالدارجة، ويولّد بوالص يليدين وزر إكسبريس بضغطة زر واحدة.'
            : isEn
            ? 'Every returned parcel costs you over 1,100 DZD. Akira intercepts fake phone numbers, triggers automated WhatsApp confirmations in Darija & French, and prints 1-click Yalidine & ZR Express shipping labels.'
            : 'Chaque colis refusé vous coûte entre 800 et 1 400 DZD. Akira filtre les faux numéros, automatise vos relances WhatsApp en Darija et génère vos bordereaux Yalidine & ZR Express en 1 clic.'}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/register"
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#804d2a] via-[#9e5d32] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-base transition-all duration-200 shadow-xl shadow-[#804d2a]/30 border border-[#e6b98d]/40 flex items-center gap-3 active:scale-95 cursor-pointer"
          >
            <span>{isAr ? 'ابدأ مجاناً مع أكيرا (14 يوماً)' : isEn ? 'Start 14-Day Free Trial' : 'Démarrer gratuitement avec Akira (14 jours)'}</span>
            <ArrowUpRight className="w-5 h-5 rtl:rotate-90" />
          </Link>

          <Link
            to="/store/dzair-tech"
            target="_blank"
            className="px-6 py-4 rounded-2xl bg-[#18120c] hover:bg-[#221810] text-[#fbf7f0] border border-[rgba(230,185,141,0.2)] font-semibold text-sm transition-all duration-200 flex items-center gap-2 shadow-sm"
          >
            <span>{isAr ? 'معاينة متجر تجريبي مباشر' : isEn ? 'Explore Live Demo Store' : 'Tester la Boutique Démo'}</span>
            <ExternalLink className="w-4 h-4 text-[#c8864e]" />
          </Link>
        </div>

        {/* Proof Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#a69580] font-medium">
          <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '58 ولاية كاملة' : '58 Wilayas Connectées'}</span>
          <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'بدون بطاقة بنكية' : 'Sans carte requise'}</span>
          <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'ربط يليدين وزر إكسبريس' : 'API Yalidine & ZR Express'}</span>
          <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'دفع بالدينار (الذهبية و CIB)' : 'Paiements DZD Chargily'}</span>
        </div>

        {/* Interactive Master Preview Window */}
        <div className="mt-14 w-full flex justify-center">
          <HomeAppPreview language={language} />
        </div>

      </section>

      {/* =========================================================================
          2. THE 3 REAL COD CAUSES OF RETURNS
      ========================================================================= */}
      <section className="relative z-10 py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold uppercase tracking-wider">
            {isAr ? 'الواقع الميداني للتجارة في الجزائر' : 'La Réalité du Terrain Algérien'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? 'لماذا يخسر تجار الدفع عند الاستلام أموالهم؟' : 'Pourquoi 1 colis sur 4 est retourné en Algérie ?'}
          </h2>
          <p className="text-sm sm:text-base text-[#ded2be]">
            {isAr 
              ? 'كل عملية بيع فاشلة تكلفك بين 800 و 1 400 دج ذهاباً وإياباً. أكيرا يعالج الأسباب الثلاثة الرئيسية:'
              : 'Chaque échec de livraison entraîne des frais d\'aller-retour transporteur, du stock immobilisé et du temps perdu. Voici comment Akira résout chaque point :'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-3xl bg-[#140e0a] border border-[rgba(230,185,141,0.15)] hover:border-[#804d2a]/60 transition-all duration-300 shadow-xl space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#804d2a]/30 border border-[#804d2a]/50 flex items-center justify-center text-[#c8864e]">
              <Phone className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-rose-400">
              {isAr ? 'السبب 01 • هواتف وهمية وخاطئة' : 'Cause 01 • Faux Numéros & Erreurs'}
            </span>
            <h3 className="text-xl font-bold text-[#fbf7f0]">
              {isAr ? 'الزبون يكتب رقماً خاطئاً أو وهمياً' : 'Le client saisit un numéro erroné ou fantôme'}
            </h3>
            <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
              {isAr 
                ? 'يفحص أكيرا بادئات موبيليس (06)، جيزي (07)، وأوريدو (05) ويمنع فوراً الطلبات غير المطابقة أو المشبوهة قبل دفع أي مصاريف شحن.'
                : 'Akira analyse immédiatement la structure du numéro, vérifie l\'indicatif officiel de l\'opérateur et croise avec la base des incidents COD pour bloquer les faux leads.'}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#140e0a] border border-[rgba(230,185,141,0.15)] hover:border-[#804d2a]/60 transition-all duration-300 shadow-xl space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#804d2a]/30 border border-[#804d2a]/50 flex items-center justify-center text-[#c8864e]">
              <MessageSquare className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#c8864e]">
              {isAr ? 'السبب 02 • غياب الزبون عند وصول الموزع' : 'Cause 02 • Client Absent ou Hésitant'}
            </span>
            <h3 className="text-xl font-bold text-[#fbf7f0]">
              {isAr ? 'الزبون ينسى أو لا يكون متواجداً في المنزل' : 'L\'acheteur oublie sa commande ou n\'a pas de cash'}
            </h3>
            <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
              {isAr
                ? 'رسالة واتساب آلية ولطيفة بالدارجة تؤكد جاهزية المبلغ وتاريخ الوصول، مع اقتراح الاستلام من المكتب الأقرب.'
                : 'La confirmation automatique WhatsApp en Darija rappelle le montant exact à préparer en liquide et permet au client de choisir le Stop-Desk s\'il n\'est pas chez lui.'}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#140e0a] border border-[rgba(230,185,141,0.15)] hover:border-[#804d2a]/60 transition-all duration-300 shadow-xl space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#804d2a]/30 border border-[#804d2a]/50 flex items-center justify-center text-[#c8864e]">
              <Truck className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-emerald-400">
              {isAr ? 'السبب 03 • بطء التوصيل واختيار الناقل الخاطئ' : 'Cause 03 • Mauvais Choix de Transporteur'}
            </span>
            <h3 className="text-xl font-bold text-[#fbf7f0]">
              {isAr ? 'التوصيل يتأخر والزبون يلغي الشراء' : 'Délai trop long dans les wilayas isolées'}
            </h3>
            <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
              {isAr
                ? 'يوجهك أكيرا تلقائياً إلى يليدين أو زر إكسبريس بحسب البلدية ومعدل التسليم الحقيقي لتحقيق أسرع وصول ممكن.'
                : 'Akira connaît les performances réelles de chaque commune et route automatiquement vers le transporteur le plus rapide pour éviter toute annulation.'}
            </p>
          </div>

        </div>
      </section>

      {/* =========================================================================
          3. COD PROFIT & SAVINGS CALCULATOR
      ========================================================================= */}
      <section className="relative z-10 py-20 px-6 sm:px-10 lg:px-16 max-w-5xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#1a120c] to-[#0f0a06] border border-[#804d2a]/40 shadow-2xl space-y-8">
          
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs uppercase font-bold tracking-wider text-[#c8864e]">
              {isAr ? 'احسب أرباحك الصافية مع أكيرا' : 'Calculateur de Rentabilité COD'}
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-[#fbf7f0]">
              {isAr ? 'كم ستوفر شهرياً في جيبك؟' : 'Combien pouvez-vous économiser chaque mois ?'}
            </h3>
            <p className="text-xs sm:text-sm text-[#ded2be]">
              {isAr 
                ? 'حرّك المؤشر بحسب عدد طلبياتك الشهرية وشاهد حجم الخسائر التي يحميها أكيرا.'
                : 'Ajustez votre volume mensuel de commandes pour estimer vos gains réels.'}
            </p>
          </div>

          <div className="space-y-4 max-w-xl mx-auto">
            <div className="flex justify-between items-center text-sm font-bold">
              <span className="text-[#a69580]">{isAr ? 'عدد الطلبيات شهرياً :' : 'Volume de commandes par mois :'}</span>
              <span className="text-2xl font-black font-mono text-[#fbf7f0]">{monthlyOrders} {isAr ? 'طلبية' : 'colis'}</span>
            </div>
            <input
              type="range"
              min="50"
              max="2000"
              step="25"
              value={monthlyOrders}
              onChange={(e) => setMonthlyOrders(Number(e.target.value))}
              className="w-full h-2.5 bg-[#251910] rounded-lg appearance-none cursor-pointer accent-[#c8864e]"
            />
            <div className="flex justify-between text-[11px] text-[#a69580] font-mono">
              <span>50 colis</span>
              <span>1 000 colis</span>
              <span>2 000 colis</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[rgba(230,185,141,0.12)]">
            <div className="p-4 rounded-2xl bg-[#140e09] border border-[rgba(230,185,141,0.1)] text-center space-y-1">
              <span className="text-xs text-[#a69580]">{isAr ? 'طرود راجعة تم تفاديها' : 'Colis sauvés du retour'}</span>
              <div className="text-2xl font-black text-[#fbf7f0] font-mono">~{returnsAvoided} {isAr ? 'طرد' : 'colis'}</div>
              <span className="text-[10px] text-emerald-400 font-semibold">{isAr ? 'نسبة تسليم تفوق 92%' : 'Taux de succès > 92%'}</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#1f150e] border border-[#804d2a]/50 text-center space-y-1">
              <span className="text-xs text-[#c8864e] font-bold">{isAr ? 'أموال وُفرت في حسابك' : 'Économies Transport Net'}</span>
              <div className="text-3xl font-black text-[#fbf7f0] font-mono">{moneySavedDZD.toLocaleString()} <span className="text-xs text-[#c8864e]">DZD</span></div>
              <span className="text-[10px] text-[#ded2be]">{isAr ? 'مصاريف نقل وتغليف باطلة' : 'Frais de transport évités'}</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#140e09] border border-[rgba(230,185,141,0.1)] text-center space-y-1">
              <span className="text-xs text-[#a69580]">{isAr ? 'وقت عمل موفر لفريقك' : 'Temps WhatsApp gagné'}</span>
              <div className="text-2xl font-black text-[#fbf7f0] font-mono">~{hoursSaved} {isAr ? 'ساعة' : 'heures'}</div>
              <span className="text-[10px] text-[#ded2be]">{isAr ? 'اتصالات وتأكيدات آلية' : 'Relances 100% automatisées'}</span>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          4. 58 WILAYAS TRANSPORT MATRIX
      ========================================================================= */}
      <section className="relative z-10 py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold uppercase tracking-wider">
            {isAr ? 'الشبكة اللوجستية عبر 58 ولاية' : 'Index Logistique 58 Wilayas'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? 'اختر ولايتك واكتشف أسرع ناقل وأوفر سعر' : 'Vitesse et Tarifs Réels par Wilaya'}
          </h2>
          <p className="text-sm sm:text-base text-[#ded2be]">
            {isAr 
              ? 'مقارنة فورية بين أسعار التوصيل للمنزل وللمكتب في أهم الولايات الجزائرية:' 
              : 'Comparatif direct Stop-Desk vs Domicile avec routage optimal Yalidine & ZR Express :'}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {Object.keys(wilayaData).map((code) => (
            <button
              key={code}
              onClick={() => setSelectedWilaya(code)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedWilaya === code 
                  ? 'bg-[#804d2a] text-[#fbf7f0] border border-[#c8864e] shadow-md shadow-[#804d2a]/20' 
                  : 'bg-[#140e0a] text-[#ded2be] hover:bg-[#20160f] border border-[rgba(230,185,141,0.12)]'
              }`}
            >
              {wilayaData[code].name}
            </button>
          ))}
        </div>

        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#140e0a] border border-[rgba(230,185,141,0.18)] shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-[rgba(230,185,141,0.12)] pb-4">
            <div>
              <h4 className="text-2xl font-black text-[#fbf7f0]">{wilayaData[selectedWilaya].name}</h4>
              <span className="text-xs text-[#c8864e] font-semibold">{isAr ? 'الناقل الموصى به :' : 'Meilleur transporteur :'} {wilayaData[selectedWilaya].topCourier}</span>
            </div>
            <div className="text-right rtl:text-left">
              <span className="text-xs text-[#a69580] block">{isAr ? 'معدل النجاح' : 'Taux de succès'}</span>
              <span className="text-xl font-mono font-black text-emerald-400">{wilayaData[selectedWilaya].rate}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#1a120c] border border-[rgba(230,185,141,0.1)] space-y-1">
              <span className="text-[#a69580] font-bold">{isAr ? 'استلام من المكتب (Stop-Desk)' : 'Tarif Stop-Desk (Bureau)'}</span>
              <div className="text-xl font-mono font-black text-[#fbf7f0]">{wilayaData[selectedWilaya].stopDesk}</div>
              <span className="text-[10px] text-emerald-400 font-semibold">{isAr ? 'الأعلى تسليماً وتوفيراً' : 'Recommandé anti-retour'}</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#1a120c] border border-[rgba(230,185,141,0.1)] space-y-1">
              <span className="text-[#a69580] font-bold">{isAr ? 'توصيل للمنزل (Domicile)' : 'Tarif Livraison Domicile'}</span>
              <div className="text-xl font-mono font-black text-[#ded2be]">{wilayaData[selectedWilaya].home}</div>
              <span className="text-[10px] text-[#a69580]">{wilayaData[selectedWilaya].speed}</span>
            </div>
          </div>
        </div>

      </section>

      {/* =========================================================================
          5. MERCHANT TESTIMONIALS (DISCORD STYLE)
      ========================================================================= */}
      <section className="relative z-10 py-20 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold uppercase tracking-wider">
            {isAr ? 'آراء التجار الجزائريين' : 'Témoignages Marchands'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#fbf7f0]">
            {isAr ? 'تجار يشحنون بثقة كل يوم' : 'Ils sécurisent leurs livraisons avec Akira'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-[#140e0a] border border-[rgba(230,185,141,0.12)] space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex gap-1 text-[#c8864e]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed italic">"{t.quote}"</p>
              </div>
              <div className="border-t border-[rgba(230,185,141,0.1)] pt-3 text-xs">
                <strong className="text-[#fbf7f0] block">{t.name} • {t.store}</strong>
                <span className="text-[#a69580] text-[11px]">{t.city}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          6. PRICING IN DZD (CLEAR, SIMPLE, CHARGILY PAY)
      ========================================================================= */}
      <section className="relative z-10 py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] text-xs font-bold uppercase tracking-wider">
            {isAr ? 'خطط أسعار بالدينار الجزائري' : 'Tarifs Transparents en DZD'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? 'اختر خطتك وابدأ مجاناً اليوم' : 'Tarifs adaptés à votre rythme de vente'}
          </h2>
          <p className="text-sm sm:text-base text-[#ded2be]">
            {isAr 
              ? 'الدفع بالدينار الجزائري عبر البطاقة الذهبية لبريد الجزائر أو بطاقات CIB البنكية مع فاتورة قانونية.' 
              : 'Paiement officiel en Dinars via carte Edahabia ou CIB. Facture fiscale téléchargeable.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-3xl bg-[#140e0a] border border-[rgba(230,185,141,0.12)] space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#a69580]">{isAr ? 'للمبتدئين' : 'Starter'}</span>
              <div className="text-4xl font-black text-[#fbf7f0] font-mono">0 <span className="text-sm text-[#a69580]">DZD</span></div>
              <p className="text-xs text-[#ded2be]">{isAr ? 'لتجربة المنصة وفحص أول 50 طلبية مجاناً.' : 'Pour tester la plateforme et valider vos 50 premières commandes.'}</p>
              <ul className="space-y-2.5 text-xs text-[#ded2be] pt-3">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '50 طلبية شهرياً' : '50 commandes / mois'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'فحص أرقام الهواتف' : 'Scoring faux numéros'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'متجر إلكتروني مجاني' : 'Storefront boutique'}</li>
              </ul>
            </div>
            <Link to="/register" className="w-full py-3.5 rounded-2xl bg-[#1a120c] hover:bg-[#251910] text-[#fbf7f0] font-semibold text-xs transition text-center border border-[rgba(230,185,141,0.15)]">
              {isAr ? 'ابدأ مجاناً' : 'Commencer Gratuitement'}
            </Link>
          </div>

          <div className="p-8 rounded-3xl bg-gradient-to-b from-[#241710] to-[#160f0a] border-2 border-[#804d2a] shadow-2xl shadow-[#804d2a]/30 space-y-6 flex flex-col justify-between relative transform md:-translate-y-2">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#804d2a] to-[#c8864e] text-[#fbf7f0] text-[10px] font-bold uppercase tracking-wider shadow-md">
              {isAr ? 'الأكثر طلباً للتجار' : 'Le Plus Choisi'}
            </div>
            <div className="space-y-4 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">Pro Marchand</span>
              <div className="text-4xl font-black text-[#fbf7f0] font-mono">4,900 <span className="text-sm text-[#c8864e]">DZD / {isAr ? 'شهر' : 'mois'}</span></div>
              <p className="text-xs text-[#ded2be]">{isAr ? 'الحل المتكامل للتجار الذين يشحنون يومياً مع يليدين وزر إكسبريس.' : 'Idéal pour les boutiques actives expédiant chaque jour.'}</p>
              <ul className="space-y-2.5 text-xs text-[#ded2be] pt-3">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '1 500 طلبية شهرياً' : '1 500 commandes / mois'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '1 000 تأكيد واتساب آلي' : '1 000 relances WhatsApp'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'ربط يليدين وزر إكسبريس' : 'API Yalidine & ZR Express'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'بوالص شحن حرارية A6' : 'Bordereaux Thermiques A6'}</li>
              </ul>
            </div>
            <Link to="/register" className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-xs transition text-center shadow-lg shadow-[#804d2a]/30">
              {isAr ? 'ابدأ 14 يوماً مجاناً' : 'Essai Gratuit de 14 Jours'}
            </Link>
          </div>

          <div className="p-8 rounded-3xl bg-[#140e0a] border border-[rgba(230,185,141,0.12)] space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#a69580]">{isAr ? 'الشركات الكبرى' : 'Entreprise & Scale'}</span>
              <div className="text-4xl font-black text-[#fbf7f0] font-mono">12,900 <span className="text-sm text-[#a69580]">DZD / {isAr ? 'شهر' : 'mois'}</span></div>
              <p className="text-xs text-[#ded2be]">{isAr ? 'لحجم مبيعات ضخم مع فريق عمل كامل ودعم فني مخصص.' : 'Pour les marques à gros volume avec multi-utilisateurs et support dédié.'}</p>
              <ul className="space-y-2.5 text-xs text-[#ded2be] pt-3">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'طلبيات غير محدودة' : 'Commandes illimitées'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'حسابات متعددة للموظفين' : 'Multi-comptes équipe'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'مدير حساب مخصص على الهاتف' : 'Account manager dédié'}</li>
              </ul>
            </div>
            <Link to="/register" className="w-full py-3.5 rounded-2xl bg-[#1a120c] hover:bg-[#251910] text-[#fbf7f0] font-semibold text-xs transition text-center border border-[rgba(230,185,141,0.15)]">
              {isAr ? 'تواصل معنا' : 'Contacter pour Démo'}
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          7. BOTTOM CTA
      ========================================================================= */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 max-w-5xl mx-auto">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#24160e] via-[#1a100a] to-[#0a0705] border border-[#804d2a]/50 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="flex justify-center">
            <AkiraMascot size={80} pose="mini" showSpeechBubble={false} interactive={false} />
          </div>
          <h3 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight max-w-2xl mx-auto">
            {isAr ? 'جاهز لحماية تجارتك وزيادة مبيعاتك في الجزائر؟' : 'Prêt à sécuriser vos expéditions sur les 58 wilayas ?'}
          </h3>
          <p className="text-sm text-[#ded2be] max-w-xl mx-auto">
            {isAr 
              ? 'انضم لأكثر من 1 200 تاجر جزائري يسترجعون أموالهم ويتفادون الطرود الراجعة مع أكيرا.' 
              : 'Rejoignez plus de 1 200 marchands algériens qui ont réduit leurs retours de plus de 60%.'}
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              to="/register"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#804d2a] via-[#9e5d32] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-sm transition shadow-xl shadow-[#804d2a]/30 border border-[#e6b98d]/40"
            >
              {isAr ? 'ابدأ تجربتك المجانية لمدة 14 يوماً' : 'Démarrer mon Essai Gratuit de 14 Jours'} ↗
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
