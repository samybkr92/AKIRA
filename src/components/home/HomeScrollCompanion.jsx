import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Sparkles, X, ArrowUpRight, ShieldCheck, Zap } from 'lucide-react';
import AkiraMascot from '../common/AkiraMascot';

export default function HomeScrollCompanion({ language }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const isAr = language === 'ar';
  const isEn = language === 'en';

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const getTelemetryStatus = () => {
    if (scrollProgress < 25) {
      return isAr ? 'مسح الـ 58 ولاية جاري' : isEn ? 'Scanning 58 Wilayas live' : 'Scan 58 Wilayas en direct';
    }
    if (scrollProgress < 50) {
      return isAr ? 'الرادار وتأكيدات الدارجة' : isEn ? 'Anti-Return & Darija live' : 'Radar Anti-Retour & Darija';
    }
    if (scrollProgress < 75) {
      return isAr ? 'ربط يليدين وزر إكسبريس' : isEn ? 'Yalidine & ZR APIs active' : 'APIs Yalidine & ZR Express';
    }
    return isAr ? '14 يوماً وصول مجاني' : isEn ? '14-Day Free Access' : "14 Jours d'Essai Gratuit";
  };

  return (
    <>
      {/* Top glowing progress bar (Discord/Linear precision scroll) */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-[#804d2a] via-[#c8864e] to-[#fbf7f0] origin-left pointer-events-none transition-all duration-150 shadow-[0_0_12px_rgba(200,134,78,0.7)]"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin="0"
        aria-valuemax="100"
      />

      {/* Floating Akira Scroll Follower */}
      <aside 
        className="fixed bottom-6 end-6 z-40 flex flex-col items-end rtl:items-start select-none font-sans"
        aria-label="Akira Copilot Follower"
      >
        {/* Expanded Quick Helper Popup */}
        {open && (
          <div className="mb-3 w-80 max-w-[calc(100vw-32px)] bg-[#140e0a]/95 border border-[#c8864e]/50 rounded-3xl p-5 shadow-2xl shadow-[#804d2a]/50 text-[#fbf7f0] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(230,185,141,0.12)]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <strong className="text-xs font-bold text-[#fbf7f0]">
                  {isAr ? 'أكيرا روبوت التجارة الجزائري' : isEn ? 'Akira COD Copilot' : 'Akira Copilote COD'}
                </strong>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-6 h-6 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#ded2be] hover:text-white transition cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="py-3.5 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#804d2a]/25 text-[#c8864e] text-[10px] font-bold uppercase tracking-wider">
                <Zap className="w-3 h-3" />
                <span>{isAr ? 'نصيحة أكيرا الذهبية' : isEn ? 'Akira Pro Tip' : 'Conseil Pro Akira'}</span>
              </div>
              <p className="text-xs text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'اقتراح خيار الاستلام من المكتب (Stop-Desk) للزبائن يخفض نسبة الطرود المرجوعة بنسبة 22% مقارنة بالتوصيل للمنزل في ولايات الجنوب.' 
                  : 'Proposer le Stop-Desk via confirmation WhatsApp automatique réduit les retours de 22% par rapport à la livraison à domicile.'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[rgba(230,185,141,0.12)] text-xs">
              <span className="text-[11px] text-[#a69580]">
                {Math.round(scrollProgress)}% {isAr ? 'تصفح' : 'parcouru'}
              </span>
              <Link
                to="/register"
                onClick={() => setOpen(false)}
                className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-[11px] flex items-center gap-1 shadow-md shadow-[#804d2a]/30 transition"
              >
                <span>{isAr ? 'ابدأ مجاناً' : 'Démarrer'}</span>
                <ArrowUpRight className="w-3 h-3 rtl:rotate-90" />
              </Link>
            </div>
          </div>
        )}

        {/* Floating Capsule Button */}
        <button
          onClick={() => setOpen(!open)}
          className="group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-gradient-to-br from-[#1f140d]/95 to-[#120b07]/95 hover:from-[#2e1d13] hover:to-[#1a100a] border border-[#c8864e]/60 shadow-xl shadow-[#804d2a]/40 backdrop-blur-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          title={isAr ? "انقر للتحدث مع أكيرا" : "Discuter avec Akira"}
        >
          <div className="w-7 h-7 rounded-full bg-[#160d08] border border-[#c8864e]/40 flex items-center justify-center overflow-hidden shrink-0">
            <AkiraMascot size={32} pose="avatar" showSpeechBubble={false} interactive={false} />
          </div>
          <div className="text-left rtl:text-right">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#fbf7f0]">
              <span>{isAr ? 'أكيرا' : 'Akira'}</span>
              <span className="text-[9px] font-mono font-bold text-[#c8864e] bg-[#804d2a]/30 px-1.5 py-0.2 rounded-full">v4.0</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-[10px] text-[#ded2be]/80 max-w-[150px] sm:max-w-[190px] truncate">
              {getTelemetryStatus()}
            </div>
          </div>
        </button>
      </aside>
    </>
  );
}

