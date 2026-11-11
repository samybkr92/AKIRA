import React from 'react';

/**
 * Akira identity. The mark is a capital A whose crossbar is a parcel:
 * a volt-lime chevron sheltering one white block.
 */
export function AkiraMark({ size = 28, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <path d="M5 56 25.5 9h13L59 56H46.4L32 22.6 17.6 56H5Z" fill="#d2ff3a" />
      <rect x="26.5" y="41" width="11" height="11" rx="2" fill="#f1f5f2" />
    </svg>
  );
}

export default function AkiraLogo({ size = 28, showText = true, className = '', textClassName = '', tag = '' }) {
  return (
    <span className={`ak-logo ${className}`} dir="ltr">
      <AkiraMark size={size} />
      {showText && (
        <span className={`ak-logo-word ${textClassName}`} style={{ fontSize: size * 0.9 }}>akira</span>
      )}
      {tag && <span className="ak-logo-tag">{tag}</span>}
    </span>
  );
}
