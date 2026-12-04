import React from 'react';
import { VECTOR_STROKE } from './vectorStroke';

export default function LineBulletIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`mt-0.5 shrink-0 text-[var(--accent)] ${className}`}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      aria-hidden
    >
      <path
        d="M2 7h10M7 2v10"
        stroke="currentColor"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}