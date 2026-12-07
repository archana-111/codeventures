'use client';

import React, { useEffect, useRef, useState } from 'react';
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
  const introRef = useRef<HTMLParagraphElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const bloomVideoRef = useRef<HTMLVideoElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const bottomCtaRef = useRef<HTMLDivElement>(null);
  const [isLoopFading, setIsLoopFading] = useState(false);

  const openApply = () => {
    if (onOpenApply) onOpenApply();
    else document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Slow, hypnotic blooming playback with soft hold & crossfade loop (no hard cut)
  useEffect(() => {
    const video = bloomVideoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    let holdTimer: number | undefined;
    let fadeTimer: number | undefined;
    let cancelled = false;

    const startSlowBloom = () => {
      if (cancelled) return;
      video.playbackRate = 0.55;
      void video.play().catch(() => {});
    };

    const handleEnded = () => {
      if (cancelled) return;
      // Hold in full bloom briefly, then fade softly before restarting the next slow bloom
      holdTimer = window.setTimeout(() => {
        if (cancelled) return;
        setIsLoopFading(true);
        fadeTimer = window.setTimeout(() => {
          if (cancelled) return;
          video.currentTime = 0;
          video.playbackRate = 0.55;
          void video.play().catch(() => {});
          setIsLoopFading(false);
        }, 650);
      }, 2400);
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('loadedmetadata', startSlowBloom);
    startSlowBloom();

    return () => {
      cancelled = true;
      window.clearTimeout(holdTimer);
      window.clearTimeout(fadeTimer);
      video.removeEventListener('ended', handleEnded);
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
          { opacity: 0, scale: 0.9, y: 28 },
          { opacity: 1, scale: 1, y: 0, duration: 1.15, ease: 'power2.out' },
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

      if (introRef.current) {
        tl.fromTo(
          introRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.32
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
      className={`relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden ${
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
        {/* TOP ROW: Editorial Headline (left) + Concise Studio Statement (right) */}
        <div className="relative z-20 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-8">
          <div className="max-w-[46rem]">
            <h1
              ref={headlineRef}
              className={`text-[2.3rem] sm:text-[3.25rem] lg:text-[3.15rem] xl:text-[4.35rem] font-normal tracking-[-0.035em] leading-[1.06] ${
                isLight ? 'text-cv-fg' : 'text-white'
              }`}
            >
              <span className="block overflow-hidden">
                <span className="hero2-line block">Transforming Ideas</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero2-line block">
                  into{' '}
                  <em
                    className={`font-serif italic font-normal tracking-[-0.01em] pr-1 ${
                      isLight ? 'text-emerald-700' : 'text-white'
                    }`}
                  >
                    Exceptional
                  </em>{' '}
                  Startup
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero2-line block">Ventures.</span>
              </span>
            </h1>
          </div>

          <p
            ref={introRef}
            className={`text-sm sm:text-[15px] lg:text-[13px] xl:text-sm leading-[1.6] max-w-[26rem] lg:max-w-[16.5rem] lg:text-right lg:pt-2 ${
              isLight ? 'text-cv-fg-muted' : 'text-neutral-400'
            }`}
          >
            We co-build intuitive, scalable digital products alongside founders — from
            day-zero architecture to global market scale.
          </p>
        </div>

        {/* LOWER STAGE: Centerpiece Sculptural Bloom + Floating Glass Metric Cards + Bottom-Right CTA */}
        <div className="relative flex-1 flex flex-col justify-end mt-6 sm:mt-8 lg:mt-0 lg:min-h-[380px] xl:min-h-[460px]">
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
          <div className="relative lg:absolute lg:inset-x-0 lg:bottom-[-4.5rem] xl:bottom-[-6rem] z-10 mx-auto w-[min(94vw,420px)] sm:w-[500px] lg:w-[580px] xl:w-[740px] aspect-square pointer-events-none select-none flex items-center justify-center">
            <div ref={bloomRef} className="relative w-full h-full">
              <div
                className={`hero2-bloom-float relative w-full h-full ${
                  isLight
                    ? 'rounded-full overflow-hidden bg-[#060709] shadow-[0_32px_90px_-24px_rgba(0,191,165,0.35)] ring-1 ring-black/10'
                    : ''
                }`}
                style={
                  !isLight
                    ? {
                        maskImage:
                          'radial-gradient(ellipse 72% 74% at 50% 52%, #000 58%, transparent 96%)',
                        WebkitMaskImage:
                          'radial-gradient(ellipse 72% 74% at 50% 52%, #000 58%, transparent 96%)',
                      }
                    : undefined
                }
              >
                <video
                  ref={bloomVideoRef}
                  src="/assets/hero-2-bloom.mp4?v=2"
                  poster="/assets/hero-2-bloom.jpg"
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden
                  tabIndex={-1}
                  className={`w-full h-full object-contain scale-[1.08] sm:scale-[1.12] origin-center transition-opacity duration-700 ease-in-out ${
                    isLoopFading ? 'opacity-0' : 'opacity-100'
                  } ${
                    isLight ? '' : 'mix-blend-screen brightness-110 contrast-105'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Left Floating Glass Metric Card (positioned lower-left on lg+, matching reference) */}
          <div
            ref={leftCardRef}
            className="hero2-card relative lg:absolute lg:left-[2%] xl:left-[5%] lg:bottom-[10%] xl:bottom-[12%] z-20 w-full sm:w-auto lg:w-[240px] xl:w-[270px] rounded-2xl p-5 xl:p-6 mt-6 lg:mt-0 hidden lg:block"
          >
            <div
              className={`text-3xl xl:text-[2.5rem] font-normal tracking-[-0.03em] leading-none mb-2.5 ${
                isLight ? 'text-cv-fg' : 'text-white'
              }`}
            >
              {HERO_METRICS[0].value}
            </div>
            <div
              className={`text-sm font-medium mb-1.5 ${
                isLight ? 'text-emerald-700' : 'text-neutral-200'
              }`}
            >
              {HERO_METRICS[0].label}
            </div>
            <p
              className={`text-xs leading-[1.55] ${
                isLight ? 'text-cv-fg-muted' : 'text-neutral-400'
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
              className={`text-3xl xl:text-[2.5rem] font-normal tracking-[-0.03em] leading-none mb-2.5 ${
                isLight ? 'text-cv-fg' : 'text-white'
              }`}
            >
              {HERO_METRICS[1].value}
            </div>
            <div
              className={`text-sm font-medium mb-1.5 ${
                isLight ? 'text-emerald-700' : 'text-neutral-200'
              }`}
            >
              {HERO_METRICS[1].label}
            </div>
            <p
              className={`text-xs leading-[1.55] ${
                isLight ? 'text-cv-fg-muted' : 'text-neutral-400'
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
                  className={`text-3xl font-normal tracking-[-0.03em] leading-none mb-2 ${
                    isLight ? 'text-cv-fg' : 'text-white'
                  }`}
                >
                  {metric.value}
                </div>
                <div
                  className={`text-sm font-medium mb-1 ${
                    isLight ? 'text-emerald-700' : 'text-neutral-200'
                  }`}
                >
                  {metric.label}
                </div>
                <p
                  className={`text-xs leading-[1.55] ${
                    isLight ? 'text-cv-fg-muted' : 'text-neutral-400'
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
              className={`text-sm lg:text-xs xl:text-[13px] leading-[1.6] mb-4 ${
                isLight ? 'text-cv-fg-muted' : 'text-neutral-400'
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
