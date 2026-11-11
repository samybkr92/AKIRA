import React, { useId } from 'react';

/**
 * Akira identity, "Boussole": four A chevrons in a compass star around a parcel.
 * The north chevron is the A, solid lime; east and west echo it, south fades:
 * one store, delivering in every direction across the 69 wilayas.
 * The same path data drives the favicons (public/icons) and the 3D film (src/film/textures.js).
 */
export const MARK = {
  chevron: 'M32 2.5 43.6 22.6H36.9L32 14 27.1 22.6H20.4Z',
  parcel: 'M32 24.2 39.8 32 32 39.8 24.2 32Z',
  tape: 'M28.1 28.1 35.9 35.9',
};

const TONES = {
  dark: { top: ['#ecff9a', '#c2f224'], side: '#d2ff3a', parcel: '#f4f7f5', tape: '#d2ff3a' },
  light: { top: ['#a6d61a', '#6f9a08'], side: '#86b80c', parcel: '#060807', tape: '#86b80c' },
};

export function AkiraMark({ size = 28, className = '', tone = 'dark', title }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const t = TONES[tone] || TONES.dark;
  const g = `akm${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.top[0]} />
          <stop offset="1" stopColor={t.top[1]} />
        </linearGradient>
      </defs>
      <path className="ak-mk-n" d={MARK.chevron} fill={`url(#${g})`} />
      <path className="ak-mk-e" d={MARK.chevron} fill={t.side} opacity=".42" style={{ '--o': 0.42 }} transform="rotate(90 32 32)" />
      <path className="ak-mk-s" d={MARK.chevron} fill={t.side} opacity=".24" style={{ '--o': 0.24 }} transform="rotate(180 32 32)" />
      <path className="ak-mk-w" d={MARK.chevron} fill={t.side} opacity=".42" style={{ '--o': 0.42 }} transform="rotate(270 32 32)" />
      <path d={MARK.parcel} fill={t.parcel} />
      <path d={MARK.tape} stroke={t.tape} strokeWidth="1.8" />
    </svg>
  );
}

/** Wordmark: "akira" in Clash Display, the dot of the i drawn as a lime parcel. */
export function AkiraWord({ size = 26, className = '', tone = 'dark' }) {
  return (
    <span className={`ak-logo-word${tone === 'light' ? ' is-light' : ''} ${className}`} style={{ fontSize: size }} aria-hidden="true">
      ak<span className="ak-logo-i">ı<i /></span>ra
    </span>
  );
}

export default function AkiraLogo({ size = 28, showText = true, className = '', textClassName = '', tag = '', tone = 'dark' }) {
  return (
    <span className={`ak-logo ${className}`} dir="ltr" role="img" aria-label="Akira">
      <AkiraMark size={size} tone={tone} />
      {showText && <AkiraWord size={size * 0.9} className={textClassName} tone={tone} />}
      {tag && <span className="ak-logo-tag">{tag}</span>}
    </span>
  );
}
