'use client';

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
// 6 Ascending Milestone Pillars (compact staircase, symmetric 10cqw margins, 42u gap)
const CANVAS_H = 1120;
const CHIP_WIDTH = 250;
const X_OFFSET = 0;

const NODES = [
  {
    x: 214,
    top: 912,
    h: 145,
    dotY: 855,
    plain: 'Milestone-backed capital',
    label: (
      <>
        Milestone-backed
        <br />
        capital
      </>
    ),
  },
  {
    x: 506,
    top: 832,
    h: 145,
    dotY: 775,
    plain: 'Build like co-founder',
    label: (
      <>
        Build like
        <br />
        co-founder
      </>
    ),
  },
  {
    x: 798,
    top: 752,
    h: 145,
    dotY: 695,
    plain: 'GTM that actually ships',
    label: (
      <>
        GTM that
        <br />
        actually ships
      </>
    ),
  },
  {
    x: 1090,
    top: 672,
    h: 145,
    dotY: 615,
    plain: 'Product & Engineering muscle',
    label: (
      <>
        Product &amp;
        <br />
        Engineering
        <br />
        muscle
      </>
    ),
  },
  {
    x: 1382,
    top: 592,
    h: 145,
    dotY: 535,
    plain: 'We help you land A-Players',
    label: (
      <>
        We help you
        <br />
        land A-Players
      </>
    ),
  },
  {
    x: 1674,
    top: 512,
    h: 145,
    dotY: 455,
    plain: 'A Network that opens doors',
    label: (
      <>
        A Network that
        <br />
        opens doors
      </>
    ),
  },
];

const cu = (val: number) => `calc(${val} * var(--u))`;
const cuy = (val: number) => `calc(${val} * var(--uy))`;

export default function ImpactMetrics() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLElement>(null);
  const stemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileRowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isMobile = window.matchMedia('(max-width: 760px)').matches;

    if (prefersReducedMotion || isMobile) {
      [...stemRefs.current, ...dotRefs.current, ...chipRefs.current].forEach(
        (el) => {
          if (el) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        }
      );
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(stemRefs.current, { opacity: 0 });
      gsap.set(dotRefs.current, {
        opacity: 0,
        scale: 0.7,
        transformOrigin: 'center center',
      });
      gsap.set(chipRefs.current, { opacity: 0, y: 14 });
    }, wrap);

    let played = false;
    const playEntrance = () => {
      if (played) return;
      played = true;
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      NODES.forEach((_, idx) => {
        const delay = idx * 0.07;
        tl.to(dotRefs.current[idx], { opacity: 1, scale: 1, duration: 0.35 }, delay);
        tl.to(stemRefs.current[idx], { opacity: 1, duration: 0.35 }, delay + 0.02);
        tl.to(chipRefs.current[idx], { opacity: 1, y: 0, duration: 0.42 }, delay + 0.04);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          playEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(wrap);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div id="credibility" className="relative w-full">
      {/* HyKr Exact Pinned Studio Canvas (Desktop & Tablet) */}
      <div ref={wrapRef} className="sst-wrap" data-no-motion="true">
        <section id="studio" ref={canvasRef} className="studio sst-canvas">
          {/* 6 Ascending Stems & Concentric Marker Dots */}
          {NODES.map((node, idx) => (
            <span key={`node-${node.x}`}>
              <span
                ref={(el) => {
                  stemRefs.current[idx] = el;
                }}
                className="sst-stem"
                style={{
                  left: `calc(${node.x + X_OFFSET - 1} * var(--u))`,
                  top: cuy(node.dotY),
                  height: `calc(${CANVAS_H - node.dotY} * var(--uy))`,
                }}
              />
              <span
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                className="sst-dot"
                style={{
                  left: `calc(${node.x + X_OFFSET} * var(--u) - 29 * var(--u))`,
                  top: `calc(${node.dotY} * var(--uy) - 29 * var(--u))`,
                }}
              />
            </span>
          ))}

          {/* 6 Milestone Floating Frosted Chips */}
          {NODES.map((node, idx) => (
            <div
              key={`chip-${node.x}`}
              ref={(el) => {
                chipRefs.current[idx] = el;
              }}
              className="sst-chip"
              style={{
                left: cu(node.x + X_OFFSET),
                top: cuy(node.top),
                width: cu(CHIP_WIDTH),
                height: cuy(node.h),
              }}
            >
              <span>{node.label}</span>
            </div>
          ))}

          {/* Studio Copy — hero typography */}
          <div className="sst-copy">
            <h2 className="sst-h2 sst-studio-title text-4xl sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px] font-bold tracking-[-0.035em] leading-[1.04]">
              A studio of operators,
              <br />
              not just investors.
            </h2>
            <p className="sst-sub sst-studio-body text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
              The Cheque is where most investors stop. It&apos;s where we start.
              We build alongside you on product, go-to-market,
              and growth — from idea to revenue to real scale.
            </p>
          </div>
        </section>
      </div>

      {/* 3. Mobile Fallback (Hidden on >=761px, Visible on Mobile) */}
      <section className="studio sst-mobile" data-no-motion="true">
        <h2 className="sst-m-h2 sst-studio-title text-4xl font-bold tracking-[-0.035em] leading-[1.04]">
          A studio of operators,
          <br />
          not just investors.
        </h2>
        <p className="sst-m-sub sst-studio-body text-base font-normal leading-relaxed">
          The Cheque is where most investors stop. It&apos;s where we start. We
          build alongside you on product, go-to-market, and growth — from
          idea to revenue to real scale.
        </p>

        <div className="sst-m-list">
          {NODES.map((node, idx) => (
            <div
              key={`m-row-${node.x}`}
              ref={(el) => {
                mobileRowRefs.current[idx] = el;
              }}
              className="sst-m-row"
            >
              <span className="sst-m-dot" />
              <div className="sst-m-chip">{node.plain}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
