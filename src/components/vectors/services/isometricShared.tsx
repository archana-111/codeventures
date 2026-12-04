import React from 'react';

export const ISO_STROKE = {
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 1,
  vectorEffect: 'non-scaling-stroke' as const,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
};

export function HatchPattern({ id }: { id: string }) {
  return (
    <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
    </pattern>
  );
}

export function HexOutline({ className = '' }: { className?: string }) {
  return (
    <polygon
      points="120,28 198,73 198,163 120,208 42,163 42,73"
      className={className}
      pathLength={1}
      {...ISO_STROKE}
    />
  );
}

type IsoCubeProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  hatchId?: string;
  hatchFace?: 'top' | 'right' | 'left';
};

/** Simple isometric block: x,y = front-bottom corner on the ground grid */
export function IsoCube({ x, y, w = 28, h = 22, hatchId, hatchFace }: IsoCubeProps) {
  const dx = w * 0.5;
  const dy = w * 0.28;
  const top = `M${x} ${y - h} l${dx} ${-dy} l${w} 0 l${dx} ${dy} l${-w} 0 z`;
  const right = `M${x + w} ${y - h} l${dx} ${dy} l0 ${h} l${-dx} ${dy} l0 ${-h} z`;
  const left = `M${x} ${y} l${dx} ${-dy} l${w} 0 l0 ${h} l${-w} 0 l${-dx} ${-dy} z`;

  const hatch = hatchId ? `url(#${hatchId})` : undefined;

  return (
    <g>
      <path d={top} {...ISO_STROKE} fill={hatchFace === 'top' ? hatch : undefined} />
      <path d={right} {...ISO_STROKE} fill={hatchFace === 'right' ? hatch : undefined} />
      <path d={left} {...ISO_STROKE} fill={hatchFace === 'left' ? hatch : undefined} />
    </g>
  );
}

export function IsoGrid({ className = '' }: { className?: string }) {
  const lines = [
    'M72 138 L168 138',
    'M84 126 L156 126',
    'M96 114 L144 114',
    'M60 150 L180 150',
    'M108 102 L132 102',
  ];
  return (
    <g className={className} opacity={0.55}>
      {lines.map((d) => (
        <path key={d} d={d} {...ISO_STROKE} />
      ))}
    </g>
  );
}