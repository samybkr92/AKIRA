import React from 'react';

/**
 * Akira identity: a cream capital A on a chocolate tile.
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
      <rect width="64" height="64" rx="18" fill="#6b3d24" />
      <rect x=".75" y=".75" width="62.5" height="62.5" rx="17.25" fill="none" stroke="rgba(214,184,164,.28)" strokeWidth="1.5" />
      <path d="M15 47 29.5 15h5L49 47h-7.6l-2.7-6.6H25.3L22.6 47H15Zm12.8-12.6h8.4L32 24l-4.2 10.4Z" fill="#f6eee6" />
    </svg>
  );
}

export default function AkiraLogo({ size = 28, showText = true, className = '', textClassName = '', tag = '' }) {
  return (
    <span className={`ak-logo ${className}`} dir="ltr">
      <AkiraMark size={size} />
      {showText && (
        <span className={`ak-logo-word ${textClassName}`} style={{ fontSize: size * 0.92 }}>
          Akira<i>.</i>
        </span>
      )}
      {tag && <span className="ak-logo-tag">{tag}</span>}
    </span>
  );
}
