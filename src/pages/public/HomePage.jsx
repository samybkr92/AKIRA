import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
  Phone,
  Send,
  MapPin,
  Clock,
  Heart
} from 'lucide-react';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { AkiraMark } from '../../components/common/AkiraLogo';
import { useAkira } from '../../context/AkiraContext';

export default function HomePage() {
  const { theme, t, language } = useAkira();
  const [testPhone, setTestPhone] = useState('0550123489');
  const [testWilaya, setTestWilaya] = useState('16');
  const [testDeliveryType, setTestDeliveryType] = useState('Home');
  const [openFaq, setOpenFaq] = useState(0);

  // ROI Calculator states
  const [monthlyOrders, setMonthlyOrders] = useState(1200);
  const [currentReturnRate, setCurrentReturnRate] = useState(28);

  // WhatsApp demo state
  const [confirmedOrder, setConfirmedOrder] = useState(false);

  // Dynamic anti-retour scoring calculation
  const score = useMemo(() => {
    let value = 82;
    const cleanPhone = testPhone.replace(/\s/g, '');
    if (/^(05|06|07)\d{8}$/.test(cleanPhone)) {
      value += 12;
    } else if (/^(05|06|07)/.test(cleanPhone)) {
      value += 4;
    } else {
      value -= 34;
    }
    if (testDeliveryType === 'Stop-Desk') value += 8;
    if (['08', '11', '39', '47'].includes(testWilaya)) value -= 10;
    if (['16', '31', '25', '09'].includes(testWilaya)) value += 6;
    return Math.max(15, Math.min(99, value));
  }, [testPhone, testWilaya, testDeliveryType]);

  // Detected Algerian telecom carrier
  const phoneCarrier = useMemo(() => {
    const cleanPhone = testPhone.replace(/\s/g, '');
    if (/^05/.test(cleanPhone)) return 'Ooredoo DZ';
    if (/^06/.test(cleanPhone)) return 'Mobilis DZ';
    if (/^07/.test(cleanPhone)) return 'Djezzy DZ';
    return 'Opérateur Inconnu';
  }, [testPhone]);

  // Estimated ROI computation
  const estimatedSavings = useMemo(() => {
    const failedParcelsBefore = Math.round((monthlyOrders * currentReturnRate) / 100);
    const parcelsSaved = Math.round(failedParcelsBefore * 0.34);
    const dzdSaved = parcelsSaved * 950;
    return { parcelsSaved, dzdSaved };
  }, [monthlyOrders, currentReturnRate]);

  const faqs = [
    [
      language === 'ar' ? 'ما الذي يجعل أكيرا مختلفاً عن البرامج العادية؟' : "Qu'est-ce qui rend Akira unique pour le COD en Algérie ?",
      language === 'ar' ? 'أكيرا ليس مجرد برنامج تتبع، بل نظام ذكي يجمع بين كشف الهواتف المشبوهة، تأكيد الطلبيات عبر واتساب، التوجيه الذكي بين يليدين وزر إكسبريس، وعزل الطرود الراجعة.' : "Akira est le premier système d'exploitation conçu pour le Cash-on-Delivery algérien. Il intègre notre robot fennec Akira pour vérifier les numéros, relancer les paniers abandonnés sur WhatsApp, et router chaque colis vers le meilleur transporteur."
    ],
    [
      language === 'ar' ? 'هل يدعم أكيرا كلاً من يليدين وزر إكسبريس معاً؟' : 'Est-il possible de connecter Yalidine et ZR Express en même temps ?',
      language === 'ar' ? 'نعم! يمكنك ربط حساباتك عبر مفاتيح API الخاصة بك. يقوم أكيرا تلقائياً بتحديد الناقل الأسرع والأوفر لكل بلدية أو ولاية.' : 'Absolument. Vous synchronisez vos comptes via leurs clés API respectives. Akira compare les taux de livraison réels par commune et génère vos bordereaux automatiquement.'
    ],
    [
      language === 'ar' ? 'كيف يقلل التوصيل للمكتب (Stop-Desk) من الطرود الراجعة؟' : 'Pourquoi encourager le Stop-Desk plutôt que le domicile ?',
      language === 'ar' ? 'تشير بيانات الـ 58 ولاية إلى أن التوصيل للمكتب يحقق نسبة نجاح أعلى بـ 18% مقارنة بالمنازل. أكيرا يقترح للمشتري أقرب مكتب لاستلام طلبه بسرعة.' : "En Algérie, les colis récupérés en agence (Stop-Desk) affichent un taux de succès supérieur de 14% à 22% par rapport au domicile. Akira détecte les wilayas à risque et oriente subtilement l'acheteur vers le bureau."
    ],
    [
      language === 'ar' ? 'كيف يتم الدفع والاشتراك في الجزائر؟' : "Comment s'effectue la facturation en Dinar Algérien (DZD) ?",
      language === 'ar' ? 'الدفع يتم بالدينار الجزائري عبر بوابة شارجيلي باي، البطاقة الذهبية وبطاقات CIB البنكية مع إصدار فواتير رسمية مطابقة للقانون.' : 'Tous les abonnements sont réglés en DZD via Chargily Pay (carte Edahabia et CIB) ou virement bancaire, avec quittance fiscale conforme (NIF, NIS, RC).'
    ]
  ];

  return (
    <div className="akira-home font-sans">
      
      {/* ========================================================
          1. DISCORD-INSPIRED HERO SECTION WITH AKIRA MASCOT
      ======================================================== */}
      <HalftoneWaveBackground
        bgColor={theme === 'light' ? '#fcf9f2' : '#0a0806'}
        dotColor={theme === 'light' ? '128, 77, 42' : '245, 239, 230'}
        accentColor="176, 111, 59"
        gap={16}
        speed={1.0}
        minRadius={1.1}
        maxRadius={5.6}
      >
        <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-32 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left: Punchy Headline & Discord-Style Dual Pill CTAs */}
          <div className="flex-1 space-y-6 text-center lg:text-left">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#804d2a]/20 border border-[#c8864e]/35 text-[#c8864e] text-xs font-bold tracking-wider uppercase shadow-md shadow-[#804d2a]/15 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-[#c8864e]" />
              <span>{t('hero.badge')}</span>
            </div>

            {/* Giant Bold Headline */}
            <h1 
              className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#fbf7f0] tracking-tight leading-[1.02]"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              {t('hero.title_part1')}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6b98d] via-[#c8864e] to-[#804d2a]">
                {t('hero.title_part2')}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#ded2be] max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {t('hero.subtitle')}
            </p>

            {/* Discord-Style Chunky Pill CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/register"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#c8864e] via-[#b06f3b] to-[#804d2a] hover:brightness-110 text-[#fbf7f0] font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-xl shadow-[#804d2a]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-white/20"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t('hero.cta_primary')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/store/dzair-tech"
                className="px-7 py-4 rounded-full bg-[#18120c]/80 hover:bg-[#241a12] text-[#fbf7f0] border border-[#c8864e]/30 text-sm sm:text-base font-semibold flex items-center gap-2 backdrop-blur-md hover:-translate-y-0.5 transition-all duration-200 shadow-md"
              >
                <span>{t('hero.cta_secondary')}</span>
              </Link>
            </div>

            {/* Trust Checks */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs text-[#a69580] pt-2">
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> {t('hero.trust_trial')}</span>
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> {t('hero.trust_nocard')}</span>
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> {t('hero.trust_wilayas')}</span>
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> {t('hero.trust_couriers')}</span>
            </div>
          </div>

          {/* Right: Cute Interactive Mascot (Akira) with Floating Telemetry Cards */}
          <div className="flex-1 flex justify-center items-center relative w-full max-w-lg">
            
            {/* Background Glow Ring */}
            <div className="absolute w-72 h-72 bg-[#c8864e]/20 rounded-full blur-3xl pointer-events-none" />

            {/* The Akira Robot Mascot */}
            <div className="relative z-10">
              <AkiraMascot size={300} pose="hero" showSpeechBubble={true} />
            </div>

            {/* Floating Telemetry Card 1 (Top Left) */}
            <div className="hidden sm:flex absolute -top-4 -left-6 z-20 bg-[#18120c]/90 border border-[#c8864e]/40 rounded-2xl p-3.5 shadow-2xl backdrop-blur-md items-center gap-3 transform -rotate-3 hover:rotate-0 transition-transform">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-base">
                ✓
              </div>
              <div className="text-left">
                <div className="text-[10px] uppercase font-bold text-emerald-400">Livré à Oran (31)</div>
                <div className="text-xs font-black text-[#fbf7f0] font-mono">+7,800 DZD encaissés</div>
              </div>
            </div>

            {/* Floating Telemetry Card 2 (Top Right) */}
            <div className="hidden sm:flex absolute top-6 -right-6 z-20 bg-[#18120c]/90 border border-[#804d2a]/50 rounded-2xl p-3.5 shadow-2xl backdrop-blur-md items-center gap-3 transform rotate-3 hover:rotate-0 transition-transform">
              <div className="w-9 h-9 rounded-xl bg-[#804d2a]/30 text-[#c8864e] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] uppercase font-bold text-[#c8864e]">Anti-Retour Score</div>
                <div className="text-xs font-black text-[#fbf7f0] font-mono">98/100 · Sécurisé</div>
              </div>
            </div>

            {/* Floating Telemetry Card 3 (Bottom Center) */}
            <div className="hidden sm:flex absolute -bottom-6 right-2 z-20 bg-[#18120c]/90 border border-[#c8864e]/30 rounded-2xl p-3 shadow-xl backdrop-blur-md items-center gap-2.5 transform -rotate-2 hover:rotate-0 transition-transform">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-semibold text-[#ded2be]">
                Yalidine & ZR Express <strong className="text-[#fbf7f0]">API Connectée</strong>
              </span>
            </div>

          </div>

        </section>
      </HalftoneWaveBackground>

      {/* ========================================================
          2. DISCORD-STYLE BENTO SECTION: LIVE SIMULATOR
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-16">
        
        {/* Section 01: Live Interactive Phone Risk Engine */}
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center shadow-2xl relative overflow-hidden">
          
          {/* Copy */}
          <div className="space-y-5">
            <span className="text-xs uppercase font-extrabold tracking-wider text-[#c8864e]">
              01 / Protection Anti-Retour
            </span>
            <h2 
              className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight leading-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Un espace où chaque commande est vérifiée.
            </h2>
            <p className="text-sm sm:text-base text-[#ded2be] leading-relaxed">
              Akira analyse instantanément l'opérateur (Ooredoo, Mobilis, Djezzy), la wilaya et le comportement d'achat pour vous dire si vous devez expédier en toute confiance ou demander confirmation.
            </p>

            <div className="space-y-3 pt-2 text-xs sm:text-sm text-[#ded2be]">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">✓</div>
                <span>Détection immédiate des faux numéros et commandes en double</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">✓</div>
                <span>Orientation automatique vers le Stop-Desk dans les zones à faible taux</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">✓</div>
                <span>Économisez en moyenne 950 DZD de frais de retour par colis</span>
              </div>
            </div>
          </div>

          {/* Interactive Calculator Card */}
          <div className="bg-[#18120c] border border-[#c8864e]/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-[rgba(230,185,141,0.12)]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#c8864e] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" /> Simulateur Live Akira
              </span>
              <span className="text-xs text-[#a69580] font-mono">Algérie 58W</span>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[#ded2be] mb-1.5 font-bold uppercase text-[11px]">Numéro Mobile Acheteur (DZ)</label>
                <div className="relative">
                  <input
                    type="text"
                    value={testPhone}
                    onChange={(e) => setTestPhone(e.target.value)}
                    placeholder="0550123489"
                    className="w-full px-4 py-3 rounded-2xl bg-[#0f0b08] border border-[#c8864e]/30 text-[#fbf7f0] font-mono text-sm outline-none focus:border-[#c8864e] transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#804d2a]/30 border border-[#c8864e]/40 text-[#c8864e] font-bold text-[10px]">
                    {phoneCarrier}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#ded2be] mb-1.5 font-bold uppercase text-[11px]">Wilaya</label>
                  <select
                    value={testWilaya}
                    onChange={(e) => setTestWilaya(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#0f0b08] border border-[#c8864e]/30 text-[#fbf7f0] text-xs outline-none"
                  >
                    {ALGERIA_WILAYAS.slice(0, 16).map(w => (
                      <option key={w.code} value={w.code}>{w.code} · {w.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[#ded2be] mb-1.5 font-bold uppercase text-[11px]">Mode Livraison</label>
                  <select
                    value={testDeliveryType}
                    onChange={(e) => setTestDeliveryType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#0f0b08] border border-[#c8864e]/30 text-[#fbf7f0] text-xs outline-none"
                  >
                    <option value="Home">À Domicile</option>
                    <option value="Stop-Desk">Stop-Desk (Bureau)</option>
                  </select>
                </div>
              </div>

              {/* Dynamic Score Verdict */}
              <div className="p-4 rounded-2xl bg-[#221711] border border-[#804d2a]/50 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase font-bold text-[#e6b98d]">Score de Confiance</div>
                  <div className="text-2xl font-black font-mono text-[#fbf7f0] mt-0.5">
                    {score}/100
                  </div>
                </div>
                <span className={`px-3 py-1.5 rounded-full font-bold text-xs uppercase ${
                  score >= 80 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                  score >= 60 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                  'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                }`}>
                  {score >= 80 ? 'Expédition Sûre' : score >= 60 ? 'Vérifier WhatsApp' : 'Risque Élevé'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setTestPhone('0661' + Math.floor(100000 + Math.random() * 900000))}
                className="w-full py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-bold text-[#ded2be] hover:text-[#fbf7f0] transition"
              >
                Générer un autre numéro test 🎲
              </button>
            </div>
          </div>

        </div>

        {/* Section 02: WhatsApp Recovery & Conversational Flow */}
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center shadow-2xl relative overflow-hidden">
          
          {/* Interactive Simulated WhatsApp Chat */}
          <div className="order-2 lg:order-1 bg-[#101410] border border-emerald-500/25 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl font-sans">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-500/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                  💬
                </div>
                <div>
                  <div className="text-xs font-bold text-[#fbf7f0]">Akira Assistant WhatsApp</div>
                  <div className="text-[11px] text-emerald-400">En ligne • Réponse instantanée</div>
                </div>
              </div>
              <span className="text-[10px] text-[#a69580] font-mono">14:32</span>
            </div>

            {/* Chat Messages */}
            <div className="space-y-3 text-xs py-2">
              <div className="p-3.5 rounded-2xl bg-[#1b261b] text-[#fbf7f0] max-w-[85%] space-y-1">
                <p className="m-0 leading-relaxed">
                  Salam Mohamed ! Votre commande <strong>Pack Tech Pro (7,500 DZD)</strong> est prête pour expédition vers <strong>Bab Ezzouar</strong>. 🚚
                </p>
                <div className="text-[10px] text-emerald-400/80 text-right">14:32 ✓✓</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#283828] text-[#fbf7f0] max-w-[85%] ml-auto space-y-1">
                <p className="m-0 leading-relaxed">
                  Oui parfait ! Merci d'appeler 30 minutes avant d'arriver svp. 👍
                </p>
                <div className="text-[10px] text-white/50 text-right">14:33 ✓✓</div>
              </div>

              {confirmedOrder ? (
                <div className="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-center font-bold text-xs animate-in zoom-in-95">
                  ✓ Commande Confirmée & Transmise à Yalidine Express !
                </div>
              ) : (
                <button
                  onClick={() => setConfirmedOrder(true)}
                  className="w-full py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-lg shadow-emerald-900/30 cursor-pointer"
                >
                  Simuler la confirmation automatique WhatsApp ✨
                </button>
              )}
            </div>
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2 space-y-5">
            <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-400">
              02 / Communication & WhatsApp
            </span>
            <h2 
              className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight leading-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Discutez directement avec vos acheteurs.
            </h2>
            <p className="text-sm sm:text-base text-[#ded2be] leading-relaxed">
              En Algérie, 80% des décisions d'achat se confirment sur WhatsApp. Akira transforme les paniers abandonnés en commandes fermes avec des relances intelligentes pré-remplies.
            </p>
            <div className="pt-2">
              <Link
                to="/dashboard/whatsapp"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#c8864e] hover:text-[#fbf7f0] transition"
              >
                <span>Découvrir le module WhatsApp & Paniers Abandonnés</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* Section 03: Multi-Carrier Routing (Yalidine vs ZR Express) */}
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 lg:p-16 space-y-10 shadow-2xl">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-wider text-[#c8864e]">
              03 / Logistique 58 Wilayas
            </span>
            <h2 
              className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Yalidine ou ZR Express ? Akira choisit le vainqueur.
            </h2>
            <p className="text-sm sm:text-base text-[#ded2be]">
              Finies les devinettes. Akira route chaque colis vers le transporteur le plus rapide et le plus fiable selon la commune de destination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#18120c] border border-[#c8864e]/20 hover:border-[#c8864e]/50 rounded-3xl p-6 sm:p-8 space-y-4 transition-all">
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono text-[#c8864e] font-bold">API DIRECTE</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">Urbain & Stop-Desk</span>
              </div>
              <h3 className="text-2xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>Yalidine Express</h3>
              <p className="text-xs text-[#ded2be] leading-relaxed">
                Parfait pour les centres urbains du Nord et les retraits en bureau. Traitement hub ultra-rapide et génération de bordereaux 100% automatisée.
              </p>
              <div className="pt-2 text-xs font-mono text-[#c8864e]">Livraison : 24h – 48h</div>
            </div>

            <div className="bg-[#18120c] border border-[#c8864e]/20 hover:border-[#c8864e]/50 rounded-3xl p-6 sm:p-8 space-y-4 transition-all">
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono text-[#c8864e] font-bold">API DIRECTE</span>
                <span className="px-2 py-0.5 rounded-full bg-[#804d2a]/30 text-[#e6b98d] text-[10px] font-bold">Hauts-Plateaux & Sud</span>
              </div>
              <h3 className="text-2xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>ZR Express</h3>
              <p className="text-xs text-[#ded2be] leading-relaxed">
                Excellente couverture à domicile dans les wilayas intérieures et du Grand Sud avec suivi télémétrique des coursiers en temps réel.
              </p>
              <div className="pt-2 text-xs font-mono text-[#c8864e]">Livraison : 48h – 72h</div>
            </div>

            <div className="bg-[#18120c] border border-[#c8864e]/20 hover:border-[#c8864e]/50 rounded-3xl p-6 sm:p-8 space-y-4 transition-all">
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono text-[#c8864e] font-bold">FLOTTE PRIVÉE</span>
                <span className="px-2 py-0.5 rounded-full bg-white/[0.08] text-[#ded2be] text-[10px] font-bold">Motos & Livraisons</span>
              </div>
              <h3 className="text-2xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>Livreurs Locaux</h3>
              <p className="text-xs text-[#ded2be] leading-relaxed">
                Gérez vos propres livreurs moto à Alger, Blida ou Oran avec feuilles de route mobiles et encaissement en fin de tournée.
              </p>
              <div className="pt-2 text-xs font-mono text-[#c8864e]">Livraison : Le jour même (H+4)</div>
            </div>
          </div>
        </div>

        {/* Section 04: Interactive Profit Simulator */}
        <div className="bg-[#18120c] border border-[#c8864e]/30 rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 lg:p-16 space-y-8 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-wider text-[#c8864e]">
              04 / Simulateur de Rentabilité
            </span>
            <h2 
              className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Combien perdez-vous en colis retournés ?
            </h2>
            <p className="text-xs sm:text-sm text-[#ded2be]">
              Déplacez les curseurs pour estimer l'argent liquide sauvé chaque mois en éliminant les frais de retour inutiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold text-[#ded2be] mb-2">
                  <span>Colis expédiés par mois</span>
                  <span className="font-mono text-[#c8864e] text-sm">{monthlyOrders.toLocaleString()} commandes</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="5000"
                  step="100"
                  value={monthlyOrders}
                  onChange={(e) => setMonthlyOrders(Number(e.target.value))}
                  className="w-full accent-[#c8864e] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-[#ded2be] mb-2">
                  <span>Taux de retour actuel</span>
                  <span className="font-mono text-rose-400 text-sm">{currentReturnRate}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="45"
                  step="1"
                  value={currentReturnRate}
                  onChange={(e) => setCurrentReturnRate(Number(e.target.value))}
                  className="w-full accent-[#c8864e] cursor-pointer"
                />
              </div>
            </div>

            <div className="bg-[#221711] border border-[#c8864e]/40 rounded-3xl p-6 text-center space-y-2">
              <span className="text-xs font-bold text-[#e6b98d] uppercase tracking-wider">
                Économies Mensuelles Estimées
              </span>
              <div 
                className="text-4xl sm:text-5xl font-black text-[#c8864e] font-mono tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                +{estimatedSavings.dzdSaved.toLocaleString()} <span className="text-lg text-[#fbf7f0]">DZD</span>
              </div>
              <p className="text-xs text-[#ded2be]">
                Soit environ <strong className="text-[#fbf7f0]">{estimatedSavings.parcelsSaved} colis</strong> sauvés des frais de retour aller-retour chaque mois.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="text-center space-y-2 mb-8">
            <span className="text-xs font-bold text-[#c8864e] uppercase tracking-wider">FAQ</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Syne, sans-serif' }}>
              Questions Fréquentes des Marchands
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map(([q, a], idx) => (
              <div 
                key={idx}
                className="bg-[#140f0b] border border-[rgba(230,185,141,0.14)] rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left text-xs sm:text-sm font-bold text-[#fbf7f0] hover:text-[#c8864e] transition"
                >
                  <span>{q}</span>
                  {openFaq === idx ? <ChevronUp className="w-4 h-4 text-[#c8864e]" /> : <ChevronDown className="w-4 h-4 text-[#a69580]" />}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-xs text-[#ded2be] leading-relaxed border-t border-[rgba(230,185,141,0.08)] pt-3">
                    {a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ========================================================
          3. DISCORD-STYLE MASSIVE BOTTOM BANNER (CALL TO ACTION)
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24 sm:pb-32">
        <div className="bg-gradient-to-br from-[#24160e] via-[#16110c] to-[#0a0806] border border-[#c8864e]/40 rounded-[36px] sm:rounded-[48px] p-8 sm:p-14 lg:p-20 text-center space-y-8 shadow-2xl relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#c8864e]/15 rounded-full blur-3xl pointer-events-none" />

          {/* Akira Mascot Waving */}
          <div className="flex justify-center relative z-10">
            <AkiraMascot size={180} pose="waving" showSpeechBubble={false} />
          </div>

          <div className="space-y-3 max-w-2xl mx-auto relative z-10">
            <h2 
              className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#fbf7f0] tracking-tight leading-tight"
              style={{ fontFamily: 'Cabinet Grotesk, Syne, sans-serif' }}
            >
              Prêt à transformer votre Cash-on-Delivery ?
            </h2>
            <p className="text-sm sm:text-base text-[#ded2be] max-w-xl mx-auto leading-relaxed">
              Rejoignez plus de 1,200 marchands algériens qui sécurisent chaque expédition et maximisent leur marge nette dès le premier jour.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
            <Link
              to="/register"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#c8864e] via-[#b06f3b] to-[#804d2a] hover:brightness-110 text-[#fbf7f0] font-bold text-sm sm:text-base flex items-center gap-2 shadow-xl shadow-[#804d2a]/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Démarrer l'essai gratuit de 14 jours</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="text-xs text-[#a69580] relative z-10">
            14 jours d'essai sans engagement • Sans carte bancaire • 58 Wilayas pré-configurées
          </div>

        </div>
      </section>

    </div>
  );
}
