import React from 'react';
import { AkiraMark } from './AkiraLogo';

/**
 * The mascot was retired with the redesign. The old import surface stays,
 * and renders the Akira mark on its dark tile (used as the assistant's avatar).
 */
export default function AkiraMascot({ size = 48, className = '' }) {
  const s = Math.min(size, 72);
  return (
    <span className={`ak-avatar ${className}`} style={{ width: s, height: s }} aria-hidden="true">
      <AkiraMark size={Math.round(s * 0.62)} />
    </span>
  );
}

export function AkiraBuddy() {
  return null;
}
