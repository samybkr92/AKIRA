import React from 'react';

/**
 * High-fidelity kinetic optical poster visual directly recreating the aesthetic
 * from the user's reference image:
 * - Serpentine 4-tier continuous 3D cylindrical loop rendered with dense concentric cobalt blue slices
 * - Massive lowercase extended display typography: "akira."
 * - Swiss International Style typographic credits block
 */
export default function KineticPosterVisual({ className = '', variant = 'full' }) {
  if (variant === 'compact') {
    return (
      <div className={`p-4 rounded-2xl bg-[#09090d] border border-white/10 ${className}`}>
        <svg viewBox="0 0 320 160" className="w-full h-auto">
          <defs>
            <linearGradient id="compBlue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0033CC" />
              <stop offset="50%" stopColor="#0055FF" />
              <stop offset="100%" stopColor="#00E5FF" />
            </linearGradient>
          </defs>
          {[0, 1, 2].map((row) => (
            <g key={row} transform={`translate(10, ${row * 48 + 10})`}>
              {[...Array(30)].map((_, i) => (
                <rect
                  key={i}
                  x={i * 9}
                  y="0"
                  width="18"
                  height="36"
                  rx="9"
                  fill="none"
                  stroke="#0055FF"
                  strokeWidth="1.5"
                  strokeOpacity={0.15 + (i / 30) * 0.85}
                />
              ))}
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col items-center justify-center p-6 sm:p-10 rounded-3xl bg-[#070709] border border-white/15 shadow-[0_0_60px_-15px_rgba(0,68,255,0.35)] poster-grain overflow-hidden ${className}`}>
      
      {/* Subtle top ambient cobalt halo */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[420px] h-[300px] bg-[#0044FF]/25 blur-[100px] pointer-events-none" />

      {/* The 4-Tier Continuous Serpentine Optical Tube (Exact Poster Recreation) */}
      <div className="w-full max-w-[460px] relative py-2">
        <svg viewBox="0 0 460 480" className="w-full h-auto drop-shadow-[0_0_35px_rgba(0,68,255,0.45)]">
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#002B99" />
              <stop offset="40%" stopColor="#0055FF" />
              <stop offset="100%" stopColor="#00D2FF" />
            </linearGradient>
            <radialGradient id="capGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="60%" stopColor="#0055FF" />
              <stop offset="100%" stopColor="#002288" />
            </radialGradient>
          </defs>

          {/* 
            4 Horizontal Sweeps with Connecting Elbow Bends
            Tier 0: Left to Right
            Bend 0: Right side curve down
            Tier 1: Right to Left
            Bend 1: Left side curve down
            Tier 2: Left to Right
            Bend 2: Right side curve down
            Tier 3: Right to Left
          */}

          {/* TIER 0: Left (x=50) to Right (x=410) */}
          <g transform="translate(0, 30)">
            {/* Background pill track */}
            <rect x="50" y="0" width="360" height="74" rx="37" fill="#030306" stroke="#161822" strokeWidth="1.5" />
            {/* Dense concentric slice rings */}
            {[...Array(44)].map((_, i) => {
              const xPos = 50 + i * 8.2;
              const opacity = 0.12 + Math.pow(i / 44, 1.6) * 0.88;
              return (
                <rect
                  key={`t0-${i}`}
                  x={xPos}
                  y="0"
                  width="36"
                  height="74"
                  rx="18"
                  fill="none"
                  stroke="#0055FF"
                  strokeWidth="2"
                  strokeOpacity={opacity}
                />
              );
            })}
            {/* Solid lead cap */}
            <rect x="374" y="0" width="36" height="74" rx="18" fill="url(#capGlow)" />
          </g>

          {/* TIER 1: Right (x=410) to Left (x=50) */}
          <g transform="translate(0, 136)">
            <rect x="50" y="0" width="360" height="74" rx="37" fill="#030306" stroke="#161822" strokeWidth="1.5" />
            {[...Array(44)].map((_, i) => {
              const xPos = 410 - i * 8.2 - 36;
              const opacity = 0.12 + Math.pow(i / 44, 1.6) * 0.88;
              return (
                <rect
                  key={`t1-${i}`}
                  x={xPos}
                  y="0"
                  width="36"
                  height="74"
                  rx="18"
                  fill="none"
                  stroke="#0066FF"
                  strokeWidth="2"
                  strokeOpacity={opacity}
                />
              );
            })}
            <rect x="50" y="0" width="36" height="74" rx="18" fill="url(#capGlow)" />
          </g>

          {/* TIER 2: Left to Right */}
          <g transform="translate(0, 242)">
            <rect x="50" y="0" width="360" height="74" rx="37" fill="#030306" stroke="#161822" strokeWidth="1.5" />
            {[...Array(44)].map((_, i) => {
              const xPos = 50 + i * 8.2;
              const opacity = 0.12 + Math.pow(i / 44, 1.6) * 0.88;
              return (
                <rect
                  key={`t2-${i}`}
                  x={xPos}
                  y="0"
                  width="36"
                  height="74"
                  rx="18"
                  fill="none"
                  stroke="#0055FF"
                  strokeWidth="2"
                  strokeOpacity={opacity}
                />
              );
            })}
            <rect x="374" y="0" width="36" height="74" rx="18" fill="url(#capGlow)" />
          </g>

          {/* TIER 3: Right to Left */}
          <g transform="translate(0, 348)">
            <rect x="50" y="0" width="360" height="74" rx="37" fill="#030306" stroke="#161822" strokeWidth="1.5" />
            {[...Array(44)].map((_, i) => {
              const xPos = 410 - i * 8.2 - 36;
              const opacity = 0.12 + Math.pow(i / 44, 1.6) * 0.88;
              return (
                <rect
                  key={`t3-${i}`}
                  x={xPos}
                  y="0"
                  width="36"
                  height="74"
                  rx="18"
                  fill="none"
                  stroke="#0066FF"
                  strokeWidth="2"
                  strokeOpacity={opacity}
                />
              );
            })}
            <rect x="50" y="0" width="36" height="74" rx="18" fill="url(#capGlow)" />
          </g>
        </svg>
      </div>

      {/* 
        TYPOGRAPHY EXACTLY MATCHING THE POSTER:
        Massive lowercase wordmark "akira."
      */}
      <div className="w-full mt-6 pt-6 border-t-2 border-white/20">
        <h2 className="text-[64px] sm:text-[84px] md:text-[96px] font-black tracking-[-0.07em] lowercase leading-[0.85] font-display text-white select-none">
          akira<span className="text-[#0044FF]">.</span>
        </h2>

        {/* Editorial Credits Block in Swiss Modernist Columns */}
        <div className="w-full mt-6 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-4 text-[10px] font-mono leading-relaxed text-akira-text-secondary">
          
          <div className="sm:col-span-4 space-y-0.5">
            <span className="text-white font-bold tracking-wider uppercase block">ALGERIA COMMERCE OS</span>
            <span className="text-akira-text-muted">SYSTEM ARCHITECTURE V4.0</span>
            <span className="text-[#0044FF] font-semibold">58 WILAYAS NETWORK</span>
          </div>

          <div className="sm:col-span-8 text-akira-text-muted text-[10px] sm:text-right space-y-0.5">
            <p>
              High-velocity Cash On Delivery intelligence, automated anti-retour phone risk scoring, and Yalidine + ZR Express dispatch pipelines.
            </p>
            <p className="text-white font-mono uppercase text-[9px] tracking-widest pt-1">
              HYDRA, ALGIERS • ORAN • CONSTANTINE
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
