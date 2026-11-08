import React from 'react';

/**
 * AkiraMark
 * Iconic geometric kinetic mark:
 * Concentric precision optical arc & logistics arrow in roasted coffee & golden crema.
 */
export function AkiraMark({
  size = 28,
  className = '',
  accent = '#804d2a',
  accentLight = '#c8864e',
  bg = '#140f0b'
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`akira-mark-icon ${className}`}
      aria-hidden="true"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="akiraBrownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentLight} />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id="akiraBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#221811" />
          <stop offset="100%" stopColor="#100b08" />
        </linearGradient>
      </defs>

      {/* Rounded squircle housing */}
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="9"
        fill="url(#akiraBgGrad)"
        stroke="url(#akiraBrownGrad)"
        strokeWidth="1.25"
      />

      {/* Kinetic Optical Slices / 'a' geometric glyph */}
      <path
        d="M18 9 C13 9 9 13 9 18 C9 23 13 27 18 27 C21.5 27 24.5 25 26 22 L22.5 20 C21.5 22 19.8 23.5 18 23.5 C14.9 23.5 12.5 21 12.5 18 C12.5 15 14.9 12.5 18 12.5 C20.8 12.5 23 14.5 23.5 17 L27 17 C26.5 12.5 22.8 9 18 9 Z"
        fill="url(#akiraBrownGrad)"
      />

      {/* Modernist Vertical Column Stem */}
      <rect
        x="21"
        y="15"
        width="6"
        height="12"
        rx="2.5"
        fill="url(#akiraBrownGrad)"
      />

      {/* Golden Crema Accent Node */}
      <circle cx="24" cy="12" r="2.2" fill="#e6b98d" />
    </svg>
  );
}

/**
 * AkiraLogo
 * Master brand lockup pairing AkiraMark with the slanted bold modern wordmark:
 * "akira." in custom Syne/Cabinet Grotesk styling.
 */
export default function AkiraLogo({
  size = 28,
  showText = true,
  className = '',
  textClassName = '',
  wordmark = 'akira',
  tag = ''
}) {
  return (
    <span
      className={`akira-brand-lockup group ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 9,
        lineHeight: 1,
        userSelect: 'none'
      }}
    >
      <AkiraMark size={size} />

      {showText && (
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`akira-wordmark font-black italic lowercase tracking-tight ${textClassName}`}
            style={{
              fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
              fontSize: size * 0.82,
              lineHeight: 1,
              color: 'inherit',
              letterSpacing: '-0.05em'
            }}
          >
            {wordmark}
            <span
              style={{
                color: 'var(--brown-light, #c8864e)',
                marginLeft: 1.5,
                fontWeight: 900
              }}
            >
              .
            </span>
          </span>

          {tag && (
            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono uppercase bg-[#804d2a]/20 text-[#c8864e] border border-[#804d2a]/30 tracking-wider">
              {tag}
            </span>
          )}
        </span>
      )}
    </span>
  );
}