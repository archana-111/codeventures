'use client';

import React, { useEffect, useRef, useState } from 'react';
import { HatchPattern, HexOutline, IsoCube, IsoGrid, ISO_STROKE } from './isometricShared';

export default function ServiceDeepTechIsometric({ className = '' }: { className?: string }) {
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
        <HatchPattern id="cv-hatch-ai" />
      </defs>
      <HexOutline className={anim} />
      <IsoGrid className={anim} />
      <g className={anim}>
        <IsoCube x={72} y={140} h={20} hatchId="cv-hatch-ai" hatchFace="left" />
        <IsoCube x={100} y={138} h={36} hatchId="cv-hatch-ai" hatchFace="top" />
        <IsoCube x={128} y={140} h={26} hatchId="cv-hatch-ai" hatchFace="right" />
        <IsoCube x={108} y={120} h={14} />
      </g>
      <g className={`${anim} opacity-80`}>
        <circle cx="120" cy="82" r="4" {...ISO_STROKE} />
        <circle cx="92" cy="98" r="3" {...ISO_STROKE} />
        <circle cx="148" cy="96" r="3" {...ISO_STROKE} />
        <path d="M92 98 L120 82 L148 96 M100 126 L92 98 M128 118 L148 96 M112 108 L120 82" {...ISO_STROKE} />
      </g>
    </svg>
  );
}