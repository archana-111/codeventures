'use client';

import React, { useEffect, useRef, useState } from 'react';
import { VECTOR_STROKE } from './vectorStroke';

export default function BlueprintOrbits({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`services-blueprint pointer-events-none text-[var(--line)] opacity-[0.12] dark:opacity-[0.1] ${className}`}
      viewBox="0 0 480 320"
      fill="none"
      aria-hidden
    >
      <circle
        cx="360"
        cy="100"
        r="72"
        stroke="currentColor"
        className={visible ? 'services-blueprint-arc is-drawn' : 'services-blueprint-arc'}
        pathLength={1}
        {...VECTOR_STROKE}
      />
      <circle
        cx="360"
        cy="100"
        r="112"
        stroke="currentColor"
        className={visible ? 'services-blueprint-arc is-drawn services-blueprint-arc--delay' : 'services-blueprint-arc'}
        pathLength={1}
        {...VECTOR_STROKE}
      />
      <path
        d="M320 200 L360 140 L400 200 L360 260 Z"
        stroke="currentColor"
        className={visible ? 'services-blueprint-arc is-drawn services-blueprint-arc--delay2' : 'services-blueprint-arc'}
        pathLength={1}
        {...VECTOR_STROKE}
      />
      <path
        d="M40 240 H200 M80 200 V280 M160 200 V280"
        stroke="currentColor"
        opacity="0.7"
        className={visible ? 'services-blueprint-arc is-drawn' : 'services-blueprint-arc'}
        pathLength={1}
        {...VECTOR_STROKE}
      />
    </svg>
  );
}