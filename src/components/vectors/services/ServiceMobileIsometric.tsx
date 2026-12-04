'use client';

import React from 'react';
import {
  IsoBlock,
  IsoCluster,
  IsoHatchDefs,
  IsoHexShell,
} from './isometricShared';
import { useIsoDraw } from './useIsoDraw';

/** 03 — Mobile Apps: full-scale 3x3 sculpted skyline filling the hex volume */
const MOBILE_BLOCKS: IsoBlock[] = [
  { x: 0, y: 0, h: 2.15 },
  { x: 1, y: 0, h: 2.55 },
  { x: 0, y: 1, h: 2.35 },
  { x: 2, y: 0, h: 1.92 },
  { x: 1, y: 1, h: 2.8, accent: true },
  { x: 0, y: 2, h: 1.65 },
  { x: 2, y: 1, h: 2.42 },
  { x: 1, y: 2, h: 2.05 },
  { x: 2, y: 2, h: 1.08 },
];

export default function ServiceMobileIsometric({ className = '' }: { className?: string }) {
  const { ref, drawn } = useIsoDraw();

  return (
    <svg
      ref={ref}
      className={`services-iso-svg text-[var(--text)] ${className}`}
      viewBox="0 0 240 240"
      aria-hidden
    >
      <IsoHatchDefs id="cv-mobile" />
      <IsoHexShell drawClass={drawn ? 'services-iso-hex is-drawn' : 'services-iso-hex'} />
      <IsoCluster
        blocks={MOBILE_BLOCKS}
        hatchId="cv-mobile"
        className={drawn ? 'services-iso-blocks is-drawn' : 'services-iso-blocks'}
      />
    </svg>
  );
}
