'use client';

import React from 'react';
import {
  Crosshair,
  GroundGuides,
  HexFrameOpen,
  ISO,
  ISO_GUIDE,
  IsoSlab,
  StipplePattern,
} from './isometricShared';
import { useIsoDraw } from './useIsoDraw';

export default function ServiceWebIsometric({ className = '' }: { className?: string }) {
  const { ref, layer } = useIsoDraw();

  return (
    <svg
      ref={ref}
      className={`services-iso-svg text-[var(--text)] ${className}`}
      viewBox="0 0 240 240"
      aria-hidden
    >
      <defs>
        <StipplePattern id="cv-stipple-web" />
      </defs>

      <HexFrameOpen className={layer()} />
      <GroundGuides className={layer(1)} />

      <g className={layer(2)}>
        <IsoSlab gx={86} gy={146} w={30} d={18} h={14} stippleId="cv-stipple-web" stippleOn="left" />
        <IsoSlab gx={114} gy={144} w={34} d={20} h={28} stippleId="cv-stipple-web" stippleOn="top" />
      </g>

      <g className={layer(3)}>
        <path d="M 100 98 H 140" {...ISO_GUIDE} />
        <path d="M 120 82 V 114" {...ISO_GUIDE} />
        <rect x="104" y="86" width="32" height="20" rx="1.5" {...ISO} opacity={0.85} />
        <Crosshair cx={120} cy={74} r={9} />
      </g>
    </svg>
  );
}