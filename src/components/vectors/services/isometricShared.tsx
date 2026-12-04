import React from 'react';

export const ISO = {
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 1,
  vectorEffect: 'non-scaling-stroke' as const,
  strokeLinejoin: 'miter' as const,
  strokeLinecap: 'square' as const,
};

export const ISO_GUIDE = {
  ...ISO,
  strokeDasharray: '2 4',
  opacity: 0.38,
};

/** Flat-top hex with drafting gap near upper-left vertex */
export function HexFrameOpen({ className = '' }: { className?: string }) {
  return (
    <g className={className}>
      <path
        d="M 120 36 L 194 76 L 194 164 L 120 204 L 46 164"
        pathLength={1}
        {...ISO}
      />
      <path d="M 54 78 L 120 36" pathLength={1} {...ISO} />
    </g>
  );
}

export function StipplePattern({ id }: { id: string }) {
  return (
    <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth="0.65" opacity="0.22" />
    </pattern>
  );
}

type SlabProps = {
  gx: number;
  gy: number;
  w?: number;
  d?: number;
  h?: number;
  stippleId?: string;
  stippleOn?: 'top' | 'left' | 'right';
};

/**
 * Isometric slab on ground (gx, gy) = front-left corner of the footprint.
 * w = width along x-axis, d = depth along z, h = height.
 */
export function IsoSlab({ gx, gy, w = 32, d = 22, h = 20, stippleId, stippleOn }: SlabProps) {
  const ex = w * 0.5;
  const ey = w * 0.29;
  const dx = d * 0.5;
  const dy = d * 0.29;

  const top = `M ${gx} ${gy - h} l ${ex} ${-ey} l ${w} 0 l ${dx} ${-dy} l ${-w} 0 z`;
  const right = `M ${gx + w} ${gy - h} l ${ex} ${ey} l 0 ${h} l ${dx} ${dy} l 0 ${-h} z`;
  const left = `M ${gx} ${gy} l ${ex} ${-ey} l ${w} 0 l 0 ${h} l ${-w} 0 z`;
  const front = `M ${gx + w} ${gy} l ${dx} ${-dy} l 0 ${h} l ${-dx} ${dy} z`;

  const fill = stippleId && stippleOn ? `url(#${stippleId})` : undefined;

  return (
    <g>
      <path d={top} pathLength={1} {...ISO} fill={stippleOn === 'top' ? fill : undefined} />
      <path d={right} pathLength={1} {...ISO} fill={stippleOn === 'right' ? fill : undefined} />
      <path d={left} pathLength={1} {...ISO} fill={stippleOn === 'left' ? fill : undefined} />
      <path d={front} pathLength={1} {...ISO} opacity={0.92} />
    </g>
  );
}

export function GroundGuides({ className = '' }: { className?: string }) {
  const guides = [
    'M 68 148 H 172',
    'M 80 136 H 160',
    'M 92 124 H 148',
    'M 56 160 H 184',
    'M 104 112 H 136',
    'M 120 108 V 168',
    'M 92 128 V 156',
    'M 148 128 V 156',
  ];
  return (
    <g className={className}>
      {guides.map((d) => (
        <path key={d} d={d} {...ISO_GUIDE} />
      ))}
    </g>
  );
}

export function Crosshair({ cx, cy, r = 10, className = '' }: { cx: number; cy: number; r?: number; className?: string }) {
  return (
    <g className={className}>
      <path d={`M ${cx - r} ${cy} H ${cx + r} M ${cx} ${cy - r} V ${cy + r}`} {...ISO} opacity={0.55} />
      <circle cx={cx} cy={cy} r="1.5" fill="currentColor" opacity={0.45} />
    </g>
  );
}

export function Node({ cx, cy, r = 3.5, className = '' }: { cx: number; cy: number; r?: number; className?: string }) {
  return <circle cx={cx} cy={cy} r={r} className={className} {...ISO} />;
}