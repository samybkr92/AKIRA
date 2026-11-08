import React, { useState, useEffect } from 'react';
import { Sparkles, MessageCircle, Heart, Zap, Bot, X } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';

/**
 * AkiraMascot — The cute robotic fennec fox companion for the Akira Commerce platform.
 * Inspired by Discord's iconic playful mascots (Wumpus & Clyde), tailored with high-tech
 * Algerian fennec fox traits, warm coffee-caramel plating, and expressive LED animations.
 */
export default function AkiraMascot({
  size = 280,
  pose = 'hero', // 'hero' | 'waving' | 'scanner' | 'mini' | 'avatar'
  showSpeechBubble = true,
  speechText = null,
  interactive = true,
  className = '',
}) {
  const { language, t } = useAkira();
  const [isHovered, setIsHovered] = useState(false);
  const [isWinking, setIsWinking] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [activeSpeechIdx, setActiveSpeechIdx] = useState(0);

  const quotesFr = [
    "Bip-bop ! Je suis Akira, votre copilote robotique pour le Cash-on-Delivery ! 🦊⚡",
    "J'ai scanné 58 wilayas : zéro colis fantôme sous ma garde ! 🛡️",
    "Astuce pro : Le Stop-Desk à Oran et Sétif dépasse les 95% de livraison ! 📦",
    "Yalidine ou ZR Express ? Je route automatiquement vers le plus rapide ! 🚚",
    "Relance WhatsApp magique : 43 paniers récupérés cette semaine ! 💬✨",
    "Cliquez sur moi encore une fois, j'adore les marchands ambitieux ! 💖"
  ];

  const quotesAr = [
    "بيب بوب! أنا أكيرا، روبوتك الذكي لتأمين كل طلبيات الدفع عند الاستلام! 🦊⚡",
    "فحصت الـ 58 ولاية كاملة: لا طرود ملغاة ولا خسائر مع أكيرا! 🛡️",
    "نصيحة ذهبية: الاستلام من المكتب (Stop-Desk) يحقق أعلى نسبة نجاح! 📦",
    "يليدين أو زر إكسبريس؟ أختار لك الناقل الأسرع في كل بلدية! 🚚",
    "استرجاع السلات عبر واتساب يعمل بضغطة زر واحدة! 💬✨",
    "مرحباً بك! أنا جاهز دائماً لمساعدتك في زيادة مبيعاتك! 💖"
  ];

  const currentQuotes = language === 'ar' ? quotesAr : quotesFr;

  // Auto blink every 4-6 seconds
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsWinking(true);
      setTimeout(() => setIsWinking(false), 240);
    }, 4500);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleClick = () => {
    if (!interactive) return;
    setIsWinking(true);
    setTimeout(() => setIsWinking(false), 400);
    setClickCount(prev => prev + 1);
    setActiveSpeechIdx(prev => (prev + 1) % currentQuotes.length);
  };

  const isMini = pose === 'mini';
  const isAvatar = pose === 'avatar';
  const computedSize = isAvatar ? 48 : isMini ? 80 : size;

  return (
    <div 
      className={`relative inline-flex flex-col items-center select-none ${className}`}
      style={{ width: computedSize }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      role={interactive ? 'button' : 'img'}
      aria-label="Akira, le robot fennec mascotte"
    >
      {/* Interactive Speech Bubble (Discord style) */}
      {showSpeechBubble && !isAvatar && (
        <div 
          className={`absolute -top-16 z-20 pointer-events-auto transition-all duration-300 transform ${
            isHovered ? 'scale-105 -translate-y-1' : 'scale-100'
          }`}
          style={{ maxWidth: Math.max(260, computedSize * 0.9) }}
        >
          <div className="relative px-4 py-2.5 rounded-2xl bg-gradient-to-br from-[#201610] to-[#140f0b] border border-[#c8864e]/50 shadow-xl shadow-[#804d2a]/30 text-xs text-[#fbf7f0] font-medium leading-snug text-center backdrop-blur-md">
            <div className="flex items-center justify-center gap-1.5 mb-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#c8864e]">
                Akira Bot v4.0
              </span>
            </div>
            <p className="m-0 text-[11px] sm:text-xs text-[#ded2be]">
              {speechText || currentQuotes[activeSpeechIdx]}
            </p>
            {/* Bubble arrow down */}
            <div 
              className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-3 h-3 bg-[#140f0b] border-r border-b border-[#c8864e]/50 transform rotate-45"
            />
          </div>
        </div>
      )}

      {/* Cute Floating Vector Robot Mascot */}
      <div className={`relative transition-transform duration-500 ${isHovered ? 'scale-105' : ''}`}>
        <svg
          width={computedSize}
          height={computedSize * 1.05}
          viewBox="0 0 240 252"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="filter drop-shadow-[0_15px_30px_rgba(128,77,42,0.35)]"
          style={{
            animation: 'akiraFloat 3.6s ease-in-out infinite'
          }}
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2c1f15" />
              <stop offset="50%" stopColor="#1a120b" />
              <stop offset="100%" stopColor="#0d0906" />
            </linearGradient>

            <linearGradient id="bronzePlating" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#df9c63" />
              <stop offset="45%" stopColor="#c8864e" />
              <stop offset="100%" stopColor="#804d2a" />
            </linearGradient>

            <linearGradient id="earInnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f6d3a8" />
              <stop offset="60%" stopColor="#c8864e" />
              <stop offset="100%" stopColor="#5a3118" />
            </linearGradient>

            <linearGradient id="visorGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a1410" />
              <stop offset="100%" stopColor="#080604" />
            </linearGradient>

            <linearGradient id="eyeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef8ef" />
              <stop offset="100%" stopColor="#c8864e" />
            </linearGradient>

            <linearGradient id="thrustGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#c8864e" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#804d2a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#c8864e" stopOpacity="0" />
            </linearGradient>

            <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="glow" />
              <feComposite in="SourceGraphic" in2="glow" operator="over" />
            </filter>
          </defs>

          {/* Floating Hover Propulsion Particles */}
          <ellipse cx="120" cy="226" rx="34" ry="7" fill="url(#thrustGrad)" filter="url(#glowFilter)" />
          <ellipse cx="120" cy="228" rx="18" ry="4" fill="#fef8ef" opacity="0.6" />

          {/* Robotic Fluffy Tail (Segmented) */}
          <g className="origin-[165px_175px]" style={{ animation: 'akiraTailWag 2.8s ease-in-out infinite' }}>
            {/* Base segment */}
            <path
              d="M155 170 C185 160 208 175 215 195 C205 208 185 202 165 186 Z"
              fill="url(#chassisGrad)"
              stroke="#804d2a"
              strokeWidth="2"
            />
            {/* Bronze joint band */}
            <path
              d="M180 172 C192 176 198 186 195 194"
              stroke="url(#bronzePlating)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Tail fluffy tip with glowing ring */}
            <path
              d="M198 184 C215 178 228 188 230 200 C220 208 206 200 196 193 Z"
              fill="url(#bronzePlating)"
            />
            <circle cx="218" cy="192" r="3.5" fill="#fef8ef" filter="url(#glowFilter)" />
          </g>

          {/* Huge Expressive Fennec Fox Ears (Left Ear) */}
          <g className="origin-[75px_85px]" style={{ animation: isHovered ? 'akiraEarWiggle 0.5s ease-in-out' : 'none' }}>
            {/* Outer shell */}
            <path
              d="M75 80 C60 50 32 18 16 12 C14 36 30 75 60 92 Z"
              fill="url(#chassisGrad)"
              stroke="url(#bronzePlating)"
              strokeWidth="3"
            />
            {/* Inner ear copper circuit plate */}
            <path
              d="M68 76 C56 52 36 26 25 21 C24 38 36 68 58 83 Z"
              fill="url(#earInnerGrad)"
              opacity="0.9"
            />
            {/* Glowing neon audio sensor lines */}
            <path d="M42 46 C48 54 54 64 56 74" stroke="#fef8ef" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
            <path d="M34 36 C42 46 48 58 50 68" stroke="url(#bronzePlating)" strokeWidth="1.5" strokeLinecap="round" />
            {/* Ear tip metallic sensor */}
            <circle cx="18" cy="14" r="3" fill="#c8864e" stroke="#fef8ef" strokeWidth="1" />
          </g>

          {/* Huge Expressive Fennec Fox Ears (Right Ear) */}
          <g className="origin-[165px_85px]" style={{ animation: isHovered ? 'akiraEarWiggle 0.5s ease-in-out 0.1s' : 'none' }}>
            {/* Outer shell */}
            <path
              d="M165 80 C180 50 208 18 224 12 C226 36 210 75 180 92 Z"
              fill="url(#chassisGrad)"
              stroke="url(#bronzePlating)"
              strokeWidth="3"
            />
            {/* Inner ear copper circuit plate */}
            <path
              d="M172 76 C184 52 204 26 215 21 C216 38 204 68 182 83 Z"
              fill="url(#earInnerGrad)"
              opacity="0.9"
            />
            {/* Glowing neon audio sensor lines */}
            <path d="M198 46 C192 54 186 64 184 74" stroke="#fef8ef" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
            <path d="M206 36 C198 46 192 58 190 68" stroke="url(#bronzePlating)" strokeWidth="1.5" strokeLinecap="round" />
            {/* Ear tip metallic sensor */}
            <circle cx="222" cy="14" r="3" fill="#c8864e" stroke="#fef8ef" strokeWidth="1" />
          </g>

          {/* Robot Head Body */}
          <rect
            x="64"
            y="54"
            width="112"
            height="94"
            rx="46"
            fill="url(#chassisGrad)"
            stroke="url(#bronzePlating)"
            strokeWidth="3.5"
          />

          {/* Head Top Antenna */}
          <path d="M120 54 L120 34" stroke="url(#bronzePlating)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="120" cy="30" r="6" fill="url(#bronzePlating)" />
          <circle cx="120" cy="30" r="3" fill="#fef8ef" filter="url(#glowFilter)">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* Sleek Curved Glossy Glass Visor */}
          <rect
            x="74"
            y="70"
            width="92"
            height="58"
            rx="28"
            fill="url(#visorGlow)"
            stroke="rgba(200, 134, 78, 0.4)"
            strokeWidth="2"
          />

          {/* Visor Glare / Reflection Arc */}
          <path
            d="M84 78 Q120 72 156 78"
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Cute LED Expressive Eyes */}
          {isWinking ? (
            /* Winking / Blinking Playful Eyes */
            <g filter="url(#glowFilter)">
              {/* Left eye happy crescent curve */}
              <path d="M88 98 Q98 88 108 98" stroke="url(#eyeGlow)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              {/* Right eye playful wink line */}
              <line x1="132" y1="96" x2="152" y2="96" stroke="url(#eyeGlow)" strokeWidth="4.5" strokeLinecap="round" />
            </g>
          ) : isHovered ? (
            /* Super Happy Smiling Crescents (^ ^) */
            <g filter="url(#glowFilter)">
              <path d="M88 98 Q98 86 108 98" stroke="url(#eyeGlow)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <path d="M132 98 Q142 86 152 98" stroke="url(#eyeGlow)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            /* Standard Adorable Wide LED Anime Eyes */
            <g filter="url(#glowFilter)">
              {/* Left Eye */}
              <ellipse cx="98" cy="96" rx="9" ry="12" fill="url(#eyeGlow)" />
              <ellipse cx="95" cy="92" rx="3.5" ry="4.5" fill="#ffffff" />
              <circle cx="102" cy="101" r="2" fill="#ffffff" />

              {/* Right Eye */}
              <ellipse cx="142" cy="96" rx="9" ry="12" fill="url(#eyeGlow)" />
              <ellipse cx="139" cy="92" rx="3.5" ry="4.5" fill="#ffffff" />
              <circle cx="146" cy="101" r="2" fill="#ffffff" />
            </g>
          )}

          {/* Cute Blushing Cheeks */}
          <circle cx="82" cy="112" r="5" fill="#c8864e" opacity="0.6" filter="url(#glowFilter)" />
          <circle cx="158" cy="112" r="5" fill="#c8864e" opacity="0.6" filter="url(#glowFilter)" />

          {/* Cute Little Robot Nose */}
          <path d="M117 106 L123 106 L120 110 Z" fill="url(#bronzePlating)" />

          {/* Little Digital Smile */}
          <path d="M114 116 Q120 121 126 116" stroke="url(#bronzePlating)" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Sleek Neck Collar with Akira Emblem Core */}
          <rect x="94" y="144" width="52" height="12" rx="6" fill="#18120c" stroke="url(#bronzePlating)" strokeWidth="2" />
          <circle cx="120" cy="150" r="5" fill="url(#bronzePlating)" />
          <circle cx="120" cy="150" r="2.5" fill="#ffffff" filter="url(#glowFilter)">
            <animate attributeName="r" values="2;3.2;2" dur="1.8s" repeatCount="indefinite" />
          </circle>

          {/* Robot Torso / Chassis */}
          <path
            d="M84 154 C84 154 74 185 82 208 C90 216 150 216 158 208 C166 185 156 154 156 154 Z"
            fill="url(#chassisGrad)"
            stroke="url(#bronzePlating)"
            strokeWidth="3"
          />

          {/* Torso Center Panel / Holographic Battery Level */}
          <rect x="100" y="165" width="40" height="32" rx="8" fill="#140f0b" stroke="rgba(200, 134, 78, 0.4)" strokeWidth="1.5" />
          {/* Akira Geometric 'a.' symbol illuminated */}
          <path
            d="M115 174 C110 174 107 177 107 181 C107 185 110 188 115 188 C118 188 121 186 122 184 L120 182 C119 184 117 185 115 185 C112 185 110 183 110 181 C110 179 112 177 115 177 C117 177 119 178 120 180 L122 178 C121 176 118 174 115 174 Z"
            fill="#c8864e"
            filter="url(#glowFilter)"
          />
          <circle cx="126" cy="187" r="1.5" fill="#fef8ef" />

          {/* 3 Green power bars */}
          <line x1="106" y1="192" x2="114" y2="192" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
          <line x1="116" y1="192" x2="124" y2="192" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
          <line x1="126" y1="192" x2="134" y2="192" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />

          {/* Left Paws (Resting on side) */}
          <g>
            <path
              d="M78 168 C70 174 66 186 72 196 C76 200 84 198 86 190"
              fill="url(#chassisGrad)"
              stroke="url(#bronzePlating)"
              strokeWidth="2.5"
            />
            {/* Cute bronze paw pads */}
            <circle cx="74" cy="190" r="3" fill="url(#bronzePlating)" />
            <circle cx="70" cy="185" r="1.5" fill="url(#bronzePlating)" />
            <circle cx="78" cy="184" r="1.5" fill="url(#bronzePlating)" />
          </g>

          {/* Right Paws (Waving playfully) */}
          <g className="origin-[158px_168px]" style={{ animation: 'akiraHandWave 2.2s ease-in-out infinite' }}>
            <path
              d="M158 168 C168 160 178 152 186 142 C192 136 198 142 194 150 C186 164 172 176 164 182"
              fill="url(#chassisGrad)"
              stroke="url(#bronzePlating)"
              strokeWidth="2.5"
            />
            {/* Cute bronze paw pads waving */}
            <circle cx="188" cy="144" r="3.5" fill="url(#bronzePlating)" />
            <circle cx="182" cy="140" r="1.6" fill="url(#bronzePlating)" />
            <circle cx="188" cy="136" r="1.6" fill="url(#bronzePlating)" />
            <circle cx="194" cy="140" r="1.6" fill="url(#bronzePlating)" />
          </g>
        </svg>
      </div>

      {/* Floating Keyframes Style */}
      <style>{`
        @keyframes akiraFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1.2deg); }
        }
        @keyframes akiraHandWave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(14deg); }
          75% { transform: rotate(-8deg); }
        }
        @keyframes akiraTailWag {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(8deg); }
        }
        @keyframes akiraEarWiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-6deg); }
          75% { transform: rotate(6deg); }
        }
      `}</style>
    </div>
  );
}

/**
 * AkiraBuddy — A persistent, floating companion widget (like Discord's Wumpus launcher)
 * that sits in the bottom right corner of the website. Clicking it expands a friendly
 * quick-action helper with merchant tips, stats, and a direct link to the AI Assistant!
 */
export function AkiraBuddy() {
  const { language, t } = useAkira();
  const [open, setOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  const tipsFr = [
    { title: "Wilaya Championne", text: "Alger (16) et Blida (09) enregistrent 94% de livraisons réussies cette semaine." },
    { title: "Alerte Stop-Desk", text: "Proposer le Stop-Desk réduit les retours de 22% dans les wilayas du Sud." },
    { title: "Panier Récupéré", text: "Le message de relance WhatsApp automatique à H+2 a un taux de conversion de 38%." },
    { title: "Yalidine vs ZR Express", text: "Akira choisit automatiquement le transporteur le plus économique selon la commune." }
  ];

  const tipsAr = [
    { title: "الولاية الأكثر طلباً", text: "الجزائر (16) والبليدة (09) تسجلان 94% نسبة نجاح هذا الأسبوع." },
    { title: "نصيحة الاستلام بالمكتب", text: "تفعيل Stop-Desk يقلل الطرود الراجعة بنسبة 22% خاصة في ولايات الجنوب." },
    { title: "استرجاع السلات", text: "رسالة واتساب التلقائية بعد ساعتين تحقق نسبة نجاح 38% في إتمام الشراء." },
    { title: "يليدين وزر إكسبريس", text: "أكيرا يوجه الشحنة تلقائياً للناقل الأوفر والأسرع حسب البلدية المحددة." }
  ];

  const tips = language === 'ar' ? tipsAr : tipsFr;

  const isAr = language === 'ar';
  const isEn = language === 'en';

  return (
    <div className="akira-companion-root flex flex-col items-end rtl:items-start font-sans select-none">
      {/* Expanded Quick Helper Bubble */}
      {open && (
        <div className="mb-3 w-80 max-w-[calc(100vw-32px)] bg-[#18120c] border border-[#c8864e]/40 rounded-3xl p-5 shadow-2xl shadow-[#804d2a]/40 text-[#fbf7f0] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between pb-3 border-b border-[rgba(230,185,141,0.12)]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <strong className="text-sm font-bold text-[#fbf7f0]" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {isAr ? 'أكيرا كوبايلوت' : isEn ? 'Akira Copilot' : 'Akira Copilote IA'}
              </strong>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-7 h-7 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#ded2be] hover:text-white transition cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-4 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#804d2a]/20 text-[#c8864e] text-[10px] font-bold uppercase tracking-wider">
              <Zap className="w-3 h-3" />
              <span>{tips[tipIndex].title}</span>
            </div>
            <p className="text-xs text-[#ded2be] leading-relaxed">
              {tips[tipIndex].text}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[rgba(230,185,141,0.12)] text-xs">
            <button
              onClick={() => setTipIndex(prev => (prev + 1) % tips.length)}
              className="text-[11px] text-[#c8864e] hover:text-[#fbf7f0] font-semibold transition cursor-pointer"
            >
              {isAr ? 'نصيحة أخرى ←' : isEn ? 'Next tip →' : 'Autre conseil →'}
            </button>
            <a
              href="/dashboard/ai"
              className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-[11px] flex items-center gap-1 shadow-md shadow-[#804d2a]/30 transition"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>{isAr ? 'المساعد الذكي' : isEn ? 'Open AI' : 'Ouvrir Assistant'}</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Mascot Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="group relative flex items-center gap-2.5 px-3 py-2 rounded-full bg-gradient-to-br from-[#24160e] to-[#120e0a] hover:from-[#3a2012] hover:to-[#1a120b] border border-[#c8864e] shadow-2xl shadow-[#804d2a]/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        title="Discuter avec Akira"
      >
        <div className="w-7 h-7 rounded-full bg-[#1b120c] border border-[#c8864e]/50 flex items-center justify-center overflow-hidden shrink-0">
          <Bot className="w-4 h-4 text-[#c8864e]" />
        </div>
        <span className="text-xs font-bold text-[#fbf7f0] pr-1.5 rtl:pr-0 rtl:pl-1.5 flex items-center gap-1.5">
          <span>{isAr ? 'أكيرا' : 'Akira'}</span>
          <span className="text-[10px] text-[#c8864e] font-mono bg-[#804d2a]/30 px-1.5 py-0.5 rounded-full">v4.0</span>
        </span>
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
      </button>
    </div>
  );
}

