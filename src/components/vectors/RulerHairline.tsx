'use client';

import React, { useEffect, useRef, useState } from 'react';
import { VECTOR_STROKE } from './vectorStroke';

type RulerHairlineProps = {
  className?: string;
  drawOnVisible?: boolean;
};

export default function RulerHairline({ className = '', drawOnVisible = true }: RulerHairlineProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(!drawOnVisible);

  useEffect(() => {
    if (!drawOnVisible) return;

    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [drawOnVisible]);

  const ticks: React.ReactNode[] = [];
  const tickCount = 50;
  for (let i = 0; i <= tickCount; i += 1) {
    const x = i * 24;
    const major = i % 5 === 0;
    ticks.push(
      <line
        key={x}
        x1={x}
        y1={major ? 0 : 3}
        x2={x}
        y2={6}
        stroke="currentColor"
        {...VECTOR_STROKE}
      />
    );
  }

  return (
    <svg
      ref={ref}
      className={`services-ruler text-[var(--line)] ${className}`}
      viewBox={`0 0 ${tickCount * 24} 8`}
      preserveAspectRatio="none"
      aria-hidden
    >
      <line
        x1={0}
        y1={6.5}
        x2={tickCount * 24}
        y2={6.5}
        stroke="currentColor"
        className={drawn ? 'services-ruler-line is-drawn' : 'services-ruler-line'}
        pathLength={1}
        {...VECTOR_STROKE}
      />
      {ticks}
    </svg>
  );
}