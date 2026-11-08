import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  Truck, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  ChevronRight
} from 'lucide-react';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function HomePage() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';

  // Scroll tracking for massive video-like feeling & flying Akira mascot
  const [scrollProgress, setScrollProgress] = useState(0);
  const [testPhone, setTestPhone] = useState('0550 12 34 89');
  const [testResult, setTestResult] = useState({
    valid: true,
    carrier: 'Ooredoo DZ',
    score: 96,
    message: isAr ? 'رقم حقيقي ومؤكد — جاهز للشحن مع يليدين' : isEn ? 'Authentic phone number — Ready for Yalidine dispatch' : 'Numéro authentique — Prêt pour expédition Yalidine'
  });

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      setScrollProgress(total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTestNumber = (number) => {
    setTestPhone(number);
    const clean = number.replace(/\s/g, '');
    if (/^(05|06|07)\d{8}$/.test(clean)) {
      const carrier = clean.startsWith('05') ? 'Ooredoo DZ' : clean.startsWith('06') ? 'Mobilis DZ' : 'Djezzy DZ';
      setTestResult({
        valid: true,
        carrier,
        score: 95,
        message: isAr ? `${carrier} • رقم صالح ومؤكد للتوصيل` : isEn ? `${carrier} • Verified and deliverable number` : `${carrier} • Numéro valide et fiable pour livraison`
      });
    } else {
      setTestResult({
        valid: false,
        carrier: isAr ? 'رقم غير صالح' : 'Invalide',
        score: 24,
        message: isAr ? 'تنبيه: رقم هاتف غير مطابق لمعايير الاتصالات الجزائرية' : isEn ? 'Warning: Invalid Algerian mobile prefix' : 'Alerte: Numéro erroné ou suspect, risque de retour élevé'
      });
    }
  };

  const steps = [
    {
      num: "01",
      icon: Phone,
      title: isAr ? "كشف فوري للأرقام الوهمية" : isEn ? "Stop Fake Numbers Instantly" : "Faux Numéros Bloqués Directement",
      desc: isAr 
        ? "يفحص أكيرا كل رقم هاتف عبر خوارزميات الاتصالات الجزائرية (موبيليس، أوريدو، جيزي) لكشف الأرقام الخاطئة قبل خروج الطرد."
        : isEn
        ? "Akira checks each phone against official Algerian carrier prefixes to intercept fake orders before dispatch."
        : "Akira valide chaque numéro selon les préfixes officiels (Mobilis, Ooredoo, Djezzy) pour intercepter les fausses commandes avant l'envoi."
    },
    {
      num: "02",
      icon: MessageSquare,
      title: isAr ? "تأكيد واتساب بضغطة واحدة" : isEn ? "1-Click WhatsApp Confirmation" : "Confirmation WhatsApp en 1 Clic",
      desc: isAr
        ? "رسالة واتساب آلية ولطيفة تُرسل للزبون لتأكيد المقاس، العنوان، وموعد الاستلام، مما يرفع نسبة التسليم بنسبة 35%."
        : isEn
        ? "An automated, polite message is sent to the customer to validate address and availability, securing 35% more delivered parcels."
        : "Un message courtois et prêt à l'emploi est envoyé au client pour valider son adresse et sa disponibilité, sécurisant 35% de ventes en plus."
    },
    {
      num: "03",
      icon: Truck,
      title: isAr ? "بوالص يليدين وزر إكسبريس جاهزة" : isEn ? "Ready Yalidine & ZR Express Labels" : "Bordereau Yalidine & ZR Express Prêt",
      desc: isAr
        ? "توليد بوالص الشحن الحرارية بضغطة زر واحدة مع تحديد الناقل الأسرع لكل بلدية في الـ 58 ولاية."
        : isEn
        ? "Generate thermal shipping labels in 1 click and route dynamically to the fastest courier by commune."
        : "Génération automatique des étiquettes d'expédition au format thermique et routage vers le transporteur le plus rapide par commune."
    }
  ];

  return (
    <div className="akira-home font-sans relative selection:bg-[#804d2a] selection:text-[#fbf7f0]">
      
      {/* Dynamic 60fps Video-like Canvas Scroll Background */}
      <HalftoneWaveBackground 
        density={24} 
        primaryColor="#804d2a" 
        glowColor="#c8864e" 
        scrollReactive={true}
      />

      {/* ========================================================
          1. HERO SECTION: DISCORD-INSPIRED WARM ELEGANCE
      ======================================================== */}
      <section className="relative min-h-[92vh] flex flex-col justify-center px-6 sm:px-12 lg:px-20 pt-24 pb-16 z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Punchy Clear Headline */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left rtl:lg:text-right">
            
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1e150e]/90 border border-[#804d2a]/40 text-[#e6b98d] text-xs font-bold tracking-wide uppercase shadow-lg shadow-[#804d2a]/20 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{isAr ? 'المساعد الذكي لتجار الدفع عند الاستلام • 58 ولاية' : isEn ? 'The #1 Algerian COD Platform • 58 Wilayas' : 'Le Copilote COD N°1 en Algérie • 58 Wilayas'}</span>
            </div>

            {/* Giant Clean Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#fbf7f0] tracking-tight leading-[1.08]">
              {isAr ? (
                <>
                  تخيّل تجارة إلكترونية <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6b98d] via-[#c8864e] to-[#804d2a]">
                    بدون طرود مرتجعة.
                  </span>
                </>
              ) : isEn ? (
                <>
                  Imagine a commerce <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6b98d] via-[#c8864e] to-[#804d2a]">
                    with zero failed returns.
                  </span>
                </>
              ) : (
                <>
                  Imaginez un commerce <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6b98d] via-[#c8864e] to-[#804d2a]">
                    sans colis retournés.
                  </span>
                </>
              )}
            </h1>

            {/* Simple Subtitle (Zero jargon) */}
            <p className="text-base sm:text-xl text-[#ded2be] max-w-2xl leading-relaxed">
              {isAr 
                ? "تعرّف على أكيرا، الروبوت الذكي الذي يحمي متجرك من الخسائر: فحص هواتف الزبائن، تأكيد فوري عبر واتساب، وطباعة بوالص الشحن ليليدين وزر إكسبريس في ثوانٍ."
                : isEn
                ? "Meet Akira, your intelligent fennec robot companion. Stop fake phone numbers, automate WhatsApp validations, and dispatch with Yalidine & ZR Express in 1 click."
                : "Rencontrez Akira, le robot fennec intelligent qui veille sur votre boutique. Fini les faux numéros et les retours : scoring instantané, validation WhatsApp et bordereaux d'envoi prêts en 1 clic."}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start rtl:lg:justify-end gap-4 pt-2">
              <Link
                to="/register"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-base transition-all duration-300 shadow-xl shadow-[#804d2a]/30 border border-[#c8864e]/40 flex items-center gap-3 transform hover:-translate-y-0.5"
              >
                <span>{isAr ? 'ابدأ مجاناً مع أكيرا' : isEn ? 'Start Free with Akira' : 'Démarrer gratuitement avec Akira'}</span>
                <ArrowUpRight className="w-5 h-5 rtl:rotate-90" />
              </Link>
              
              <Link
                to="/store/dzair-tech"
                target="_blank"
                className="px-6 py-4 rounded-2xl bg-[#18120c]/90 hover:bg-[#241a12] text-[#fbf7f0] border border-[rgba(230,185,141,0.2)] font-semibold text-sm transition-all duration-200 flex items-center gap-2 backdrop-blur-md"
              >
                <span>{isAr ? 'معاينة متجر الزبائن' : isEn ? 'Explore Demo Store' : 'Explorer la Boutique Démo'}</span>
                <ChevronRight className="w-4 h-4 text-[#c8864e] rtl:rotate-180" />
              </Link>
            </div>

            {/* Micro Trust Indicators */}
            <div className="flex items-center justify-center lg:justify-start rtl:lg:justify-end gap-6 pt-3 text-xs text-[#a69580] font-medium">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                {isAr ? '14 يوماً مجاناً' : isEn ? '14-day free trial' : '14 jours gratuits'}
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                {isAr ? 'بدون بطاقة بنكية' : isEn ? 'No credit card' : 'Sans carte bancaire'}
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                {isAr ? '58 ولاية كاملة' : '58 Wilayas'}
              </span>
            </div>

          </div>

          {/* Right: Discord-Style Mascot Hero Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#1a130d]/95 via-[#140e0a]/90 to-[#0a0705]/95 border border-[rgba(230,185,141,0.25)] shadow-2xl shadow-[#804d2a]/30 backdrop-blur-xl max-w-sm w-full text-center space-y-5">
              
              <AkiraMascot size={230} pose="hero" showSpeechBubble={true} interactive={true} />

              <div className="p-4 rounded-2xl bg-[#241810]/70 border border-[#804d2a]/30 text-left rtl:text-right space-y-1">
                <div className="text-xs font-bold text-[#fbf7f0] flex items-center justify-between">
                  <span>{isAr ? 'أكيرا الروبوت الذكي' : isEn ? 'Akira Robot Guard' : 'Akira Robot Guard'}</span>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/15 px-2 py-0.5 rounded-full">
                    {isAr ? 'نشط الآن' : isEn ? 'ONLINE' : 'EN LIGNE'}
                  </span>
                </div>
                <div className="text-[11px] text-[#ded2be]">
                  {isAr ? 'جاهز لمساعدتك في حماية كل طرد وتأكيد كل طلب.' : isEn ? 'Guarding your orders and preventing failed returns.' : 'Surveille vos commandes et prévient les retours coûteux.'}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          2. SIMPLE 3-STEP EXPLANATION (ZERO JARGON)
      ======================================================== */}
      <section className="relative py-24 px-6 sm:px-12 lg:px-20 z-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#e6b98d] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isAr ? 'كيف يعمل أكيرا؟' : isEn ? 'How it works' : 'Comment ça marche ?'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? '3 خطوات بسيطة لنجاح كل طرد' : isEn ? '3 simple steps to secure every delivery' : '3 étapes simples pour réussir chaque colis'}
          </h2>
          <p className="text-sm sm:text-base text-[#ded2be]">
            {isAr 
              ? 'لا تعقيد ولا مصطلحات صعبة: نظام متكامل يضمن استلام الزبون لطلبه ودفع ثمنه نقداً.'
              : isEn
              ? 'No complex jargon: everything is automated so your Algerian customers receive and pay for their parcels.'
              : 'Pas de jargon technique : tout est automatisé pour que vos clients reçoivent et paient leurs commandes.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div 
                key={idx}
                className="relative p-8 rounded-3xl bg-[#140e0a]/90 hover:bg-[#1a120c] border border-[rgba(230,185,141,0.15)] hover:border-[#804d2a]/50 transition-all duration-300 shadow-xl space-y-5 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#804d2a] to-[#b06f3b] flex items-center justify-center text-[#fbf7f0] shadow-md shadow-[#804d2a]/30">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black font-mono text-[#804d2a]/40 group-hover:text-[#c8864e] transition-colors">
                    {st.num}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#fbf7f0] leading-snug">
                  {st.title}
                </h3>

                <p className="text-sm text-[#ded2be] leading-relaxed">
                  {st.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          3. INTERACTIVE 1-CLICK DEMO (PHONE VERIFICATION)
      ======================================================== */}
      <section className="relative py-16 px-6 sm:px-12 lg:px-20 z-10 max-w-5xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#1d140e]/95 to-[#120d08]/95 border border-[#804d2a]/35 shadow-2xl backdrop-blur-xl space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase font-bold tracking-wider text-[#c8864e]">
              {isAr ? 'جرّب بنفسك الآن' : isEn ? 'Live interactive test' : 'Testez en direct'}
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-[#fbf7f0]">
              {isAr ? 'فحص رقم هاتف جزائري' : isEn ? 'Verify an Algerian phone' : 'Vérifiez un numéro algérien'}
            </h3>
            <p className="text-xs sm:text-sm text-[#ded2be]">
              {isAr 
                ? 'اضغط على أحد الأرقام أو اكتب رقمك لترى كيف يفحصه أكيرا في جزء من الثانية.'
                : isEn
                ? 'Click an example or type any number to see Akira\'s instant diagnostic.'
                : 'Tapez un numéro ou cliquez sur les exemples pour voir le diagnostic immédiat.'}
            </p>
          </div>

          {/* Quick Examples */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {['0550 12 34 89', '0661 98 76 54', '0770 45 12 88', '021 44 55 66'].map((num) => (
              <button
                key={num}
                onClick={() => handleTestNumber(num)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition ${
                  testPhone === num 
                    ? 'bg-[#804d2a] text-[#fbf7f0] border border-[#c8864e]' 
                    : 'bg-[#18120c] text-[#ded2be] hover:bg-[#221810] border border-[rgba(230,185,141,0.1)]'
                }`}
              >
                {num}
              </button>
            ))}
          </div>

          {/* Input & Instant Feedback Box */}
          <div className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              value={testPhone}
              onChange={(e) => handleTestNumber(e.target.value)}
              placeholder="0550123489"
              className="w-full px-5 py-3.5 rounded-2xl bg-[#0e0a07] border border-[#804d2a]/40 text-[#fbf7f0] text-center font-mono font-bold text-lg tracking-wider focus:outline-none focus:border-[#c8864e] transition"
            />

            <div className={`p-4 rounded-2xl border transition-all text-center space-y-1 ${
              testResult.valid 
                ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300' 
                : 'bg-rose-950/20 border-rose-500/40 text-rose-300'
            }`}>
              <div className="flex items-center justify-center gap-2 text-xs font-bold font-mono">
                {testResult.valid ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <ShieldCheck className="w-4 h-4 text-rose-400" />}
                <span>{testResult.carrier} • Score: {testResult.score}/100</span>
              </div>
              <div className="text-xs text-[#ded2be] font-sans">
                {testResult.message}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. SIMPLE PRICING (DZD) & CTA
      ======================================================== */}
      <section className="relative py-24 px-6 sm:px-12 lg:px-20 z-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#e6b98d] text-xs font-bold uppercase tracking-wider">
            <span>{isAr ? 'أسعار واضحة وبسيطة' : isEn ? 'Clear Pricing in DZD' : 'Tarifs Clairs en Dinars'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight">
            {isAr ? 'اختر خطتك وابدأ مجاناً اليوم' : isEn ? 'Choose your plan and start free today' : 'Choisissez votre formule et lancez-vous'}
          </h2>
          <p className="text-sm text-[#ded2be]">
            {isAr ? 'ادفع بالدينار الجزائري عبر البطاقة الذهبية أو CIB مع فاتورة رسمية.' : isEn ? 'Pay in Algerian Dinars with Edahabia or CIB. Official invoices included.' : 'Règlement en DZD via Carte Edahabia ou CIB. Quittance fiscale incluse.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Plan 1: Starter */}
          <div className="p-8 rounded-3xl bg-[#140e0a]/90 border border-[rgba(230,185,141,0.12)] space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#a69580]">
                {isAr ? 'مجاني للمبتدئين' : 'Starter'}
              </div>
              <div className="text-4xl font-black text-[#fbf7f0] font-mono">
                0 <span className="text-sm text-[#a69580]">DZD</span>
              </div>
              <p className="text-xs text-[#ded2be]">
                {isAr ? 'لتجربة المنصة وفحص أول 50 طلبية مجاناً.' : isEn ? 'Test the platform with your first 50 free orders.' : 'Pour tester la plateforme et valider vos 50 premières commandes.'}
              </p>
              <ul className="space-y-2.5 text-xs text-[#ded2be] pt-3">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '50 طلبية / شهر' : isEn ? '50 orders / month' : '50 commandes / mois'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'فحص أرقام الهواتف' : isEn ? 'Phone scoring' : 'Scoring faux numéros'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'متجر إلكتروني مجاني' : isEn ? 'Online Store' : 'Boutique Storefront'}</li>
              </ul>
            </div>
            <Link
              to="/register"
              className="w-full py-3.5 rounded-2xl bg-[#18120c] hover:bg-[#221810] text-[#fbf7f0] font-semibold text-xs transition text-center border border-[rgba(230,185,141,0.15)]"
            >
              {isAr ? 'تجربة مجانية' : isEn ? 'Start Free' : 'Commencer Gratuitement'}
            </Link>
          </div>

          {/* Plan 2: Pro (Featured) */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-[#241710] to-[#160f0a] border-2 border-[#804d2a] shadow-2xl shadow-[#804d2a]/30 space-y-6 flex flex-col justify-between relative transform md:-translate-y-2">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#804d2a] to-[#b06f3b] text-[#fbf7f0] text-[10px] font-bold uppercase tracking-wider shadow-md">
              {isAr ? 'الأكثر طلباً للتجار' : isEn ? 'Most Popular' : 'Le Plus Populaire'}
            </div>
            <div className="space-y-4 pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#c8864e]">
                {isAr ? 'نسخة المحترفين PRO' : 'Pro Marchand'}
              </div>
              <div className="text-4xl font-black text-[#fbf7f0] font-mono">
                4,900 <span className="text-sm text-[#c8864e]">DZD / {isAr ? 'شهر' : isEn ? 'mo' : 'mois'}</span>
              </div>
              <p className="text-xs text-[#ded2be]">
                {isAr ? 'الحل المتكامل للتجار الذين يشحنون يومياً مع يليدين وزر إكسبريس.' : isEn ? 'For active stores dispatching daily with Yalidine & ZR Express.' : 'Idéal pour les boutiques actives expédiant chaque jour.'}
              </p>
              <ul className="space-y-2.5 text-xs text-[#ded2be] pt-3">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '1,500 طلبية شهرياً' : isEn ? '1,500 orders / month' : '1 500 commandes / mois'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'تأكيد واتساب آلي 1,000 رسالة' : isEn ? '1,000 WhatsApp alerts' : '1 000 relances WhatsApp'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'ربط يليدين وزر إكسبريس' : isEn ? 'Yalidine & ZR API' : 'Synchro API Yalidine & ZR'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'بوالص شحن حرارية فورية' : isEn ? 'Thermal shipping labels' : "Bordereaux d'envoi thermiques"}</li>
              </ul>
            </div>
            <Link
              to="/register"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#804d2a] to-[#b06f3b] hover:brightness-110 text-[#fbf7f0] font-bold text-xs transition text-center shadow-lg shadow-[#804d2a]/30"
            >
              {isAr ? 'ابدأ 14 يوماً تجربة مجانية' : isEn ? 'Start 14-Day Free Trial' : "Essai Gratuit de 14 Jours"}
            </Link>
          </div>

          {/* Plan 3: Enterprise */}
          <div className="p-8 rounded-3xl bg-[#140e0a]/90 border border-[rgba(230,185,141,0.12)] space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#a69580]">
                {isAr ? 'الشركات الكبرى' : 'Entreprise & Scalers'}
              </div>
              <div className="text-4xl font-black text-[#fbf7f0] font-mono">
                12,900 <span className="text-sm text-[#a69580]">DZD / {isAr ? 'شهر' : isEn ? 'mo' : 'mois'}</span>
              </div>
              <p className="text-xs text-[#ded2be]">
                {isAr ? 'لحجم مبيعات ضخم مع فريق عمل ودعم فني مخصص.' : isEn ? 'For high-volume brands with team access and dedicated manager.' : 'Pour les marques à gros volume avec multi-utilisateurs et support dédié.'}
              </p>
              <ul className="space-y-2.5 text-xs text-[#ded2be] pt-3">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'طلبيات غير محدودة' : isEn ? 'Unlimited orders' : 'Commandes illimitées'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'حسابات متعددة للموظفين' : isEn ? 'Multi-user access' : 'Multi-comptes équipe'}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'مدير حساب مخصص على الهاتف' : isEn ? 'Dedicated manager' : 'Account manager dédié'}</li>
              </ul>
            </div>
            <Link
              to="/register"
              className="w-full py-3.5 rounded-2xl bg-[#18120c] hover:bg-[#221810] text-[#fbf7f0] font-semibold text-xs transition text-center border border-[rgba(230,185,141,0.15)]"
            >
              {isAr ? 'تواصل معنا' : isEn ? 'Contact Sales' : 'Contacter pour Démo'}
            </Link>
          </div>

        </div>
      </section>

      {/* ========================================================
          5. FLYING AKIRA ROBOT COMPANION (SINGLE, SCROLL FOLLOWER)
      ======================================================== */}
      <aside 
        className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-40 flex items-end rtl:items-start gap-3 pointer-events-none select-none transition-all duration-300"
        style={{
          transform: `translateY(${Math.sin(scrollProgress / 5) * 6}px)`
        }}
        aria-label="Akira Companion"
      >
        <div className="pointer-events-auto bg-[#18120c]/95 border border-[#804d2a]/50 p-2.5 rounded-2xl shadow-2xl shadow-[#804d2a]/40 backdrop-blur-xl flex items-center gap-2.5">
          <AkiraMascot size={46} pose="mini" showSpeechBubble={false} interactive={false} />
          <div className="hidden sm:block text-left rtl:text-right">
            <div className="text-[11px] font-bold text-[#fbf7f0] flex items-center gap-1.5">
              <span>{isAr ? 'أكيرا الروبوت' : 'Akira Copilot'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-[10px] text-[#ded2be]/80 max-w-[150px] truncate">
              {isAr ? 'أنا معك في كل خطوة!' : isEn ? 'Always by your side!' : 'Toujours à vos côtés !'}
            </div>
          </div>
        </div>
      </aside>

    </div>
  );
}
