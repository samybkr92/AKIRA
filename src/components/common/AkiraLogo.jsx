import React from 'react';

/**
 * AkiraMark
 * Bespoke architectural geometric brand mark.
 * Features a precision angled delta 'A' emblem with forward-propelling logistics vectors,
 * crafted in warm copper bronze with micro-apertures.
 */
export function AkiraMark({
  size = 28,
  className = '',
  accent = '#c47c3e',
  accentLight = '#d89052',
  bg = '#140d07'
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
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
          <stop offset="0%" stopColor="#1e1309" />
          <stop offset="100%" stopColor="#0f0905" />
        </linearGradient>
      </defs>

      {/* Rounded geometric housing */}
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="7.5"
        fill="url(#akiraBgGrad)"
        stroke="url(#akiraBrownGrad)"
        strokeWidth="1.25"
      />

      {/* Geometric Delta 'A' Left Wing */}
      <path
        d="M16 6.5L8.5 24H12.5L16 15.5L19.5 24H23.5L16 6.5Z"
        fill="url(#akiraBrownGrad)"
      />

      {/* Dynamic kinetic forward vector chevron */}
      <path
        d="M16 11.5L20.5 21.5H16.5L14.5 17L16 11.5Z"
        fill="#fbf9f4"
      />

      {/* Bottom bridge accent */}
      <rect
        x="12"
        y="21.5"
        width="8"
        height="2"
        rx="1"
        fill="url(#akiraBrownGrad)"
      />

      {/* Precision telemetry dot */}
      <circle cx="16" cy="9" r="1.1" fill="#140d07" />
    </svg>
  );
}

/**
 * AkiraLogo
 * Master brand lockup pairing AkiraMark with bespoke Syne typographic wordmark.
 */
export default function AkiraLogo({
  size = 28,
  showText = true,
  className = '',
  textClassName = '',
  wordmark = 'akira'
}) {
  return (
    <span
      className={`akira-brand-lockup ${className}`}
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
        <span
          className={`akira-wordmark ${textClassName}`}
          style={{
            fontFamily: "'Syne', 'Cabinet Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: size * 0.78,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: 'inherit',
            display: 'inline-flex',
            alignItems: 'baseline'
          }}
        >
          {wordmark}
          <span
            style={{
              color: 'var(--brown, #c47c3e)',
              marginLeft: 1,
              fontWeight: 900
            }}
          >
            .
          </span>
        </span>
      )}
    </span>
  );
}
