import React, { useState, useEffect, useRef } from 'react';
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
  DollarSign,
  ChevronRight,
  Zap,
  RotateCcw
} from 'lucide-react';
import HalftoneWaveBackground from '../../components/common/HalftoneWaveBackground';
import AkiraMascot from '../../components/common/AkiraMascot';
import { useAkira } from '../../context/AkiraContext';

export default function HomePage() {
  const { theme, language } = useAkira();
  const isAr = language === 'ar';

  // Interactive step states
  const [testNumber, setTestNumber] = useState('0550123489');
  const [waConfirmed, setWaConfirmed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Active section tracking for Akira flight companion
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = totalScroll > 0 ? currentScroll / totalScroll : 0;
      setScrollProgress(progress);

      // Section thresholds
      if (progress < 0.18) setActiveSection(0);
      else if (progress < 0.42) setActiveSection(1);
      else if (progress < 0.68) setActiveSection(2);
      else if (progress < 0.88) setActiveSection(3);
      else setActiveSection(4);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mascot dynamic messages as user scrolls down
  const mascotSpeechFr = [
    "Salam ! Fais défiler, je te montre comment on sécurise tes commandes ! 🦊✨",
    "Étape 1 : Regarde, on bloque les faux numéros direct pour ne pas payer la livraison pour rien ! 🛡️",
    "Étape 2 : L'acheteur clique sur Confirmer sur WhatsApp en 2 secondes ! 💬",
    "Étape 3 : Bordereau Yalidine & ZR Express imprimé, colis en route ! 📦🚚",
    "C'est aussi simple que ça ! Prêt à tester ? C'est gratuit 14 jours ! 🚀"
  ];

  const mascotSpeechAr = [
    "سلام! انزل معي لنكتشف كيف نحمي أرباح تجارتك خطوة بخطوة! 🦊✨",
    "الخطوة 1: نكشف الأرقام الوهمية فوراً لتفادي دفع مصاريف الشحن باطلاً! 🛡️",
    "الخطوة 2: الزبون يؤكد طلبيته على واتساب بنقرة واحدة بدون اتصال! 💬",
    "الخطوة 3: بوردرو يليدين وزر إكسبريس مطبوع والطرد في طريقه! 📦🚚",
    "الأمر في غاية البساطة! جاهز لتجربته مجاناً لمدة 14 يوماً؟ 🚀"
  ];

  const mascotSpeech = isAr ? mascotSpeechAr : mascotSpeechFr;

  // Phone operator check
  const isPhoneValid = /^(05|06|07)\d{8}$/.test(testNumber.replace(/\s/g, ''));
  const phoneOperator = testNumber.startsWith('05') ? 'Ooredoo DZ' : testNumber.startsWith('06') ? 'Mobilis DZ' : testNumber.startsWith('07') ? 'Djezzy DZ' : 'Inconnu';

  return (
    <div className="akira-home font-sans text-[#fbf7f0] min-h-screen relative selection:bg-[#804d2a] selection:text-white">
      
      {/* ========================================================
          SCROLLING FLYING ROBOT COMPANION (Akira follows you)
      ======================================================== */}
      <div 
        className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col items-end pointer-events-auto transition-transform duration-300"
        style={{
          transform: `translateY(${Math.sin(scrollProgress * 10) * 6}px)`
        }}
      >
        {/* Dynamic speech bubble following the scroll */}
        <div className="mb-3 max-w-[280px] bg-[#18120c]/95 border border-[#c8864e]/50 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl text-xs text-[#ded2be] leading-snug animate-in fade-in zoom-in-95">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <strong className="text-[10px] uppercase font-bold text-[#c8864e]">Akira en vol 🦊</strong>
          </div>
          <p className="m-0 text-[#fbf7f0] font-medium text-[11px]">
            {mascotSpeech[activeSection]}
          </p>
        </div>

        {/* Floating Akira in flight mode */}
        <div className="relative group cursor-pointer hover:scale-105 transition-transform">
          <AkiraMascot size={78} pose="avatar" showSpeechBubble={false} />
          {/* Thruster exhaust glow */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-3 bg-gradient-to-b from-[#c8864e] to-transparent rounded-full blur-xs opacity-80 animate-pulse" />
        </div>
      </div>

      {/* ========================================================
          1. HERO SECTION WITH CINEMATIC SCROLL-DRIVEN VIDEO WAVE
      ======================================================== */}
      <HalftoneWaveBackground
        bgColor={theme === 'light' ? '#fcf9f2' : '#0a0806'}
        dotColor={theme === 'light' ? '128, 77, 42' : '245, 239, 230'}
        accentColor="200, 134, 78"
        gap={16}
        speed={1.0}
        scrollReactive={true}
        className="pt-24 pb-20 px-6 sm:px-12 relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18130e]/90 border border-[#804d2a]/50 text-[#c8864e] text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-xl mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#c8864e]" />
            <span>{isAr ? 'أكيرا V4.0 • روبوت التجارة الإلكترونية في الجزائر' : 'Akira V4.0 • Le Robot pour le COD en Algérie'}</span>
          </div>

          {/* Giant Ultra-Clean Headline (Outfit Font) */}
          <h1 
            className="text-4xl sm:text-6xl md:text-7xl font-black text-[#fbf7f0] tracking-tight leading-[1.05] max-w-4xl"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {isAr ? (
              <>توقف عن دفع مصاريف الشحن للطلبيات الملغاة.<br /><span className="text-[#c8864e]">بع بثقة، واقبض أموالك.</span></>
            ) : (
              <>Fini les colis refusés.<br /><span className="text-[#c8864e]">Vendez sans stress, encaissez votre argent.</span></>
            )}
          </h1>

          {/* Simple, Non-Confusing Subtitle */}
          <p className="mt-6 text-base sm:text-xl text-[#ded2be] max-w-2xl leading-relaxed font-normal">
            {isAr
              ? 'أكيرا يكشف الأرقام الوهمية، يؤكد الطلبيات على واتساب بنقرة واحدة، ويطبع ملصقات يليدين وزر إكسبريس في ثانية.'
              : 'Akira bloque les faux clients, confirme vos commandes sur WhatsApp en 1 clic et imprime directement vos bordereaux Yalidine & ZR Express.'}
          </p>

          {/* Akira Mascot Greeting */}
          <div className="mt-8">
            <AkiraMascot size={180} pose="hero" showSpeechBubble={false} />
          </div>

          {/* Tactile Pill Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#c8864e] to-[#804d2a] hover:brightness-110 text-white font-bold text-sm sm:text-base tracking-wide shadow-xl shadow-[#804d2a]/40 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>{isAr ? 'ابدأ مجاناً (14 يوماً بدون بطاقة)' : 'Démarrer gratuitement (14 jours sans carte)'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              to="/store/dzair-tech"
              className="px-8 py-4 rounded-full bg-[#18120c] hover:bg-[#221810] text-[#ded2be] hover:text-[#fbf7f0] border border-[rgba(230,185,141,0.25)] font-semibold text-sm sm:text-base transition"
            >
              <span>{isAr ? 'مشاهدة تجربة حية' : 'Voir la boutique démo'}</span>
            </Link>
          </div>

          {/* Simple Trust Points */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#a69580]">
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'الدفع 100% بالدينار DZD' : 'Paiements 100% en DZD'}</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? '58 ولاية متصلة' : '58 Wilayas connectées'}</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> {isAr ? 'يليدين وزر إكسبريس جاهزان' : 'Yalidine & ZR Express prêts'}</span>
          </div>

        </div>
      </HalftoneWaveBackground>

      {/* ========================================================
          3 SIMPLE STEPS (Clean, obvious, zero confusing jargon)
      ======================================================== */}
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-16">
        
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-wider text-[#c8864e]">
            {isAr ? 'كيف يعمل أكيرا ببساطة؟' : 'Comment ça marche ?'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#fbf7f0]" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {isAr ? '3 خطوات واضحة فقط.' : '3 étapes simples. Rien de compliqué.'}
          </h2>
        </div>

        {/* STEP 1: Bloquer les faux clients */}
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.18)] rounded-3xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-2xl">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] flex items-center justify-center font-bold text-sm font-mono">
              01
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {isAr ? 'الخطوة 1: حظر الأرقام الوهمية' : 'Étape 1 : Bloquer les faux clients avant d\'expédier'}
            </h3>
            <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
              {isAr
                ? 'في الجزائر، إذا أرسلت طرداً لزبون لا يجيب، تدفع 1000 دج للناقل دون فائدة. أكيرا يفحص رقم الهاتف فوراً ويتأكد من أنه رقم جزائري حقيقي نشط.'
                : 'En Algérie, si un livreur se déplace pour rien, vous payez les frais de transport dans le vide. Akira vérifie instantanément si le numéro est valide avant que vous ne prépariez le colis.'}
            </p>
          </div>

          {/* Simple interactive tester */}
          <div className="bg-[#18120c] border border-[rgba(230,185,141,0.2)] rounded-2xl p-6 space-y-4 shadow-xl">
            <span className="text-xs font-bold text-[#a69580] uppercase tracking-wider block">
              {isAr ? 'جرب فحص رقم الهاتف :' : 'Testez un numéro mobile algérien :'}
            </span>
            <div className="relative">
              <input
                type="text"
                value={testNumber}
                onChange={(e) => setTestNumber(e.target.value)}
                placeholder="0550123489"
                className="w-full px-4 py-3 rounded-xl bg-[#100b08] border border-[rgba(230,185,141,0.25)] text-[#fbf7f0] font-mono text-sm outline-none focus:border-[#804d2a]"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-[#804d2a]/30 text-[#c8864e] text-[10px] font-bold">
                {phoneOperator}
              </span>
            </div>

            <div className={`p-4 rounded-xl border flex items-center gap-3 text-xs font-bold ${
              isPhoneValid 
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400' 
                : 'bg-rose-500/15 border-rose-500/30 text-rose-400'
            }`}>
              <span className="text-base">{isPhoneValid ? '✓' : '⚠️'}</span>
              <span>
                {isPhoneValid 
                  ? (isAr ? 'رقم جزائري سليم — يمكنك شحن الطلبية بأمان !' : 'Numéro valide — Vous pouvez expédier sans risque !')
                  : (isAr ? 'رقم غير مكتمل أو مشبوه — لا تقم بالشحن !' : 'Numéro suspect ou incomplet — Ne pas expédier !')}
              </span>
            </div>
          </div>
        </div>

        {/* STEP 2: Le client confirme sur WhatsApp */}
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.18)] rounded-3xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-2xl">
          
          {/* Simple simulated chat */}
          <div className="bg-[#0b141a] border border-emerald-500/30 rounded-2xl p-6 space-y-4 shadow-xl order-2 md:order-1">
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                WA
              </div>
              <div>
                <div className="text-xs font-bold text-[#fbf7f0]">Message WhatsApp Automatique</div>
                <div className="text-[10px] text-emerald-400">Délivré en 1 seconde</div>
              </div>
            </div>

            <div className="bg-[#005c4b] text-[#e9edef] rounded-2xl p-3.5 text-xs leading-relaxed space-y-2">
              <p className="m-0">
                Salam Mohamed ! Votre commande de <strong>4,900 DZD</strong> est prête. Merci de cliquer ci-dessous pour confirmer :
              </p>
            </div>

            <button
              onClick={() => setWaConfirmed(!waConfirmed)}
              className={`w-full py-3 rounded-xl font-bold text-xs transition cursor-pointer flex items-center justify-center gap-2 ${
                waConfirmed 
                  ? 'bg-emerald-600 text-white shadow-lg' 
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
              }`}
            >
              <span>{waConfirmed ? '✓ Commande Confirmée par le client !' : '👉 [Confirmer la livraison] (Cliquez ici)'}</span>
            </button>
          </div>

          <div className="space-y-4 order-1 md:order-2">
            <div className="w-10 h-10 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] flex items-center justify-center font-bold text-sm font-mono">
              02
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {isAr ? 'الخطوة 2: الزبون يؤكد على واتساب' : 'Étape 2 : Le client confirme en 1 clic sur WhatsApp'}
            </h3>
            <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
              {isAr
                ? 'لا داعي لقضاء ساعات في الاتصال الهاتفي. يتلقى زبونك رسالة واتساب مع زر أخضر، بنقرة واحدة يؤكد عنوانه ويصبح جاهزاً للاستلام.'
                : 'Plus besoin de passer des dizaines d\'appels téléphoniques épuisants. Votre acheteur reçoit un message avec un bouton. Il clique dessus, la commande est validée.'}
            </p>
          </div>
        </div>

        {/* STEP 3: Bordereau Yalidine & ZR Express prêt */}
        <div className="bg-[#140f0b] border border-[rgba(230,185,141,0.18)] rounded-3xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-2xl">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-[#804d2a]/20 border border-[#804d2a]/40 text-[#c8864e] flex items-center justify-center font-bold text-sm font-mono">
              03
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#fbf7f0]" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {isAr ? 'الخطوة 3: طباعة البوردرو وتسليم الطرد' : 'Étape 3 : Bordereau imprimé, argent encaissé'}
            </h3>
            <p className="text-xs sm:text-sm text-[#ded2be] leading-relaxed">
              {isAr
                ? 'بضغطة واحدة يُطبع ملصق الشحن الحراري مع الباركود لشركة يليدين أو زر إكسبريس. يسلم السائق الطرد ويقبض لك أموالك نقداً.'
                : 'Plus de saisie manuelle. Vos étiquettes d\'expédition avec code-barres s\'impriment en 1 seconde. Le livreur remet le colis et encaisse vos Dinars.'}
            </p>
          </div>

          {/* Simple ticket visual */}
          <div className="bg-white text-black font-mono rounded-2xl p-6 space-y-3 shadow-2xl text-xs">
            <div className="flex justify-between items-center font-bold border-b border-black/20 pb-2">
              <span>YALIDINE / ZR EXPRESS</span>
              <span className="text-[10px] bg-black text-white px-2 py-0.5 rounded">STOP-DESK</span>
            </div>
            <div className="text-[11px] text-gray-800">
              CLIENT : Mohamed Amine · Oran (31)
            </div>
            <div className="text-center font-black text-sm tracking-widest py-2 bg-gray-100 rounded">
              ||||| ||| ||||||| |||| ||
            </div>
            <div className="flex justify-between font-bold border-t border-black/20 pt-2 text-sm">
              <span>MONTANT ENCAISSÉ :</span>
              <span className="text-emerald-700 font-black">+4,900 DZD</span>
            </div>
          </div>
        </div>

      </section>

      {/* ========================================================
          BIG FINAL CTA BANNER
      ======================================================== */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="rounded-[36px] bg-gradient-to-r from-[#24160f] via-[#18120c] to-[#120e0a] border border-[#804d2a]/40 p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex justify-center">
            <AkiraMascot size={130} pose="waving" showSpeechBubble={false} />
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[#fbf7f0] tracking-tight leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {isAr ? 'جاهز لتأمين تجارتك وتوفير مصاريف الشحن؟' : 'Prêt à vendre sans stress en Algérie ?'}
          </h2>

          <p className="text-sm sm:text-base text-[#ded2be] max-w-lg mx-auto">
            {isAr
              ? 'إنشاء حسابك يأخذ دقيقتين فقط. ابدأ الآن مجاناً لمدة 14 يوماً بدون بطاقة بنكية.'
              : 'Créer votre compte prend 2 minutes. Démarrez dès aujourd\'hui sans engagement et sans carte bancaire.'}
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#c8864e] to-[#804d2a] hover:brightness-110 text-white font-bold text-sm sm:text-base tracking-wide shadow-xl shadow-[#804d2a]/40 transition"
            >
              {isAr ? 'إنشاء حساب مجاني الآن' : 'Créer mon compte gratuit'}
            </Link>
            <Link
              to="/dashboard"
              className="px-8 py-4 rounded-full bg-[#18120c] hover:bg-[#221810] text-[#ded2be] hover:text-[#fbf7f0] border border-[rgba(230,185,141,0.25)] font-semibold text-sm sm:text-base transition"
            >
              {isAr ? 'فتح لوحة التحكم' : 'Accéder au Dashboard'}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
