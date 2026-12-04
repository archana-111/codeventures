import React from 'react';

const CX = 120;
const CY = 120;
const UX = 24;
const UY = 13.86;
const UZ = 27.72;

export function iso(x: number, y: number, z: number): [number, number] {
  const px = CX + (x - y) * UX;
  const py = CY + (x + y) * UY - z * UZ;
  return [Math.round(px * 100) / 100, Math.round(py * 100) / 100];
}

export function pts(coords: Array<[number, number]>): string {
  return coords.map(([x, y]) => `${x},${y}`).join(' ');
}

export type IsoBlock = {
  x: number;
  y: number;
  h: number;
  z0?: number;
  dx?: number;
  dy?: number;
  accent?: boolean;
};

export function IsoHatchDefs({ id }: { id: string }) {
  return (
    <defs>
      {/* Left-face isometric hatch: lines parallel to +30deg front-left edge */}
      <pattern
        id={`${id}-hatch`}
        width="5"
        height="3.6"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(30)"
      >
        <line
          x1="0"
          y1="0"
          x2="5"
          y2="0"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity="0.34"
        />
      </pattern>
      <pattern
        id={`${id}-hatch-accent`}
        width="5"
        height="3.6"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(30)"
      >
        <line
          x1="0"
          y1="0"
          x2="5"
          y2="0"
          stroke="var(--accent)"
          strokeWidth="0.75"
          strokeOpacity="0.48"
        />
      </pattern>
    </defs>
  );
}

/** Regular hexagon matching the exact silhouette of a 3x3x3 isometric cube */
export function IsoHexShell({ drawClass = '' }: { drawClass?: string }) {
  const outer = pts([
    iso(0, 0, 3),
    iso(3, 0, 3),
    iso(3, 0, 0),
    iso(3, 3, 0),
    iso(0, 3, 0),
    iso(0, 3, 3),
  ]);

  const leftWall = pts([iso(0, 0, 3), iso(0, 0, 0), iso(0, 3, 0), iso(0, 3, 3)]);
  const rightWall = pts([iso(0, 0, 3), iso(3, 0, 3), iso(3, 0, 0), iso(0, 0, 0)]);
  const floor = pts([iso(0, 0, 0), iso(3, 0, 0), iso(3, 3, 0), iso(0, 3, 0)]);

  const [oX, oY] = iso(0, 0, 0);
  const [tX, tY] = iso(0, 0, 3);
  const [lX, lY] = iso(0, 3, 0);
  const [rX, rY] = iso(3, 0, 0);

  return (
    <g>
      {/* Subtle architectural cutaway planes */}
      <polygon points={leftWall} fill="currentColor" fillOpacity="0.025" stroke="none" />
      <polygon points={rightWall} fill="currentColor" fillOpacity="0.012" stroke="none" />
      <polygon points={floor} fill="var(--bg)" stroke="none" />

      {/* Back corner interior axes */}
      <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="0.85" vectorEffect="non-scaling-stroke">
        <line x1={oX} y1={oY} x2={tX} y2={tY} />
        <line x1={oX} y1={oY} x2={lX} y2={lY} />
        <line x1={oX} y1={oY} x2={rX} y2={rY} />
      </g>

      {/* 3x3 isometric floor grid */}
      <g stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.85" vectorEffect="non-scaling-stroke">
        {[1, 2].map((i) => {
          const [ax, ay] = iso(i, 0, 0);
          const [bx, by] = iso(i, 3, 0);
          const [cx, cy] = iso(0, i, 0);
          const [dx, dy] = iso(3, i, 0);
          return (
            <React.Fragment key={i}>
              <line x1={ax} y1={ay} x2={bx} y2={by} />
              <line x1={cx} y1={cy} x2={dx} y2={dy} />
            </React.Fragment>
          );
        })}
      </g>

      {/* Outer crisp hexagon frame */}
      <polygon
        points={outer}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="1"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        className={drawClass}
      />
    </g>
  );
}

export function IsoPrism({
  block,
  hatchId,
}: {
  block: IsoBlock;
  hatchId: string;
}) {
  const x0 = block.x;
  const y0 = block.y;
  const x1 = x0 + (block.dx ?? 1);
  const y1 = y0 + (block.dy ?? 1);
  const z0 = block.z0 ?? 0;
  const z1 = z0 + block.h;

  const top = pts([iso(x0, y0, z1), iso(x1, y0, z1), iso(x1, y1, z1), iso(x0, y1, z1)]);
  const left = pts([iso(x0, y1, z1), iso(x1, y1, z1), iso(x1, y1, z0), iso(x0, y1, z0)]);
  const right = pts([iso(x1, y1, z1), iso(x1, y0, z1), iso(x1, y0, z0), iso(x1, y1, z0)]);

  const strokeColor = block.accent ? 'var(--accent)' : 'currentColor';
  const strokeOpacity = block.accent ? 0.78 : 0.48;

  return (
    <g className={block.accent ? 'services-iso-accent-prism' : undefined}>
      {/* Left face: opaque canvas base + architectural isometric hatch */}
      <polygon points={left} fill="var(--bg)" stroke="none" />
      <polygon
        points={left}
        fill={`url(#${hatchId}${block.accent ? '-hatch-accent' : '-hatch'})`}
        stroke={strokeColor}
        strokeOpacity={strokeOpacity}
        strokeWidth="0.95"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Right face: clean lit surface */}
      <polygon
        points={right}
        fill="var(--bg)"
        stroke={strokeColor}
        strokeOpacity={strokeOpacity}
        strokeWidth="0.95"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <polygon
        points={right}
        fill={block.accent ? 'var(--accent)' : 'currentColor'}
        fillOpacity={block.accent ? '0.045' : '0.015'}
        stroke="none"
      />

      {/* Top face: brightest plane */}
      <polygon
        points={top}
        fill="var(--bg)"
        stroke={strokeColor}
        strokeOpacity={block.accent ? 0.85 : 0.5}
        strokeWidth="0.95"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {block.accent ? (
        <polygon points={top} fill="var(--accent)" fillOpacity="0.1" stroke="none" />
      ) : null}
    </g>
  );
}

/** Renders blocks in exact back-to-front painter's order */
export function IsoCluster({
  blocks,
  hatchId,
  className = '',
}: {
  blocks: IsoBlock[];
  hatchId: string;
  className?: string;
}) {
  const sorted = [...blocks].sort((a, b) => {
    const depthA = a.x + a.y;
    const depthB = b.x + b.y;
    if (depthA !== depthB) return depthA - depthB;
    return (a.z0 ?? 0) - (b.z0 ?? 0);
  });

  return (
    <g className={className}>
      {sorted.map((block, i) => (
        <IsoPrism key={`${block.x}-${block.y}-${block.z0 ?? 0}-${i}`} block={block} hatchId={hatchId} />
      ))}
    </g>
  );
}
