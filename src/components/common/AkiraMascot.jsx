import React from 'react';

/**
 * The mascot was retired with the redesign.
 * This keeps the old import surface but renders a quiet animated sigil instead.
 */
export default function AkiraMascot({ size = 48, className = '' }) {
  const s = Math.min(size, 72);
  return (
    <span className={`ak-sigil ${className}`} style={{ width: s, height: s }} aria-hidden="true">
      <span />
      <span />
      <i />
    </span>
  );
}

export function AkiraBuddy() {
  return null;
}
