'use client';

import React from 'react';
import {
  iso,
  IsoBlock,
  IsoCluster,
  IsoHatchDefs,
  IsoHexShell,
} from './isometricShared';
import { useIsoDraw } from './useIsoDraw';

/** 02 — Deep Tech & AI: layered rising core with isometric signal topology */
const AI_BLOCKS: IsoBlock[] = [
  { x: 0, y: 0, h: 1.65 },
  { x: 1, y: 0, h: 2.15 },
  { x: 0, y: 1, h: 1.25 },
  { x: 1, y: 1, h: 1.75, accent: true },
  { x: 0, y: 2, h: 0.78 },
  { x: 2, y: 1, h: 1.15 },
  { x: 1, y: 2, h: 0.92 },
  { x: 2, y: 2, h: 1.48 },
];

const AI_NODES: Array<[number, number, number]> = [
  [1.5, 1.5, 2.55],
  [0.5, 0.5, 2.35],
  [1.5, 0.5, 2.7],
  [2.5, 2.5, 2.15],
];

export default function ServiceDeepTechIsometric({ className = '' }: { className?: string }) {
  const { ref, drawn } = useIsoDraw();

  const pCore = iso(...AI_NODES[0]);
  const pBack = iso(...AI_NODES[1]);
  const pTop = iso(...AI_NODES[2]);
  const pFront = iso(...AI_NODES[3]);

  const stemCore = iso(1.5, 1.5, 1.75);
  const stemBack = iso(0.5, 0.5, 1.65);
  const stemTop = iso(1.5, 0.5, 2.15);
  const stemFront = iso(2.5, 2.5, 1.48);

  return (
    <svg
      ref={ref}
      className={`services-iso-svg text-[var(--text)] ${className}`}
      viewBox="0 0 240 240"
      aria-hidden
    >
      <IsoHatchDefs id="cv-ai" />
      <IsoHexShell drawClass={drawn ? 'services-iso-hex is-drawn' : 'services-iso-hex'} />
      <IsoCluster
        blocks={AI_BLOCKS}
        hatchId="cv-ai"
        className={drawn ? 'services-iso-blocks is-drawn' : 'services-iso-blocks'}
      />

      {/* Precision 3D isometric node links hovering above the neural towers */}
      <g
        className={drawn ? 'services-iso-nodes is-drawn' : 'services-iso-nodes'}
        vectorEffect="non-scaling-stroke"
      >
        <g stroke="currentColor" strokeOpacity="0.28" strokeWidth="0.8" strokeDasharray="2 3">
          <line x1={stemCore[0]} y1={stemCore[1]} x2={pCore[0]} y2={pCore[1]} />
          <line x1={stemBack[0]} y1={stemBack[1]} x2={pBack[0]} y2={pBack[1]} />
          <line x1={stemTop[0]} y1={stemTop[1]} x2={pTop[0]} y2={pTop[1]} />
          <line x1={stemFront[0]} y1={stemFront[1]} x2={pFront[0]} y2={pFront[1]} />
        </g>
        <g stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="0.9">
          <line x1={pBack[0]} y1={pBack[1]} x2={pCore[0]} y2={pCore[1]} />
          <line x1={pTop[0]} y1={pTop[1]} x2={pCore[0]} y2={pCore[1]} />
          <line x1={pFront[0]} y1={pFront[1]} x2={pCore[0]} y2={pCore[1]} />
        </g>
        {[pBack, pTop, pFront].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="2.2"
            fill="var(--bg)"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="0.9"
          />
        ))}
        <circle
          cx={pCore[0]}
          cy={pCore[1]}
          r="2.8"
          fill="var(--accent)"
          fillOpacity="0.9"
        />
      </g>
    </svg>
  );
}
