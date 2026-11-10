import React from 'react';

/**
 * Akira identity: a capital A with one caramel point — the parcel that arrives.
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
      <defs>
        <linearGradient id="akMarkG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd9ae" />
          <stop offset=".45" stopColor="#e89c58" />
          <stop offset="1" stopColor="#8a4f26" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#akMarkG)" />
      <path d="M15 47 29.5 15h5L49 47h-7.6l-2.7-6.6H25.3L22.6 47H15Zm12.8-12.6h8.4L32 24l-4.2 10.4Z" fill="#1a0c04" />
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
