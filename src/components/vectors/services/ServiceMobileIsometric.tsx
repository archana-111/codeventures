'use client';

import React, { useEffect, useRef, useState } from 'react';
import { HatchPattern, HexOutline, IsoCube, IsoGrid, ISO_STROKE } from './isometricShared';

export default function ServiceMobileIsometric({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const anim = drawn ? 'services-iso-draw is-drawn' : 'services-iso-draw';

  return (
    <svg
      ref={ref}
      className={`text-[var(--text)] ${className}`}
      viewBox="0 0 240 240"
      aria-hidden
    >
      <defs>
        <HatchPattern id="cv-hatch-mobile" />
      </defs>
      <HexOutline className={anim} />
      <IsoGrid className={anim} />
      <g className={anim}>
        <IsoCube x={78} y={142} h={16} />
        <IsoCube x={104} y={138} h={28} hatchId="cv-hatch-mobile" hatchFace="right" />
        <IsoCube x={130} y={136} h={44} hatchId="cv-hatch-mobile" hatchFace="top" />
        <IsoCube x={118} y={118} h={12} hatchId="cv-hatch-mobile" hatchFace="left" />
      </g>
      <g className={`${anim} opacity-75`}>
        <path d="M168 76 Q184 88 168 100" {...ISO_STROKE} />
        <path d="M176 68 Q196 88 176 108" {...ISO_STROKE} />
        <circle cx="168" cy="88" r="2" fill="currentColor" />
      </g>
      <rect
        x="112"
        y="68"
        width="28"
        height="44"
        rx="4"
        className={anim}
        {...ISO_STROKE}
      />
      <line x1="120" y1="104" x2="132" y2="104" className={anim} {...ISO_STROKE} />
    </svg>
  );
}