import React from 'react';
import { VECTOR_STROKE } from './vectorStroke';

type CropMarkProps = {
  className?: string;
  size?: number;
};

export default function CropMark({ className = '', size = 10 }: CropMarkProps) {
  const half = size / 2;
  return (
    <svg
      className={`text-[var(--line)] ${className}`}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden
    >
      <line
        x1={half}
        y1={0}
        x2={half}
        y2={size}
        stroke="currentColor"
        {...VECTOR_STROKE}
      />
      <line
        x1={0}
        y1={half}
        x2={size}
        y2={half}
        stroke="currentColor"
        {...VECTOR_STROKE}
      />
    </svg>
  );
}