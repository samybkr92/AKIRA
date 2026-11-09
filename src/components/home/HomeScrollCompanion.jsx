import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, ShieldCheck, Zap, Activity, Cpu } from 'lucide-react';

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
      return isAr ? 'مسح الـ 58 ولاية نشط' : isEn ? 'Scanning 58 Wilayas live' : 'Surveillance 58 Wilayas en direct';
    }
    if (scrollProgress < 50) {
      return isAr ? 'رادار كشف الراجع وتأكيدات واتساب' : isEn ? 'Anti-Return Radar & WhatsApp' : 'Radar Anti-Fraude & WhatsApp';
    }
    if (scrollProgress < 75) {
      return isAr ? 'ربط مباشر يليدين وزر إكسبريس' : isEn ? 'Yalidine & ZR APIs active' : 'Connecteurs Yalidine & ZR Express';
    }
    return isAr ? '14 يوماً وصول كامل مجاناً' : isEn ? '14-Day Free Access' : "14 Jours d'Essai Gratuit";
  };

  return (
    <>
      {/* Top glowing progress bar (Linear precision scroll telemetry) */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-[#804d2a] via-[#c8864e] to-emerald-400 origin-left pointer-events-none transition-all duration-150 shadow-[0_0_12px_rgba(200,134,78,0.7)]"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin="0"
        aria-valuemax="100"
      />

      {/* Floating Telemetry Capsule Dock */}
      <aside 
        className="fixed bottom-6 end-6 z-40 flex flex-col items-end rtl:items-start select-none font-sans"
        aria-label="Akira Logistics Telemetry"
      >
        {/* Expanded Quick Telemetry Popup */}
        {open && (
          <div className="mb-3 w-80 max-w-[calc(100vw-32px)] bg-[#120d09]/95 border border-[#c8864e]/50 rounded-2xl p-4 shadow-2xl shadow-black/80 text-[#fbf7f0] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3 duration-200">
            <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <strong className="text-xs font-mono font-bold text-[#fbf7f0] uppercase tracking-wider">
                  {isAr ? 'نظام أكيرا اللوجستي' : isEn ? 'Akira COD Intelligence' : 'Akira Système Logistique'}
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

            <div className="py-3 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#804d2a]/30 text-[#c8864e] text-[10px] font-mono font-bold uppercase tracking-wider">
                <Zap className="w-3 h-3 text-emerald-400" />
                <span>{isAr ? 'تحسين الأداء' : isEn ? 'Performance Note' : 'Recommandation Pro'}</span>
              </div>
              <p className="text-xs text-[#ded2be] leading-relaxed">
                {isAr 
                  ? 'اقتراح خيار الاستلام من المكتب (Stop-Desk) للزبائن يخفض نسبة الطرود المرجوعة بنسبة 22% مقارنة بالتوصيل للمنزل في ولايات الجنوب.' 
                  : 'Proposer le Stop-Desk via confirmation WhatsApp automatique réduit les retours de 22% par rapport à la livraison à domicile.'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.08] text-xs">
              <span className="text-[11px] font-mono text-[#a69580]">
                {Math.round(scrollProgress)}% {isAr ? 'تصفح' : 'parcouru'}
              </span>
              <Link
                to="/register"
                onClick={() => setOpen(false)}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#804d2a] to-[#c8864e] hover:brightness-110 text-[#fbf7f0] font-bold text-[11px] flex items-center gap-1 shadow-md transition"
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
          className="group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#140e0a]/95 hover:bg-[#1e140d] border border-[#c8864e]/50 shadow-xl shadow-black/70 backdrop-blur-xl transition-all duration-200 cursor-pointer"
          title={isAr ? "حالة النظام" : "État du Système"}
        >
          <div className="w-6 h-6 rounded-lg bg-[#20150d] border border-[#c8864e]/40 flex items-center justify-center shrink-0">
            <Cpu className="w-3.5 h-3.5 text-[#c8864e]" />
          </div>
          <div className="text-left rtl:text-right">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#fbf7f0]">
              <span className="font-mono">AKIRA</span>
              <span className="text-[9px] font-mono font-bold text-[#c8864e] bg-[#804d2a]/30 px-1.5 py-0.2 rounded">v4.2</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-[10px] text-[#ded2be]/80 max-w-[150px] sm:max-w-[200px] truncate font-mono">
              {getTelemetryStatus()}
            </div>
          </div>
        </button>
      </aside>
    </>
  );
}
