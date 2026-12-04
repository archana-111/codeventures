'use client';

import React from 'react';
import {
  IsoBlock,
  IsoCluster,
  IsoHatchDefs,
  IsoHexShell,
} from './isometricShared';
import { useIsoDraw } from './useIsoDraw';

/** 01 — Web Platforms: clean modular foundations rising from an open 3x3 lattice */
const WEB_BLOCKS: IsoBlock[] = [
  { x: 0, y: 0, h: 1.55, accent: true },
  { x: 0, y: 1, h: 0.78 },
  { x: 1, y: 0, h: 0.62 },
  { x: 2, y: 1, h: 0.72 },
];

export default function ServiceWebIsometric({ className = '' }: { className?: string }) {
  const { ref, drawn } = useIsoDraw();

  return (
    <svg
      ref={ref}
      className={`services-iso-svg text-[var(--text)] ${className}`}
      viewBox="0 0 240 240"
      aria-hidden
    >
      <IsoHatchDefs id="cv-web" />
      <IsoHexShell drawClass={drawn ? 'services-iso-hex is-drawn' : 'services-iso-hex'} />
      <IsoCluster
        blocks={WEB_BLOCKS}
        hatchId="cv-web"
        className={drawn ? 'services-iso-blocks is-drawn' : 'services-iso-blocks'}
      />
    </svg>
  );
}
