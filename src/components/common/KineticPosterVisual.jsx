import React from 'react';

/**
 * EXACT RECREATION OF THE USER'S ATTACHED POSTER ART:
 * - Top ~65%: Pitch-black void with fine analog film grain.
 * - Optical illusion: 4 alternating cylindrical tubes with deep perspective mouth-recessions
 *   and dense electric copper-bronze (#c47c3e) concentric sliced rings.
 *   Row 1: Open optical mouth on LEFT, blue cylinder trails RIGHT.
 *   Row 2: Open optical mouth on RIGHT, blue cylinder trails LEFT.
 *   Row 3: Open optical mouth on LEFT, blue cylinder trails RIGHT.
 *   Row 4: Open optical mouth on RIGHT, blue cylinder trails LEFT.
 * - Bottom ~35%: Stark crisp WHITE paper block with deep black ink typography.
 *   Massive slanted lower-case title: "akira."
 *   Swiss Modernist editorial metadata:
 *   Left: "ALGERIAN COMMERCE OS" / "58 WILAYAS COD PROTOCOL"
 *   Right: Justified micro-typography editorial narrative.
 */
export default function KineticPosterVisual({ className = '', variant = 'full' }) {
  if (variant === 'compact') {
    return (
      <div className={`relative bg-black border border-white/20 rounded-xl overflow-hidden p-3 ${className}`}>
        <div className="w-full h-32 flex flex-col justify-between">
          <svg viewBox="0 0 320 130" className="w-full h-auto">
            <defs>
              <linearGradient id="compTubeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8e5828" />
                <stop offset="60%" stopColor="#c47c3e" />
                <stop offset="100%" stopColor="#e8a46e" />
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
                        stroke="#c47c3e"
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
                    fill="#050508"
                    stroke="#0066ff"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx={isEven ? 30 : 280}
                    cy="12"
                    rx="7"
                    ry="7"
                    fill="#001844"
                    stroke="#0044dd"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="bg-white -mx-3 -mb-3 p-3 pt-2 text-black">
          <div className="text-2xl font-black italic tracking-tighter lowercase leading-none">
            akira.
          </div>
          <div className="flex justify-between items-center text-[8px] font-mono mt-1 text-black/70">
            <span>ALGERIA COD INTEL</span>
            <span>V4.0 // 58 WILAYAS</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full max-w-[480px] mx-auto rounded-none shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_80px_-20px_rgba(0,85,255,0.35)] border border-white/20 overflow-hidden font-sans select-none ${className}`}>
      
      {/* =========================================================
          TOP SECTION (~65%): PITCH BLACK WITH OPTICAL TUBE
      ========================================================= */}
      <div className="relative bg-[#070709] px-6 pt-8 pb-6 poster-grain overflow-hidden">
        
        {/* Subtle atmospheric blue backlight glow behind the tubes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] bg-[#0047ff]/20 blur-[90px] pointer-events-none rounded-full" />
        
        {/* Small top metadata label */}
        <div className="flex justify-between items-center text-[9px] font-mono uppercase tracking-[0.2em] text-white/40 mb-3 border-b border-white/10 pb-2">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c47c3e] animate-pulse" />
            AKIRA PROTOCOL // OPTICAL KINETICS
          </span>
          <span>PLATE NO. 01 — 58W</span>
        </div>

        {/* 
          THE 4-ROW OPTICAL 3D CYLINDER LOOPS
          Width 420 x Height 380 SVG
        */}
        <div className="w-full relative">
          <svg viewBox="0 0 420 380" className="w-full h-auto drop-shadow-[0_0_30px_rgba(0,85,255,0.5)]">
            <defs>
              <linearGradient id="tubeBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8e5828" />
                <stop offset="50%" stopColor="#c47c3e" />
                <stop offset="100%" stopColor="#00e5ff" />
              </linearGradient>

              {/* Radial gradient for the dark optical tube interior hole */}
              <radialGradient id="holeDepth" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#000000" />
                <stop offset="55%" stopColor="#040b1e" />
                <stop offset="85%" stopColor="#8e5828" />
                <stop offset="100%" stopColor="#0066ff" />
              </radialGradient>

              {/* Clip path for soft analog noise */}
              <filter id="analogGrain">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise" />
                <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.04 0" />
                <feComposite in2="SourceGraphic" in="glitch" operator="in" />
              </filter>
            </defs>

            {/* 
              ROW 1:
              Open optical hole on the LEFT (x = 55, y = 46).
              Tube extends to the RIGHT (x = 55 to x = 365).
              Dense concentric ellipses create the 3D optical cylinder.
            */}
            <g transform="translate(0, 8)">
              {/* Solid base cylinder pill body */}
              <rect x="55" y="10" width="310" height="72" rx="36" fill="#16100a" stroke="#8e5828" strokeWidth="1" opacity="0.6" />
              
              {/* Concentric rings along the body (34 slices) */}
              {[...Array(34)].map((_, i) => {
                const x = 55 + i * 8.8;
                // Opacity increases towards the right, creating lighting and depth
                const op = 0.14 + Math.pow(i / 34, 1.4) * 0.86;
                return (
                  <ellipse
                    key={`r1-ring-${i}`}
                    cx={x + 18}
                    cy="46"
                    rx="18"
                    ry="36"
                    fill="none"
                    stroke="#c47c3e"
                    strokeWidth="2.2"
                    strokeOpacity={op}
                  />
                );
              })}

              {/* End cap highlight right */}
              <ellipse cx="365" cy="46" rx="18" ry="36" fill="#c47c3e" opacity="0.3" stroke="#e8a46e" strokeWidth="2.4" />

              {/* The OPEN OPTICAL MOUTH on the LEFT with deep perspective concentric recession */}
              <ellipse cx="55" cy="46" rx="20" ry="36" fill="#020204" stroke="#c47c3e" strokeWidth="2.5" />
              <ellipse cx="55" cy="46" rx="16" ry="29" fill="#030815" stroke="#0044dd" strokeWidth="2.0" />
              <ellipse cx="55" cy="46" rx="12" ry="22" fill="#02050e" stroke="#0033bb" strokeWidth="1.8" />
              <ellipse cx="55" cy="46" rx="8" ry="15" fill="#010308" stroke="#002299" strokeWidth="1.5" />
              <ellipse cx="55" cy="46" rx="4" ry="8" fill="#000000" stroke="#001866" strokeWidth="1.2" />
            </g>


            {/* 
              ROW 2:
              Open optical hole on the RIGHT (x = 365, y = 138).
              Tube extends to the LEFT (x = 365 down to x = 55).
            */}
            <g transform="translate(0, 100)">
              <rect x="55" y="10" width="310" height="72" rx="36" fill="#16100a" stroke="#8e5828" strokeWidth="1" opacity="0.6" />
              
              {/* Concentric rings along the body (34 slices, running right to left) */}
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
                    stroke="#0066ff"
                    strokeWidth="2.2"
                    strokeOpacity={op}
                  />
                );
              })}

              {/* End cap highlight left */}
              <ellipse cx="55" cy="46" rx="18" ry="36" fill="#c47c3e" opacity="0.3" stroke="#e8a46e" strokeWidth="2.4" />

              {/* The OPEN OPTICAL MOUTH on the RIGHT */}
              <ellipse cx="365" cy="46" rx="20" ry="36" fill="#020204" stroke="#0066ff" strokeWidth="2.5" />
              <ellipse cx="365" cy="46" rx="16" ry="29" fill="#030815" stroke="#0055ee" strokeWidth="2.0" />
              <ellipse cx="365" cy="46" rx="12" ry="22" fill="#02050e" stroke="#0044cc" strokeWidth="1.8" />
              <ellipse cx="365" cy="46" rx="8" ry="15" fill="#010308" stroke="#0033aa" strokeWidth="1.5" />
              <ellipse cx="365" cy="46" rx="4" ry="8" fill="#000000" stroke="#002277" strokeWidth="1.2" />
            </g>


            {/* 
              ROW 3:
              Open optical hole on the LEFT (x = 55, y = 230).
              Tube extends to the RIGHT (x = 55 to x = 365).
            */}
            <g transform="translate(0, 192)">
              <rect x="55" y="10" width="310" height="72" rx="36" fill="#16100a" stroke="#8e5828" strokeWidth="1" opacity="0.6" />
              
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
                    stroke="#c47c3e"
                    strokeWidth="2.2"
                    strokeOpacity={op}
                  />
                );
              })}

              <ellipse cx="365" cy="46" rx="18" ry="36" fill="#c47c3e" opacity="0.3" stroke="#e8a46e" strokeWidth="2.4" />

              {/* The OPEN OPTICAL MOUTH on the LEFT */}
              <ellipse cx="55" cy="46" rx="20" ry="36" fill="#020204" stroke="#c47c3e" strokeWidth="2.5" />
              <ellipse cx="55" cy="46" rx="16" ry="29" fill="#030815" stroke="#0044dd" strokeWidth="2.0" />
              <ellipse cx="55" cy="46" rx="12" ry="22" fill="#02050e" stroke="#0033bb" strokeWidth="1.8" />
              <ellipse cx="55" cy="46" rx="8" ry="15" fill="#010308" stroke="#002299" strokeWidth="1.5" />
              <ellipse cx="55" cy="46" rx="4" ry="8" fill="#000000" stroke="#001866" strokeWidth="1.2" />
            </g>


            {/* 
              ROW 4:
              Open optical hole on the RIGHT (x = 365, y = 322).
              Tube extends to the LEFT (x = 365 down to x = 55).
            */}
            <g transform="translate(0, 284)">
              <rect x="55" y="10" width="310" height="72" rx="36" fill="#16100a" stroke="#8e5828" strokeWidth="1" opacity="0.6" />
              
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
                    stroke="#0066ff"
                    strokeWidth="2.2"
                    strokeOpacity={op}
                  />
                );
              })}

              <ellipse cx="55" cy="46" rx="18" ry="36" fill="#c47c3e" opacity="0.3" stroke="#e8a46e" strokeWidth="2.4" />

              {/* The OPEN OPTICAL MOUTH on the RIGHT */}
              <ellipse cx="365" cy="46" rx="20" ry="36" fill="#020204" stroke="#0066ff" strokeWidth="2.5" />
              <ellipse cx="365" cy="46" rx="16" ry="29" fill="#030815" stroke="#0055ee" strokeWidth="2.0" />
              <ellipse cx="365" cy="46" rx="12" ry="22" fill="#02050e" stroke="#0044cc" strokeWidth="1.8" />
              <ellipse cx="365" cy="46" rx="8" ry="15" fill="#010308" stroke="#0033aa" strokeWidth="1.5" />
              <ellipse cx="365" cy="46" rx="4" ry="8" fill="#000000" stroke="#002277" strokeWidth="1.2" />
            </g>

          </svg>
        </div>
      </div>


      {/* =========================================================
          BOTTOM SECTION (~35%): STARK WHITE PAPER BLOCK
          EXACT MATCH TO THE POSTER'S "spun" BOTTOM TYPOGRAPHY
      ========================================================= */}
      <div className="relative bg-[#FFFFFF] text-black px-6 pt-5 pb-6 border-t-2 border-black">
        
        {/* Massive slanted display title: "akira." matching "spun" */}
        <div className="overflow-hidden">
          <h2 className="text-[78px] sm:text-[98px] md:text-[112px] font-black tracking-[-0.08em] lowercase leading-[0.8] select-none italic transform -skew-x-6 text-[#0A0A0A] font-sans">
            akira<span className="text-[#0047FF]">.</span>
          </h2>
        </div>

        {/* 
          SWISS EDITORIAL METADATA BLOCK
          Left: Project credits & classification
          Right: High-density justified narrative micro-text
        */}
        <div className="mt-5 pt-4 border-t border-black/20 grid grid-cols-12 gap-4 text-[10px] leading-tight font-sans text-black/85">
          
          {/* Left Column: Credits in strict Swiss typography */}
          <div className="col-span-5 font-mono space-y-1">
            <div className="font-bold tracking-wider uppercase text-[10px] text-black">
              ALGERIA COMMERCE OS
            </div>
            <div className="text-[9px] text-black/60 tracking-tight uppercase">
              58 WILAYAS ARCHITECTURE
            </div>
            <div className="text-[9px] font-semibold text-[#0047FF] tracking-wider uppercase pt-1">
              ANTI-RETOUR ENGINE V4.0
            </div>
          </div>

          {/* Right Column: Justified high-density narrative paragraph */}
          <div className="col-span-7 text-[9px] text-justify leading-[1.35] text-black/80 font-normal">
            Akira is an autonomous intelligence infrastructure engineered for Cash On Delivery merchants operating across Algeria's 58 wilayas. Real-time phone risk validation, multi-stage abandoned order recovery, Yalidine and ZR Express automated dispatch, predictive stock quarantine, and tenant-isolated AI optimization.
          </div>

        </div>

        {/* Fine bottom technical rule */}
        <div className="mt-3 pt-2 border-t border-black/10 flex justify-between items-center text-[8px] font-mono tracking-widest text-black/50 uppercase">
          <span>ALGIERS // ORAN // CONSTANTINE</span>
          <span>EST. 2026</span>
          <span>AUTONOMOUS PROTOCOL</span>
        </div>

      </div>

    </div>
  );
}
