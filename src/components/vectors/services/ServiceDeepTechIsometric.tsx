'use client';

import React from 'react';
import {
  Crosshair,
  GroundGuides,
  HexFrameOpen,
  ISO,
  ISO_GUIDE,
  IsoSlab,
  Node,
  StipplePattern,
} from './isometricShared';
import { useIsoDraw } from './useIsoDraw';

export default function ServiceDeepTechIsometric({ className = '' }: { className?: string }) {
  const { ref, layer } = useIsoDraw();

  return (
    <svg
      ref={ref}
      className={`services-iso-svg text-[var(--text)] ${className}`}
      viewBox="0 0 240 240"
      aria-hidden
    >
      <defs>
        <StipplePattern id="cv-stipple-ai" />
      </defs>

      <HexFrameOpen className={layer()} />
      <GroundGuides className={layer(1)} />

      <g className={layer(2)}>
        <IsoSlab gx={70} gy={148} w={28} d={16} h={16} stippleId="cv-stipple-ai" stippleOn="left" />
        <IsoSlab gx={98} gy={144} w={32} d={22} h={32} stippleId="cv-stipple-ai" stippleOn="top" />
        <IsoSlab gx={126} gy={146} w={28} d={18} h={22} stippleId="cv-stipple-ai" stippleOn="right" />
        <IsoSlab gx={108} gy={124} w={22} d={14} h={12} />
      </g>

      <g className={layer(3)}>
        <Node cx={120} cy={78} />
        <Node cx={94} cy={92} />
        <Node cx={146} cy={90} />
        <path
          d="M 94 92 L 120 78 L 146 90 M 102 118 L 94 92 M 130 112 L 146 90 M 110 104 L 120 78"
          {...ISO_GUIDE}
        />
        <path d="M 78 72 H 162" {...ISO_GUIDE} />
        <Crosshair cx={120} cy={66} r={8} />
      </g>
    </svg>
  );
}