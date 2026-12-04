'use client';

import React from 'react';
import RulerHairline from './RulerHairline';

type SectionDividerProps = {
  className?: string;
  drawOnVisible?: boolean;
};

export default function SectionDivider({ className = '', drawOnVisible = true }: SectionDividerProps) {
  return (
    <div
      className={`services-section-divider w-full px-[var(--site-gutter)] ${className}`}
      aria-hidden
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <RulerHairline drawOnVisible={drawOnVisible} className="h-2 w-full" />
      </div>
    </div>
  );
}