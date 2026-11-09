import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Bot, X, Activity, Radio, Cpu } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';

/**
 * AkiraMascot — High-Performance Cybernetic AI Sentinel & Radar Node.
 * Engineering-grade telemetry visualizer for Algerian COD operations.
 * Sleek obsidian & brushed bronze titanium styling inspired by Linear & x.ai.
 */
export default function AkiraMascot({
  size = 200,
  pose = 'hero', // 'hero' | 'scanner' | 'mini' | 'avatar'
  showSpeechBubble = false,
  speechText = null,
  interactive = true,
  className = '',
}) {
  const { language } = useAkira();
  const isAr = language === 'ar';
  const isEn = language === 'en';
  const [isHovered, setIsHovered] = useState(false);
  const [pulsePhase, setPulsePhase] = useState(0);
  const [activeTelemetryIdx, setActiveTelemetryIdx] = useState(0);

  const telemetryFr = [
    "RADAR DZ-58 : Surveillance active sur 58 wilayas • 0 colis fantôme",
    "SCORING NUMÉROS : Détection instantanée Mobilis, Djezzy, Ooredoo",
    "OPTIMISATION STOP-DESK : +22% de livraison réussie à Oran et Sétif",
    "ROUTAGE ALGORITHMIQUE : Yalidine & ZR Express connectés en direct",
    "AUTOMATISATION DARIJA : Confirmations WhatsApp interactives actives",
  ];

  const telemetryAr = [
    "رادار الـ 58 ولاية : مراقبة نشطة لكافة الشحنات • تصفير الطرود الوهمية",
    "فحص فوري لأرقام الهاتف : كشف موبيليس، جيزي وأوريدو بدقة 99%",
    "تحسين الاستلام بالمكتب : +22% نسبة استلام ناجحة في وهران وسطيف",
    "ربط آلي مع الناقلين : يليدين وزر إكسبريس جاهزون للطباعة",
    "تأكيدات بالدارجة : رسائل واتساب ذكية ومؤتمتة لرفع نسب الاستلام",
  ];

  const telemetryEn = [
    "RADAR DZ-58 : Active surveillance across 58 wilayas • Zero phantom orders",
    "PHONE SCORING : Real-time Mobilis, Djezzy, Ooredoo validation",
    "STOP-DESK OPTIMIZATION : +22% delivery success rate in Oran & Setif",
    "CARRIER ROUTING : Native Yalidine & ZR Express API dispatch",
    "DARIJA AUTOMATION : AI-powered WhatsApp confirmation workflows",
  ];

  const telemetryList = isAr ? telemetryAr : isEn ? telemetryEn : telemetryFr;

  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePhase(prev => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    if (!interactive) return;
    setActiveTelemetryIdx(prev => (prev + 1) % telemetryList.length);
  };

  const isAvatar = pose === 'avatar';
  const isMini = pose === 'mini';
  const computedSize = isAvatar ? 36 : isMini ? 64 : size;

  // Ultra-clean avatar rendering for tiny contexts (table, chat, buttons)
  if (isAvatar) {
    return (
      <div 
        className={`relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-[#2a1a10] to-[#120c08] border border-[#c8864e]/50 shadow-md ${className}`}
        style={{ width: computedSize, height: computedSize }}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute" />
        <Cpu className="w-4 h-4 text-[#c8864e] relative z-10" />
      </div>
    );
  }

  return (
    <div 
      className={`relative inline-flex flex-col items-center select-none ${className}`}
      style={{ width: computedSize }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      role={interactive ? 'button' : 'img'}
      aria-label="Akira Logistics Engine Sentinel"
    >
      {/* HUD Telemetry Feed Pill */}
      {showSpeechBubble && (
        <div 
          className="mb-4 z-20 pointer-events-auto transition-all duration-300 w-full max-w-[320px]"
        >
          <div className="relative px-3.5 py-2 rounded-xl bg-[#140e0a]/95 border border-[#c8864e]/40 shadow-xl shadow-black/60 text-xs text-[#fbf7f0] backdrop-blur-md">
            <div className="flex items-center justify-between gap-2 mb-1 pb-1 border-b border-white/[0.06]">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c8864e] font-bold">
                  SENTINEL-DZ // {pulsePhase + 1}.0
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#a69580] bg-white/[0.05] px-1.5 py-0.2 rounded">
                58 WILAYAS
              </span>
            </div>
            <p className="m-0 text-[11px] text-[#ded2be] font-medium leading-snug">
              {speechText || telemetryList[activeTelemetryIdx]}
            </p>
          </div>
        </div>
      )}

      {/* Cybernetic Neural Sentinel Vector Visual */}
      <div className={`relative transition-all duration-500 ${isHovered ? 'scale-105' : ''}`}>
        <svg
          width={computedSize}
          height={computedSize * 0.95}
          viewBox="0 0 240 228"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="filter drop-shadow-[0_20px_35px_rgba(200,134,78,0.25)]"
        >
          <defs>
            <linearGradient id="akiraObsidian" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#241710" />
              <stop offset="50%" stopColor="#140d08" />
              <stop offset="100%" stopColor="#0a0705" />
            </linearGradient>

            <linearGradient id="akiraBronze" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0b686" />
              <stop offset="50%" stopColor="#c8864e" />
              <stop offset="100%" stopColor="#7a4624" />
            </linearGradient>

            <linearGradient id="akiraLaser" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c8864e" stopOpacity="0" />
              <stop offset="50%" stopColor="#34d399" stopOpacity="1" />
              <stop offset="100%" stopColor="#c8864e" stopOpacity="0" />
            </linearGradient>

            <filter id="akiraGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="glow" />
              <feComposite in="SourceGraphic" in2="glow" operator="over" />
            </filter>
          </defs>

          {/* Outer Telemetry Compass Ring */}
          <circle 
            cx="120" 
            cy="114" 
            r="104" 
            stroke="url(#akiraBronze)" 
            strokeWidth="1.2" 
            strokeDasharray="4 6" 
            opacity="0.4"
          />

          {/* Middle Precision Radar Ring */}
          <circle 
            cx="120" 
            cy="114" 
            r="88" 
            stroke="rgba(200, 134, 78, 0.3)" 
            strokeWidth="1.5" 
          />

          {/* Crosshair Target Axes */}
          <line x1="120" y1="12" x2="120" y2="40" stroke="url(#akiraBronze)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="120" y1="188" x2="120" y2="216" stroke="url(#akiraBronze)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="16" y1="114" x2="44" y2="114" stroke="url(#akiraBronze)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="196" y1="114" x2="224" y2="114" stroke="url(#akiraBronze)" strokeWidth="1.5" strokeLinecap="round" />

          {/* Hexagonal Armor Chassis (Stealth Sentinel) */}
          <polygon
            points="120,38 182,74 182,154 120,190 58,154 58,74"
            fill="url(#akiraObsidian)"
            stroke="url(#akiraBronze)"
            strokeWidth="2.5"
          />

          {/* Inner Optical Chamber Frame */}
          <polygon
            points="120,52 168,80 168,148 120,176 72,148 72,80"
            fill="#0f0906"
            stroke="rgba(200, 134, 78, 0.5)"
            strokeWidth="1.5"
          />

          {/* Cybernetic Radar Scanner Grid */}
          <circle cx="120" cy="114" r="46" fill="#150e09" stroke="url(#akiraBronze)" strokeWidth="1.5" />
          <circle cx="120" cy="114" r="28" fill="#1b120c" stroke="rgba(200, 134, 78, 0.4)" strokeWidth="1" />
          
          {/* Animated Sweeping Radar Telemetry Beam */}
          <g className="origin-[120px_114px]" style={{ animation: 'akiraRadarSweep 4s linear infinite' }}>
            <line x1="120" y1="114" x2="162" y2="114" stroke="#34d399" strokeWidth="2" strokeLinecap="round" filter="url(#akiraGlow)" />
            <polygon points="120,114 162,100 162,114" fill="rgba(52, 211, 153, 0.18)" />
          </g>

          {/* Core Lens Arc Reactor */}
          <circle cx="120" cy="114" r="14" fill="#0c0704" stroke="#c8864e" strokeWidth="2" />
          <circle cx="120" cy="114" r="6" fill="#34d399" filter="url(#akiraGlow)">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" />
          </circle>

          {/* Corner Sensor Nodes */}
          <circle cx="58" cy="74" r="3.5" fill="#c8864e" />
          <circle cx="182" cy="74" r="3.5" fill="#c8864e" />
          <circle cx="182" cy="154" r="3.5" fill="#c8864e" />
          <circle cx="58" cy="154" r="3.5" fill="#c8864e" />

          {/* Status Telemetry Text Inside Hex */}
          <text x="120" y="70" textAnchor="middle" fill="#c8864e" fontSize="7" fontFamily="monospace" letterSpacing="1.5">
            DZ-58 RADAR
          </text>
          <text x="120" y="166" textAnchor="middle" fill="#34d399" fontSize="7" fontFamily="monospace" letterSpacing="1.2">
            ONLINE • 99.2%
          </text>
        </svg>
      </div>

      <style>{`
        @keyframes akiraRadarSweep {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

/**
 * AkiraBuddy — Telemetry Dock for Dashboard & Operations.
 * Compact, minimalist, professional telemetry button that triggers quick merchant insights.
 */
export function AkiraBuddy() {
  const { language } = useAkira();
  const [open, setOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const isAr = language === 'ar';
  const isEn = language === 'en';

  const tipsFr = [
    { title: "Alger & Blida", text: "Taux de livraison record à 94.2% grâce aux agences Stop-Desk." },
    { title: "Validation WhatsApp", text: "Les messages de relance automatique à H+2 récupèrent 38% des paniers." },
    { title: "Yalidine vs ZR Express", text: "Routage automatique par commune activé pour optimiser vos frais d'envoi." },
    { title: "Radar Anti-Fraude", text: "Les numéros avec 3 retours consécutifs sont marqués pour caution préventive." }
  ];

  const tipsAr = [
    { title: "الجزائر والبليدة", text: "نسبة تسليم قياسية بلغت 94.2% بفضل مكاتب الاستلام Stop-Desk." },
    { title: "تأكيدات واتساب", text: "رسائل التذكير التلقائية بعد ساعتين تسترجع 38% من السلات المتروكة." },
    { title: "يليدين وزر إكسبريس", text: "التوجيه الآلي حسب البلدية مفعل لخفض تكاليف الشحن." },
    { title: "رادار كشف الراجع", text: "الأرقام ذات السوابق في الإلغاء تُنبهك فوراً لطلب عربون مسبق." }
  ];

  const tips = isAr ? tipsAr : tipsFr;

  return (
    <div className="akira-companion-root flex flex-col items-end rtl:items-start font-sans select-none z-50">
      {/* Expanded Quick Telemetry Panel */}
      {open && (
        <div className="mb-3 w-80 max-w-[calc(100vw-32px)] bg-[#120d09]/95 border border-[#c8864e]/40 rounded-2xl p-4 shadow-2xl shadow-black/80 text-[#fbf7f0] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <strong className="text-xs font-mono font-bold text-[#fbf7f0] tracking-wider uppercase">
                {isAr ? 'أكيرا تليميتري DZ' : 'Akira Telemetry OS'}
              </strong>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-6 h-6 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#ded2be] hover:text-white transition cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="py-3 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#804d2a]/30 text-[#c8864e] text-[10px] font-mono font-bold uppercase tracking-wider">
              <Activity className="w-3 h-3 text-emerald-400" />
              <span>{tips[tipIndex].title}</span>
            </div>
            <p className="text-xs text-[#ded2be] leading-relaxed">
              {tips[tipIndex].text}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.08] text-xs">
            <button
              onClick={() => setTipIndex(prev => (prev + 1) % tips.length)}
              className="text-[11px] text-[#c8864e] hover:text-[#fbf7f0] font-semibold transition cursor-pointer"
            >
              {isAr ? 'التالي ←' : isEn ? 'Next insight →' : 'Conseil suivant →'}
            </button>
            <a
              href="/dashboard/ai"
              className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-[11px] flex items-center gap-1.5 shadow-md transition"
            >
              <Bot className="w-3 h-3" />
              <span>{isAr ? 'المساعد الذكي' : 'Assistant'}</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Status Pill Button */}
      <button
        onClick={() => setOpen(!open)}
        className="group flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#140e0a]/90 hover:bg-[#1e140e] border border-[#c8864e]/50 shadow-xl shadow-black/60 backdrop-blur-md transition-all duration-200 cursor-pointer"
        title="Akira Telemetry OS"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-xs font-mono font-bold text-[#fbf7f0] tracking-wide">
          AKIRA <span className="text-[#c8864e]">v4.2</span>
        </span>
        <span className="hidden sm:inline-block text-[10px] font-mono text-[#a69580] border-l border-white/10 pl-2 rtl:border-r rtl:border-l-0 rtl:pr-2 rtl:pl-0">
          58 WILAYAS
        </span>
      </button>
    </div>
  );
}
