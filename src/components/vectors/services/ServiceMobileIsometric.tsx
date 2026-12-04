'use client';

import React from 'react';
import {
  GroundGuides,
  HexFrameOpen,
  ISO,
  ISO_GUIDE,
  IsoSlab,
  Node,
  StipplePattern,
} from './isometricShared';
import { useIsoDraw } from './useIsoDraw';

export default function ServiceMobileIsometric({ className = '' }: { className?: string }) {
  const { ref, layer } = useIsoDraw();

  return (
    <svg
      ref={ref}
      className={`services-iso-svg text-[var(--text)] ${className}`}
      viewBox="0 0 240 240"
      aria-hidden
    >
      <defs>
        <StipplePattern id="cv-stipple-mobile" />
      </defs>

      <HexFrameOpen className={layer()} />
      <GroundGuides className={layer(1)} />

      <g className={layer(2)} opacity={0.9}>
        <rect x="132" y="58" width="14" height="88" rx="2" {...ISO} opacity={0.5} />
        <IsoSlab gx={76} gy={150} w={26} d={14} h={12} />
        <IsoSlab gx={100} gy={146} w={30} d={18} h={26} stippleId="cv-stipple-mobile" stippleOn="right" />
        <IsoSlab gx={126} gy={142} w={32} d={20} h={40} stippleId="cv-stipple-mobile" stippleOn="top" />
        <IsoSlab gx={114} gy={118} w={20} d={12} h={10} stippleId="cv-stipple-mobile" stippleOn="left" />
      </g>

      <g className={layer(3)}>
        <rect x="110" y="64" width="26" height="42" rx="3" {...ISO} opacity={0.88} />
        <path d="M 118 100 H 128" {...ISO} opacity={0.65} />
        <path d="M 164 70 Q 182 86 164 102" {...ISO} opacity={0.75} />
        <path d="M 172 60 Q 196 86 172 112" {...ISO_GUIDE} />
        <Node cx={164} cy={86} r={2.5} />
        <path d="M 64 88 H 100" {...ISO_GUIDE} />
      </g>
    </svg>
  );
}