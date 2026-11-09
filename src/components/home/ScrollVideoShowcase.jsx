import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, MessageCircle, Truck, Sparkles, CheckCircle2, ArrowRight, Play, Pause, Zap, Check, PhoneCall, ExternalLink } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import AkiraMascot from '../common/AkiraMascot';

export default function ScrollVideoShowcase() {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';

  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const containerRef = useRef(null);

  // Auto-play timer for smooth video-like progression if user is idling
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Scroll spy to update step based on scroll position within this section
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalH = containerRef.current.offsetHeight - window.innerHeight;
      if (totalH <= 0) return;
      
      const currentY = -rect.top;
      const progress = Math.max(0, Math.min(1, currentY / totalH));

      if (progress < 0.33) {
        setActiveStep(0);
      } else if (progress < 0.66) {
        setActiveStep(1);
      } else {
        setActiveStep(2);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    {
      num: "01",
      title: isAr ? "الفحص والتنبؤ بالطرود الراجعة" : isEn ? "Predictive Anti-Return Scoring" : "Scoring Anti-Retour Instantané",
      subtitle: isAr ? "تحليل فوري للهاتف والشبكة في 0.3 ثانية" : isEn ? "0.3s phone & network carrier diagnostic" : "Diagnostic opérateur et fiabilité en 0.3s",
      desc: isAr 
        ? "أكيرا يفحص رقم الزبون عبر شبكات جازي، أوريدو وموبيليس للكشف الفوري عن الأرقام الوهمية أو الزبائن كثيري الإلغاء قبل شحن الطرد."
        : isEn
        ? "Akira inspects client phone numbers across Mobilis, Djezzy, and Ooredoo to spot fake orders and high-return addresses before you ship."
        : "Akira analyse le préfixe, l'opérateur et la joignabilité réelle de la ligne algérienne (Mobilis, Djezzy, Ooredoo) pour neutraliser les commandes fantômes.",
      badge: isAr ? "تحليل فوري 96/100" : isEn ? "96/100 Telemetry Score" : "Score Fiabilité 96/100",
      action: isAr ? "فحص رقم تجريبي" : isEn ? "Test phone number" : "Tester un numéro"
    },
    {
      num: "02",
      title: isAr ? "تأكيد الطلبيات عبر واتساب بالدارجة" : isEn ? "Automated WhatsApp Confirmation" : "Validation WhatsApp en Darija",
      subtitle: isAr ? "محادثة ذكية بالدارجة الجزائرية الطبيعية" : isEn ? "Native Algerian Darija conversational AI" : "Conversation naturelle en Darija algérienne",
      desc: isAr 
        ? "روبوت أكيرا يرسل رسالة فورية ومخصصة للزبون عبر واتساب لتأكيد العنوان وتحديد وقت التوصيل دون الحاجة للاتصال اليدوي المرهق."
        : isEn
        ? "Akira sends instant, friendly confirmation messages in Algerian Darija, confirming addresses and stop-desk delivery without manual calls."
        : "Un robot bienveillant engage le client en Darija authentique sur WhatsApp : il valide la commune exacte, le mode Stop-Desk et l'heure de livraison.",
      badge: isAr ? "نسبة رد 84%" : isEn ? "84% Reply Rate" : "84% Taux de Réponse",
      action: isAr ? "عرض المحادثة" : isEn ? "Preview chat" : "Voir la conversation"
    },
    {
      num: "03",
      title: isAr ? "بوالص الشحن ورابط يليدين وZR" : isEn ? "Thermal Labels & Carrier Sync" : "Bordereau Thermique & Synchro API",
      subtitle: isAr ? "طباعة بوالص الشحن بضغطة زر واحدة" : isEn ? "One-click 10x15 thermal barcode labels" : "Impression 10x15cm et routage 58 wilayas",
      desc: isAr 
        ? "توليد بوالص الشحن بالكود بار مع الربط المباشر مع يليدين، زر إكسبريس ومايسترو لتسليم الطرود بسرعة وتتبعها خطوة بخطوة."
        : isEn
        ? "Instantly generate compliant thermal shipping labels with direct Yalidine and ZR Express API integration, ready for pickup in 1 click."
        : "Génération instantanée du bordereau avec code-barre 128 certifié. Transmission automatique du colis dans les comptes Yalidine et ZR Express.",
      badge: isAr ? "ربط رسمي 58 ولاية" : isEn ? "58 Wilayas Certified" : "Certifié 58 Wilayas",
      action: isAr ? "طباعة البوليصة" : isEn ? "Print thermal label" : "Imprimer bordereau"
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative bg-[#070605] border-y border-[rgba(230,185,141,0.12)] min-h-[160vh] lg:min-h-[260vh] py-12 lg:py-0 selection:bg-[#804d2a] selection:text-[#fcfaf6]"
      id="akira-engine-scroll"
    >
      {/* Background Subtle Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 start-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#804d2a]/10 via-[#c8864e]/5 to-transparent blur-[140px] rounded-full" />
      </div>

      {/* Sticky Frame: Pins on screen on Desktop */}
      <div className="lg:sticky lg:top-20 lg:h-[calc(100vh-100px)] flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Header Kicker with Video Timeline Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[rgba(230,185,141,0.14)] mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b140e] border border-[#c8864e]/30 text-xs font-semibold text-[#c8864e]">
              <Zap className="w-3.5 h-3.5 text-[#c8864e]" />
              <span>{isAr ? "محرك أكيرا الميداني • الانتقال التلقائي" : isEn ? "Akira Pipeline Engine • Scroll Simulation" : "Moteur de Flux Akira • Défilement Guidé"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#fcfaf6] tracking-tight mt-2 font-display">
              {isAr ? "شاهد كيف يحمي أكيرا أرباحك خطوة بخطوة" : isEn ? "Watch Akira secure your delivery in 3 live steps" : "Le cycle complet d'une commande sans retour"}
            </h2>
          </div>

          {/* Video Scrub / Status Control */}
          <div className="flex items-center gap-3 bg-[#120d09] border border-[rgba(230,185,141,0.18)] px-4 py-2 rounded-2xl shadow-lg">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-8 h-8 rounded-xl bg-[#221710] hover:bg-[#2c1d14] border border-[#c8864e]/40 flex items-center justify-center text-[#c8864e] transition cursor-pointer"
              aria-label={isPlaying ? "Pause timeline" : "Play timeline"}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>
            <div className="text-[11px] font-mono text-[#ded2be]">
              <span className="text-[#c8864e] font-bold">0{activeStep + 1}</span> / 03
              <span className="hidden sm:inline-block text-[#8c8278] ml-2 rtl:mr-2">
                {activeStep === 0 ? "// TELEMETRY" : activeStep === 1 ? "// WHATSAPP" : "// COURIER API"}
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Split: Steps with Following Mascot (Left) & Cinematic Preview (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT: 3 Steps with Following Akira Mascot Rail */}
          <div className="lg:col-span-5 relative space-y-4">
            
            {/* Mascot Tracker Badge that moves with activeStep */}
            <div className="hidden lg:flex items-center gap-3 p-3 rounded-2xl bg-[#1a120b] border border-[#c8864e]/40 shadow-xl mb-4 transition-all duration-500">
              <div className="w-10 h-10 rounded-xl bg-[#2a1a10] border border-[#c8864e]/50 flex items-center justify-center overflow-hidden shrink-0">
                <AkiraMascot size={36} pose="avatar" showSpeechBubble={false} interactive={false} />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#fcfaf6] flex items-center gap-2">
                  <span>{isAr ? "أكيرا يرافق شحنتك" : isEn ? "Akira Tracking Step" : "Akira surveille cette étape"}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <div className="text-[11px] text-[#c8864e] truncate">
                  {steps[activeStep].title}
                </div>
              </div>
            </div>

            {/* Steps Vertical Rail */}
            <div className="space-y-3 relative">
              {steps.map((st, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={st.num}
                    onClick={() => {
                      setActiveStep(idx);
                      setIsPlaying(false);
                    }}
                    className={`w-full text-start p-5 rounded-2xl border transition-all duration-400 cursor-pointer flex flex-col gap-2 relative overflow-hidden ${
                      isActive 
                        ? 'bg-[#18110b] border-[#c8864e] shadow-xl shadow-[#804d2a]/20 translate-x-1 rtl:-translate-x-1' 
                        : 'bg-[#100c08]/60 border-[rgba(230,185,141,0.1)] hover:border-[rgba(230,185,141,0.25)] hover:bg-[#140e0a]'
                    }`}
                  >
                    {/* Active Indicator Bar on the side */}
                    {isActive && (
                      <div className="absolute top-0 bottom-0 start-0 w-1.5 bg-gradient-to-b from-[#df9c63] to-[#804d2a]" />
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                          isActive ? 'bg-[#804d2a] text-[#fcfaf6]' : 'bg-[#1b140e] text-[#8c8278]'
                        }`}>
                          {st.num}
                        </span>
                        <h3 className={`text-sm sm:text-base font-bold tracking-tight ${
                          isActive ? 'text-[#fcfaf6]' : 'text-[#a69c90]'
                        }`}>
                          {st.title}
                        </h3>
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                        isActive 
                          ? 'bg-[#804d2a]/20 border-[#c8864e]/40 text-[#c8864e]' 
                          : 'bg-transparent border-[rgba(230,185,141,0.1)] text-[#706860]'
                      }`}>
                        {st.badge}
                      </span>
                    </div>

                    <p className={`text-xs leading-relaxed ${isActive ? 'text-[#ded2be]' : 'text-[#706860] line-clamp-2'}`}>
                      {st.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Cinematic Simulated Operating Monitor (Transforms like a video) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl bg-gradient-to-b from-[#18120b] to-[#0d0906] border border-[#c8864e]/40 p-4 sm:p-6 shadow-2xl shadow-[#804d2a]/30 overflow-hidden">
              
              {/* Window Topbar */}
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(230,185,141,0.12)] mb-5 text-xs text-[#ded2be]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#804d2a]/60 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-[#c8864e]/50 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/60 inline-block" />
                  <span className="font-mono text-[11px] text-[#8c8278] ml-2 rtl:mr-2">
                    akira-core // v4.2 // live-stream
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ONLINE (0.4ms)</span>
                </div>
              </div>

              {/* STAGE 1: Phone Diagnostic Telemetry */}
              {activeStep === 0 && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-[#120d09] border border-[#c8864e]/30">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#8c8278] tracking-wider block">
                        {isAr ? "رقم الهاتف المفحوص" : "Numéro à l'examen"}
                      </span>
                      <div className="text-lg font-mono font-bold text-[#fcfaf6] mt-0.5">
                        +213 550 •• •• 89
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold inline-flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        Ooredoo DZ
                      </span>
                      <div className="text-[10px] text-[#8c8278] mt-1 font-mono">
                        HLR Verified • Bab Ezzouar (16)
                      </div>
                    </div>
                  </div>

                  {/* Anti-Retour Scoring Card */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#140e0a] border border-[rgba(230,185,141,0.12)]">
                      <span className="text-[10px] text-[#8c8278] block">{isAr ? "درجة الثقة" : "Score de Confiance"}</span>
                      <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-1">96/100</div>
                      <span className="text-[10px] text-emerald-400/80 font-medium">{isAr ? "خطر منعدم" : "Risque Faible"}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#140e0a] border border-[rgba(230,185,141,0.12)]">
                      <span className="text-[10px] text-[#8c8278] block">{isAr ? "نسبة نجاح الولاية" : "Taux Wilaya 16"}</span>
                      <div className="text-2xl font-mono font-extrabold text-[#c8864e] mt-1">94.8%</div>
                      <span className="text-[10px] text-[#ded2be]">{isAr ? "الجزائر العاصمة" : "Alger Grand Nord"}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#140e0a] border border-[rgba(230,185,141,0.12)]">
                      <span className="text-[10px] text-[#8c8278] block">{isAr ? "توصية التوصيل" : "Mode Recommandé"}</span>
                      <div className="text-sm font-bold text-[#fcfaf6] mt-2">Stop-Desk ✓</div>
                      <span className="text-[10px] text-emerald-400 font-mono">-350 DZD coût</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#1b130c] border border-[#c8864e]/20 text-xs text-[#ded2be] flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      {isAr 
                        ? "الزبون موثوق: 8 طلبيات سابقة مستلمة في الموعد بدون أي إرجاع." 
                        : "Client vérifié : 8 commandes honorées cette année. Aucun retour enregistré."}
                    </span>
                  </div>
                </div>
              )}

              {/* STAGE 2: Real-time WhatsApp Darija Dialog */}
              {activeStep === 1 && (
                <div className="space-y-3 animate-in fade-in duration-300">
                  <div className="p-2.5 rounded-xl bg-[#0b1410] border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-400">
                    <span className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      <strong>WhatsApp API Business • Darija DZ</strong>
                    </span>
                    <span className="text-[10px] font-mono">11:42 AM</span>
                  </div>

                  <div className="space-y-2.5 bg-[#090e0b] p-3.5 rounded-2xl border border-emerald-950/60 max-h-56 overflow-y-auto">
                    {/* Bot Message */}
                    <div className="flex gap-2 max-w-[85%]">
                      <div className="w-6 h-6 rounded-full bg-[#1e2d24] flex items-center justify-center shrink-0 text-emerald-400 text-[10px] font-bold">
                        A
                      </div>
                      <div className="p-3 rounded-2xl rounded-tl-none bg-[#14231b] border border-emerald-500/20 text-xs text-[#e4ede7] leading-relaxed">
                        {isAr
                          ? "سلام خويا أمين! طلبيتك رقم #8419 راهي واجدة للبلدية: باب الزوار (الجزائر). تحب تستلمها من المكتب ولا نوصلوها للدار؟ 📦"
                          : "Salam Khouya Amine ! Votre commande #8419 pour Bab Ezzouar (Alger) est prête. Préférez-vous la livraison à Domicile ou au Stop-Desk ? 📦"}
                      </div>
                    </div>

                    {/* Customer Reply */}
                    <div className="flex gap-2 max-w-[80%] ml-auto rtl:ml-0 rtl:mr-auto justify-end">
                      <div className="p-3 rounded-2xl rounded-tr-none bg-[#1d3527] text-xs text-white leading-relaxed">
                        {isAr
                          ? "سلام أخي، نحب نستلم من مكتب باب الزوار، هكذا خير ربي يحفظك!"
                          : "Salam ! Au bureau Yalidine de Bab Ezzouar svp, c'est plus rapide pour moi. Merci !"}
                        <div className="text-[9px] text-emerald-300 text-end mt-1 font-mono">11:43 AM ✓✓</div>
                      </div>
                    </div>

                    {/* Bot Confirmation */}
                    <div className="flex gap-2 max-w-[85%]">
                      <div className="w-6 h-6 rounded-full bg-[#1e2d24] flex items-center justify-center shrink-0 text-emerald-400 text-[10px] font-bold">
                        A
                      </div>
                      <div className="p-2.5 rounded-2xl rounded-tl-none bg-[#14231b] border border-emerald-500/20 text-xs text-[#e4ede7]">
                        {isAr
                          ? "تم الحجز بنجاح! البوليصة طبعت ورقم التتبع راه في طريقو ليك ✨"
                          : "C'est validé ! Bordereau imprimé et tracking prêt. Livraison demain 14h. ✨"}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 3: Yalidine / ZR Express Thermal Barcode Label */}
              {activeStep === 2 && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="bg-[#fcfaf6] text-[#070605] p-5 rounded-2xl border-2 border-[#1a120b] shadow-xl font-mono text-xs">
                    <div className="flex justify-between items-start border-b-2 border-black pb-2.5">
                      <div>
                        <div className="text-base font-black tracking-tight">YALIDINE EXPRESS</div>
                        <div className="text-[10px] text-zinc-600 font-bold uppercase">Bordereau Stop-Desk Officiel</div>
                      </div>
                      <div className="text-end">
                        <span className="text-xs font-black px-2 py-0.5 bg-black text-white rounded">WILAYA 16</span>
                        <div className="text-[10px] font-bold mt-1">BAB EZZOUAR</div>
                      </div>
                    </div>

                    <div className="py-3 grid grid-cols-2 gap-2 border-b border-zinc-300 text-[11px]">
                      <div>
                        <span className="text-[9px] text-zinc-500 uppercase block">Destinataire:</span>
                        <strong>Amine B.</strong>
                        <div className="text-[10px] text-zinc-600">+213 550 •• •• 89</div>
                      </div>
                      <div className="text-end">
                        <span className="text-[9px] text-zinc-500 uppercase block">Montant COD à Encaisser:</span>
                        <strong className="text-sm font-black text-emerald-700">6 800 DZD</strong>
                      </div>
                    </div>

                    {/* Barcode Graphic */}
                    <div className="py-2.5 text-center">
                      <div className="font-mono text-xl tracking-[0.25em] font-black scale-y-125 select-none">
                        ||||| | |||| || |||||| | ||| || |||
                      </div>
                      <div className="text-[10px] font-mono tracking-widest text-zinc-700 mt-1">
                        YAL-16-904812-DZ
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#ded2be] pt-1">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      {isAr ? "مرسل ومسجل في حساب يليدين" : "Synchronisé avec l'API Yalidine"}
                    </span>
                    <span className="text-[#c8864e] font-mono">Statut: Prêt à ramasser</span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
