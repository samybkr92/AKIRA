import React from 'react';

/**
 * EXACT RECREATION OF THE KINETIC POSTER VISUAL IN COFFEE BROWN, OBSIDIAN & CREAM:
 * - Top ~65%: Deep roasted coffee obsidian void with fine analog film grain.
 * - Optical illusion: 4 alternating cylindrical tubes with deep perspective mouth-recessions
 *   and dense concentric sliced rings in golden crema (#c8864e) & coffee bronze (#804d2a).
 * - Bottom ~35%: Warm cream paper block with deep espresso ink typography.
 *   Massive slanted lower-case title: "akira."
 *   Swiss Modernist editorial metadata:
 *   Left: "ALGERIAN COMMERCE OS" / "58 WILAYAS COD PROTOCOL"
 *   Right: Justified micro-typography editorial narrative.
 */
export default function KineticPosterVisual({ className = '', variant = 'full' }) {
  if (variant === 'compact') {
    return (
      <div className={`relative bg-[#0a0806] border border-[rgba(230,185,141,0.2)] rounded-xl overflow-hidden p-3 ${className}`}>
        <div className="w-full h-32 flex flex-col justify-between">
          <svg viewBox="0 0 320 130" className="w-full h-auto">
            <defs>
              <linearGradient id="compTubeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#804d2a" />
                <stop offset="60%" stopColor="#c8864e" />
                <stop offset="100%" stopColor="#e6b98d" />
              </linearGradient>
            </defs>
            {/* 4 compact rows */}
            {[0, 1, 2, 3].map((row) => {
              const y = 8 + row * 28;
              const isEven = row % 2 === 0;
              return (
                <g key={row} transform={`translate(0, ${y})`}>
                  {/* Dense concentric slice rings */}
                  {[...Array(26)].map((_, i) => {
                    const x = isEven ? 30 + i * 9.5 : 280 - i * 9.5 - 20;
                    const op = 0.15 + (i / 26) * 0.85;
                    return (
                      <ellipse
                        key={i}
                        cx={x + 10}
                        cy="12"
                        rx="10"
                        ry="12"
                        fill="none"
                        stroke="#c8864e"
                        strokeWidth="1.6"
                        strokeOpacity={op}
                      />
                    );
                  })}
                  {/* Mouth hole */}
                  <ellipse
                    cx={isEven ? 30 : 280}
                    cy="12"
                    rx="12"
                    ry="12"
                    fill="#0a0806"
                    stroke="#c8864e"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx={isEven ? 30 : 280}
                    cy="12"
                    rx="7"
                    ry="7"
                    fill="#18130e"
                    stroke="#804d2a"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="bg-[#f5ede2] -mx-3 -mb-3 p-3 pt-2 text-[#18130e]">
          <div className="text-2xl font-black italic tracking-tighter lowercase leading-none">
            akira<span className="text-[#c8864e]">.</span>
          </div>
          <div className="flex justify-between items-center text-[8px] font-mono mt-1 text-[#18130e]/70">
            <span>ALGERIA COD INTEL</span>
            <span>V4.0 // 58 WILAYAS</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full max-w-[480px] mx-auto rounded-none shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_80px_-20px_rgba(200,134,78,0.3)] border border-[rgba(230,185,141,0.2)] overflow-hidden font-sans select-none ${className}`}>
      
      {/* TOP SECTION: ROASTED COFFEE OBSIDIAN WITH OPTICAL TUBE */}
      <div className="relative bg-[#0a0806] px-6 pt-8 pb-6 poster-grain overflow-hidden">
        
        {/* Subtle caramel crema glow behind the tubes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] bg-[#c8864e]/20 blur-[90px] pointer-events-none rounded-full" />
        
        {/* Small top metadata label */}
        <div className="flex justify-between items-center text-[9px] font-mono uppercase tracking-[0.2em] text-[#a69580] mb-3 border-b border-[rgba(230,185,141,0.15)] pb-2">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8864e] animate-pulse" />
            AKIRA PROTOCOL // OPTICAL KINETICS
          </span>
          <span>PLATE NO. 01 — 58W</span>
        </div>

        {/* 
          THE 4-ROW OPTICAL 3D CYLINDER LOOPS
        */}
        <div className="w-full relative">
          <svg viewBox="0 0 420 380" className="w-full h-auto drop-shadow-[0_0_30px_rgba(200,134,78,0.4)]">
            <defs>
              <linearGradient id="tubeBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#804d2a" />
                <stop offset="50%" stopColor="#c8864e" />
                <stop offset="100%" stopColor="#e6b98d" />
              </linearGradient>

              {/* Radial gradient for the dark optical tube interior hole */}
              <radialGradient id="holeDepth" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0a0806" />
                <stop offset="55%" stopColor="#18130e" />
                <stop offset="85%" stopColor="#804d2a" />
                <stop offset="100%" stopColor="#c8864e" />
              </radialGradient>
            </defs>

            {/* ROW 1 */}
            <g transform="translate(0, 8)">
              <rect x="55" y="10" width="310" height="72" rx="36" fill="#140f0b" stroke="#804d2a" strokeWidth="1" opacity="0.6" />
              
              {[...Array(34)].map((_, i) => {
                const x = 55 + i * 8.8;
                const op = 0.14 + Math.pow(i / 34, 1.4) * 0.86;
                return (
                  <ellipse
                    key={`r1-ring-${i}`}
                    cx={x + 18}
                    cy="46"
                    rx="18"
                    ry="36"
                    fill="none"
                    stroke="#c8864e"
                    strokeWidth="2.2"
                    strokeOpacity={op}
                  />
                );
              })}

              <ellipse cx="365" cy="46" rx="18" ry="36" fill="#804d2a" opacity="0.3" stroke="#e6b98d" strokeWidth="2.4" />

              {/* The OPEN OPTICAL MOUTH on the LEFT */}
              <ellipse cx="55" cy="46" rx="20" ry="36" fill="#0a0806" stroke="#c8864e" strokeWidth="2.5" />
              <ellipse cx="55" cy="46" rx="16" ry="29" fill="#140f0b" stroke="#804d2a" strokeWidth="2.0" />
              <ellipse cx="55" cy="46" rx="12" ry="22" fill="#18130e" stroke="#c8864e" strokeWidth="1.8" />
              <ellipse cx="55" cy="46" rx="8" ry="15" fill="#140f0b" stroke="#804d2a" strokeWidth="1.5" />
              <ellipse cx="55" cy="46" rx="4" ry="8" fill="#0a0806" stroke="#c8864e" strokeWidth="1.2" />
            </g>

            {/* ROW 2 */}
            <g transform="translate(0, 100)">
              <rect x="55" y="10" width="310" height="72" rx="36" fill="#140f0b" stroke="#804d2a" strokeWidth="1" opacity="0.6" />
              
              {[...Array(34)].map((_, i) => {
                const x = 365 - i * 8.8;
                const op = 0.14 + Math.pow(i / 34, 1.4) * 0.86;
                return (
                  <ellipse
                    key={`r2-ring-${i}`}
                    cx={x - 18}
                    cy="46"
                    rx="18"
                    ry="36"
                    fill="none"
                    stroke="#c8864e"
                    strokeWidth="2.2"
                    strokeOpacity={op}
                  />
                );
              })}

              <ellipse cx="55" cy="46" rx="18" ry="36" fill="#804d2a" opacity="0.3" stroke="#e6b98d" strokeWidth="2.4" />

              {/* The OPEN OPTICAL MOUTH on the RIGHT */}
              <ellipse cx="365" cy="46" rx="20" ry="36" fill="#0a0806" stroke="#c8864e" strokeWidth="2.5" />
              <ellipse cx="365" cy="46" rx="16" ry="29" fill="#140f0b" stroke="#804d2a" strokeWidth="2.0" />
              <ellipse cx="365" cy="46" rx="12" ry="22" fill="#18130e" stroke="#c8864e" strokeWidth="1.8" />
              <ellipse cx="365" cy="46" rx="8" ry="15" fill="#140f0b" stroke="#804d2a" strokeWidth="1.5" />
              <ellipse cx="365" cy="46" rx="4" ry="8" fill="#0a0806" stroke="#c8864e" strokeWidth="1.2" />
            </g>

            {/* ROW 3 */}
            <g transform="translate(0, 192)">
              <rect x="55" y="10" width="310" height="72" rx="36" fill="#140f0b" stroke="#804d2a" strokeWidth="1" opacity="0.6" />
              
              {[...Array(34)].map((_, i) => {
                const x = 55 + i * 8.8;
                const op = 0.14 + Math.pow(i / 34, 1.4) * 0.86;
                return (
                  <ellipse
                    key={`r3-ring-${i}`}
                    cx={x + 18}
                    cy="46"
                    rx="18"
                    ry="36"
                    fill="none"
                    stroke="#c8864e"
                    strokeWidth="2.2"
                    strokeOpacity={op}
                  />
                );
              })}

              <ellipse cx="365" cy="46" rx="18" ry="36" fill="#804d2a" opacity="0.3" stroke="#e6b98d" strokeWidth="2.4" />

              {/* The OPEN OPTICAL MOUTH on the LEFT */}
              <ellipse cx="55" cy="46" rx="20" ry="36" fill="#0a0806" stroke="#c8864e" strokeWidth="2.5" />
              <ellipse cx="55" cy="46" rx="16" ry="29" fill="#140f0b" stroke="#804d2a" strokeWidth="2.0" />
              <ellipse cx="55" cy="46" rx="12" ry="22" fill="#18130e" stroke="#c8864e" strokeWidth="1.8" />
              <ellipse cx="55" cy="46" rx="8" ry="15" fill="#140f0b" stroke="#804d2a" strokeWidth="1.5" />
              <ellipse cx="55" cy="46" rx="4" ry="8" fill="#0a0806" stroke="#c8864e" strokeWidth="1.2" />
            </g>

            {/* ROW 4 */}
            <g transform="translate(0, 284)">
              <rect x="55" y="10" width="310" height="72" rx="36" fill="#140f0b" stroke="#804d2a" strokeWidth="1" opacity="0.6" />
              
              {[...Array(34)].map((_, i) => {
                const x = 365 - i * 8.8;
                const op = 0.14 + Math.pow(i / 34, 1.4) * 0.86;
                return (
                  <ellipse
                    key={`r4-ring-${i}`}
                    cx={x - 18}
                    cy="46"
                    rx="18"
                    ry="36"
                    fill="none"
                    stroke="#c8864e"
                    strokeWidth="2.2"
                    strokeOpacity={op}
                  />
                );
              })}

              <ellipse cx="55" cy="46" rx="18" ry="36" fill="#804d2a" opacity="0.3" stroke="#e6b98d" strokeWidth="2.4" />

              {/* The OPEN OPTICAL MOUTH on the RIGHT */}
              <ellipse cx="365" cy="46" rx="20" ry="36" fill="#0a0806" stroke="#c8864e" strokeWidth="2.5" />
              <ellipse cx="365" cy="46" rx="16" ry="29" fill="#140f0b" stroke="#804d2a" strokeWidth="2.0" />
              <ellipse cx="365" cy="46" rx="12" ry="22" fill="#18130e" stroke="#c8864e" strokeWidth="1.8" />
              <ellipse cx="365" cy="46" rx="8" ry="15" fill="#140f0b" stroke="#804d2a" strokeWidth="1.5" />
              <ellipse cx="365" cy="46" rx="4" ry="8" fill="#0a0806" stroke="#c8864e" strokeWidth="1.2" />
            </g>

          </svg>
        </div>
      </div>

      {/* BOTTOM SECTION: WARM CREAM PAPER BLOCK */}
      <div className="relative bg-[#f5ede2] text-[#18130e] px-6 pt-5 pb-6 border-t-2 border-[rgba(128,77,42,0.3)]">
        
        {/* Massive slanted display title: "akira." */}
        <div className="overflow-hidden">
          <h2 className="text-[78px] sm:text-[98px] md:text-[112px] font-black tracking-[-0.08em] lowercase leading-[0.8] select-none italic transform -skew-x-6 text-[#140f0b] font-sans">
            akira<span className="text-[#c8864e]">.</span>
          </h2>
        </div>

        {/* SWISS EDITORIAL METADATA BLOCK */}
        <div className="mt-5 pt-4 border-t border-[rgba(24,19,14,0.15)] grid grid-cols-12 gap-4 text-[10px] leading-tight font-sans text-[#18130e]/85">
          
          <div className="col-span-5 font-mono space-y-1">
            <div className="font-bold tracking-wider uppercase text-[10px] text-[#140f0b]">
              ALGERIA COMMERCE OS
            </div>
            <div className="text-[9px] text-[#18130e]/70 tracking-tight uppercase">
              58 WILAYAS ARCHITECTURE
            </div>
            <div className="text-[9px] font-semibold text-[#804d2a] tracking-wider uppercase pt-1">
              ANTI-RETOUR ENGINE V4.0
            </div>
          </div>

          <div className="col-span-7 text-[9px] text-justify leading-[1.35] text-[#18130e]/80 font-normal">
            Akira is an autonomous intelligence infrastructure engineered for Cash On Delivery merchants operating across Algeria's 58 wilayas. Real-time phone risk validation, multi-stage abandoned order recovery, Yalidine and ZR Express automated dispatch, predictive stock quarantine, and tenant-isolated AI optimization.
          </div>

        </div>

        <div className="mt-3 pt-2 border-t border-[rgba(24,19,14,0.1)] flex justify-between items-center text-[8px] font-mono tracking-widest text-[#18130e]/60 uppercase">
          <span>ALGIERS // ORAN // CONSTANTINE</span>
          <span>EST. 2026</span>
          <span>AUTONOMOUS PROTOCOL</span>
        </div>

      </div>

    </div>
  );
}