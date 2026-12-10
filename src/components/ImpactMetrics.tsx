'use client';

import React, { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// 6 Ascending Milestone Pillars (symmetric 10cqw margins with 42u gap between pillars)
const CHIP_WIDTH = 250;
const X_OFFSET = 0;

const NODES = [
  {
    x: 214,
    top: 1199,
    h: 176,
    dotY: 1113,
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
    top: 1012,
    h: 187,
    dotY: 942,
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
    top: 846,
    h: 166,
    dotY: 747,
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
    top: 679,
    h: 167,
    dotY: 560,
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
    top: 519,
    h: 160,
    dotY: 356,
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
    top: 340,
    h: 179,
    dotY: 198,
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

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};

        if (!isDesktop || reduceMotion) {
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

        // Initial states
        gsap.set(stemRefs.current, { opacity: 0 });
        gsap.set(dotRefs.current, {
          opacity: 0,
          scale: 0.4,
          transformOrigin: 'center center',
        });
        gsap.set(chipRefs.current, { opacity: 0, y: 26 });

        // Pin timeline with scrub
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: '+=140%',
            pin: canvas,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        NODES.forEach((_, idx) => {
          const delay = 0.05 + idx * 0.13;
          tl.to(
            dotRefs.current[idx],
            { opacity: 1, scale: 1, duration: 0.2 },
            delay
          );
          tl.to(
            stemRefs.current[idx],
            { opacity: 1, duration: 0.25 },
            delay + 0.02
          );
          tl.to(
            chipRefs.current[idx],
            { opacity: 1, y: 0, duration: 0.3 },
            delay + 0.05
          );
        });

        tl.to({}, { duration: 0.25 });
      }
    );

    let resizeTimer: number;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(canvas);

    return () => {
      ro.disconnect();
      window.clearTimeout(resizeTimer);
      mm.revert();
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
                  height: `calc(${1614 - node.dotY} * var(--uy))`,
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

          {/* Bottom-right sculptural bloom filling empty canvas */}
          <div className="sst-bloom" aria-hidden="true">
            <svg width="0" height="0" className="pointer-events-none absolute overflow-hidden">
              <filter id="sst-bloom-knockout" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  in="SourceGraphic"
                  type="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0.33 0.33 0.33 0 -0.06"
                  result="luma"
                />
                <feComposite in="SourceGraphic" in2="luma" operator="in" />
              </filter>
              <filter id="sst-bloom-knockout-light" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  in="SourceGraphic"
                  type="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0.14 0.56 0.92 0 -0.01"
                  result="keyed"
                />
                <feColorMatrix
                  in="keyed"
                  type="matrix"
                  values="0.92 0.04 0.00 0 0  -0.07 1.1 0.04 0 0  -0.12 0.06 1.12 0 0  0 0 0 1 0"
                  result="teal"
                />
                <feComponentTransfer in="teal">
                  <feFuncR type="table" tableValues="0 0.1 0.22 0.36 0.5 0.62 0.72 0.8 0.86 0.9 0.93" />
                  <feFuncG type="table" tableValues="0 0.12 0.26 0.4 0.54 0.66 0.75 0.82 0.87 0.91 0.94" />
                  <feFuncB type="table" tableValues="0 0.12 0.26 0.42 0.56 0.68 0.77 0.84 0.88 0.92 0.95" />
                  <feFuncA type="identity" />
                </feComponentTransfer>
              </filter>
            </svg>
            <div className="sst-bloom-frame">
              <Image
                src="/assets/hero-2-bloom.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 36vw, 0px"
                className="sst-bloom-img object-contain"
              />
            </div>
          </div>

          {/* Studio Copy — hero typography */}
          <div className="sst-copy">
            <h2 className="sst-h2 sst-studio-title">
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
        <h2 className="sst-m-h2 sst-studio-title">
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
