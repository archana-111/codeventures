'use client';

import React, { useEffect, useRef, useState } from 'react';
import { HatchPattern, HexOutline, IsoCube, IsoGrid, ISO_STROKE } from './isometricShared';

export default function ServiceWebIsometric({ className = '' }: { className?: string }) {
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
        <HatchPattern id="cv-hatch-web" />
      </defs>
      <HexOutline className={anim} />
      <IsoGrid className={anim} />
      <g className={anim}>
        <IsoCube x={88} y={138} h={18} hatchId="cv-hatch-web" hatchFace="right" />
        <IsoCube x={116} y={138} h={32} hatchId="cv-hatch-web" hatchFace="top" />
      </g>
      <g className={`${anim} opacity-70`}>
        <path d="M98 92 L142 92 M120 78 L120 106" {...ISO_STROKE} />
        <rect x="102" y="84" width="36" height="22" rx="2" {...ISO_STROKE} />
      </g>
    </svg>
  );
}