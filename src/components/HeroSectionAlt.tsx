'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useTheme } from '@/components/ThemeProvider';

interface HeroSectionAltProps {
  onOpenApply?: () => void;
}

const HERO_METRICS = [
  {
    value: '50+',
    label: 'Startups Co-Built',
    description:
      'From Discovery Workshop to scalable launch, CodeVentures helps founders ship faster with up to 50% dev cost co-investment.',
  },
  {
    value: '20+ Yrs',
    label: 'Venture Studio Expertise',
    description:
      'As the startup studio of Armia Systems, CodeVentures pairs senior product squads with aligned cash-and-equity partnerships.',
  },
];

function GridSparkle({
  className = '',
  delay = '0s',
}: {
  className?: string;
  delay?: string;
}) {
  return (
    <span
      className={`hero2-sparkle pointer-events-none select-none inline-flex items-center justify-center ${className}`}
      style={{ animationDelay: delay }}
      aria-hidden="true"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 sm:w-9 sm:h-9"
      >
        <defs>
          <radialGradient id="hero2-flare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="45%" stopColor="#00BFA5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#00BFA5" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="18" cy="18" r="14" fill="url(#hero2-flare)" opacity="0.55" />
        <path
          d="M18 2L19.45 15.85L34 18L19.45 20.15L18 34L16.55 20.15L2 18L16.55 15.85L18 2Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

export default function HeroSectionAlt({ onOpenApply }: HeroSectionAltProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const bloomVideoRef = useRef<HTMLVideoElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const bottomCtaRef = useRef<HTMLDivElement>(null);

  const openApply = () => {
    if (onOpenApply) onOpenApply();
    else document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const video = bloomVideoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const startSlowBloom = () => {
      video.playbackRate = 0.55;
      void video.play().catch(() => {});
    };

    video.addEventListener('loadedmetadata', startSlowBloom);
    startSlowBloom();

    return () => {
      video.removeEventListener('loadedmetadata', startSlowBloom);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (bloomRef.current) {
        tl.fromTo(
          bloomRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.05, ease: 'power2.out' },
          0
        );
      }

      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.hero2-line');
        tl.fromTo(
          lines,
          { y: '105%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.85, stagger: 0.1 },
          0.12
        );
      }

      const cards = [leftCardRef.current, rightCardRef.current].filter(Boolean);
      if (cards.length > 0) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.14 },
          0.42
        );
      }

      if (bottomCtaRef.current) {
        tl.fromTo(
          bottomCtaRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.56
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative min-h-[100svh] w-full flex flex-col justify-between overflow-visible ${
        isLight ? 'bg-[#f6f8f7] text-cv-fg' : 'bg-[#060709] text-white'
      }`}
    >
      {/* Subtle architectural square grid background */}
      <div
        className="hero2-grid-bg absolute inset-0 z-0 pointer-events-none select-none"
        aria-hidden="true"
      />

      {/* Ambient radial emerald glow behind central sculptural artwork */}
      <div
        className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 w-[min(92vw,760px)] h-[min(92vw,760px)] rounded-full pointer-events-none z-0"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(0, 191, 165, 0.16) 0%, rgba(0, 191, 165, 0.04) 48%, transparent 72%)'
            : 'radial-gradient(circle, rgba(0, 191, 165, 0.16) 0%, rgba(0, 191, 165, 0.05) 42%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Main layout container */}
      <div className="relative z-10 site-wrap w-full flex-1 flex flex-col justify-between pt-24 sm:pt-28 lg:pt-24 xl:pt-28 pb-10 sm:pb-12 lg:pb-8 xl:pb-10">
        <div className="relative z-30 isolate">
          <div className="max-w-[46rem]">
            <h1
              ref={headlineRef}
              className={`hero2-headline text-[2.3rem] sm:text-[3.25rem] lg:text-[3.15rem] xl:text-[4.35rem] tracking-[-0.035em] leading-[1.08] ${
                isLight ? 'font-medium text-[#111111]' : 'font-normal text-white'
              }`}
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="hero2-line block">Transforming Ideas</span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="hero2-line block">
                  into{' '}
                  <em
                    className={`font-serif italic font-normal tracking-[-0.01em] pr-1 ${
                      isLight ? 'text-emerald-800' : 'text-white'
                    }`}
                  >
                    Exceptional
                  </em>{' '}
                  Startup
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="hero2-line block">Ventures.</span>
              </span>
            </h1>
          </div>
        </div>

        {/* LOWER STAGE: Centerpiece Sculptural Bloom + Floating Glass Metric Cards + Bottom-Right CTA */}
        <div className="relative z-[1] flex-1 flex flex-col justify-end mt-6 sm:mt-8 lg:mt-0 lg:min-h-[380px] xl:min-h-[460px]">
          {/* Desktop 4-point grid intersection sparkles */}
          <div className="hidden lg:block absolute left-[5%] xl:left-[7%] top-[12%] z-20 pointer-events-none">
            <GridSparkle
              className={isLight ? 'text-emerald-600' : 'text-white'}
              delay="0s"
            />
          </div>
          <div className="hidden lg:block absolute right-[13%] xl:right-[14%] top-[53%] z-20 pointer-events-none">
            <GridSparkle
              className={isLight ? 'text-emerald-600' : 'text-white'}
              delay="1.8s"
            />
          </div>

          {/* Centerpiece 3D Luminous Sculptural Bloom */}
          <div className="relative lg:absolute lg:inset-x-0 lg:bottom-[-2.5rem] xl:bottom-[-3.5rem] z-0 mx-auto aspect-square pointer-events-none select-none flex items-center justify-center overflow-visible w-[min(96vw,460px)] sm:w-[540px] lg:w-[640px] xl:w-[780px]">
            <div ref={bloomRef} className="relative h-full w-full overflow-visible">
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <filter
                  id="hero2-knockout"
                  x="-40%"
                  y="-40%"
                  width="180%"
                  height="180%"
                  filterUnits="objectBoundingBox"
                  colorInterpolationFilters="sRGB"
                >
                  <feColorMatrix
                    in="SourceGraphic"
                    type="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0.2126 0.7152 0.0722 0 0"
                    result="luma"
                  />
                  <feComponentTransfer in="luma" result="matte">
                    <feFuncA type="linear" slope="20" intercept="-0.45" />
                  </feComponentTransfer>
                  <feComposite in="SourceGraphic" in2="matte" operator="in" />
                </filter>
                <filter
                  id="hero2-knockout-light"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                  colorInterpolationFilters="sRGB"
                >
                  <feColorMatrix
                    in="SourceGraphic"
                    type="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0.33 0.33 0.33 0 -0.02"
                    result="luma"
                  />
                  <feComponentTransfer in="luma" result="matte">
                    <feFuncA type="linear" slope="12" intercept="-0.08" />
                  </feComponentTransfer>
                  <feComposite in="SourceGraphic" in2="matte" operator="in" result="cut" />
                  <feColorMatrix
                    in="cut"
                    type="matrix"
                    values="0.1 0.18 0.05 0 0.82  0.08 0.2 0.05 0 0.83  0.06 0.14 0.08 0 0.84  0 0 0 1 0"
                    result="pearl"
                  />
                  <feColorMatrix in="cut" type="luminanceToAlpha" result="cutLuma" />
                  <feComponentTransfer in="cutLuma" result="coreW">
                    <feFuncA type="table" tableValues="0 0 0.04 0.12 0.28 0.5 0.72 0.88 0.96 1 1" />
                  </feComponentTransfer>
                  <feComposite in="cut" in2="coreW" operator="in" result="corePart" />
                  <feComponentTransfer in="coreW" result="petalW">
                    <feFuncA type="table" tableValues="1 0" />
                  </feComponentTransfer>
                  <feComposite in="pearl" in2="petalW" operator="in" result="petalPart" />
                  <feMerge>
                    <feMergeNode in="petalPart" />
                    <feMergeNode in="corePart" />
                  </feMerge>
                </filter>
              </svg>
              <style>{`
                html:not(.dark) .hero2-bloom-matte {
                  filter: url(#hero2-knockout-light) saturate(1.18) contrast(1.05);
                }
                html.dark .hero2-bloom-matte {
                  filter: url(#hero2-knockout) brightness(1.08) contrast(1.04);
                }
              `}</style>
              <div className="hero2-bloom-paint">
                <div className="hero2-bloom-matte">
                  <video
                    ref={bloomVideoRef}
                    src="/assets/hero-2-bloom.mp4?v=2"
                    poster="/assets/hero-2-bloom.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-hidden
                    tabIndex={-1}
                    className="hero2-bloom-video"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Left Floating Glass Metric Card (positioned lower-left on lg+, matching reference) */}
          <div
            ref={leftCardRef}
            className="hero2-card relative lg:absolute lg:left-[2%] xl:left-[5%] lg:bottom-[10%] xl:bottom-[12%] z-20 w-full sm:w-auto lg:w-[240px] xl:w-[270px] rounded-2xl p-5 xl:p-6 mt-6 lg:mt-0 hidden lg:block"
          >
            <div
              className={`text-3xl xl:text-[2.5rem] tracking-[-0.03em] leading-none mb-2.5 ${
                isLight ? 'font-medium text-[#111111]' : 'font-normal text-white'
              }`}
            >
              {HERO_METRICS[0].value}
            </div>
            <div
              className={`text-sm font-semibold mb-1.5 ${
                isLight ? 'text-emerald-800' : 'text-neutral-200'
              }`}
            >
              {HERO_METRICS[0].label}
            </div>
            <p
              className={`text-xs leading-[1.6] ${
                isLight ? 'text-neutral-700' : 'text-neutral-400'
              }`}
            >
              {HERO_METRICS[0].description}
            </p>
          </div>

          {/* Right Floating Glass Metric Card (positioned mid-upper-right on lg+, matching reference) */}
          <div
            ref={rightCardRef}
            className="hero2-card relative lg:absolute lg:right-[2%] xl:right-[4%] lg:top-[0%] xl:top-[4%] z-20 w-full sm:w-auto lg:w-[250px] xl:w-[275px] rounded-2xl p-5 xl:p-6 hidden lg:block"
          >
            <div
              className={`text-3xl xl:text-[2.5rem] tracking-[-0.03em] leading-none mb-2.5 ${
                isLight ? 'font-medium text-[#111111]' : 'font-normal text-white'
              }`}
            >
              {HERO_METRICS[1].value}
            </div>
            <div
              className={`text-sm font-semibold mb-1.5 ${
                isLight ? 'text-emerald-800' : 'text-neutral-200'
              }`}
            >
              {HERO_METRICS[1].label}
            </div>
            <p
              className={`text-xs leading-[1.6] ${
                isLight ? 'text-neutral-700' : 'text-neutral-400'
              }`}
            >
              {HERO_METRICS[1].description}
            </p>
          </div>

          {/* Mobile & Tablet Metric Cards Grid (< lg) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 lg:hidden relative z-20">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="hero2-card rounded-2xl p-5">
                <div
                  className={`text-3xl tracking-[-0.03em] leading-none mb-2 ${
                    isLight ? 'font-medium text-[#111111]' : 'font-normal text-white'
                  }`}
                >
                  {metric.value}
                </div>
                <div
                  className={`text-sm font-semibold mb-1 ${
                    isLight ? 'text-emerald-800' : 'text-neutral-200'
                  }`}
                >
                  {metric.label}
                </div>
                <p
                  className={`text-xs leading-[1.6] ${
                    isLight ? 'text-neutral-700' : 'text-neutral-400'
                  }`}
                >
                  {metric.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom-Right Copy + Pill CTA (positioned bottom-right on lg+, clean stack on mobile) */}
          <div
            ref={bottomCtaRef}
            className="relative lg:absolute lg:right-[2%] xl:right-[4%] lg:bottom-[2%] z-20 mt-6 lg:mt-0 flex flex-col items-start lg:max-w-[245px] xl:max-w-[270px]"
          >
            <p
              className={`text-sm lg:text-xs xl:text-[13px] leading-[1.65] mb-4 ${
                isLight ? 'text-neutral-700' : 'text-neutral-400'
              }`}
            >
              Great startups need more than code — they need an invested technical co-founder
              built to ship, convert, and scale.
            </p>
            <button
              type="button"
              onClick={openApply}
              className="cv-btn-primary group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-cv-on-accent font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Book a Discovery Call</span>
              <span className="w-5 h-5 rounded-full bg-cv-on-accent/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5 text-cv-on-accent" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
