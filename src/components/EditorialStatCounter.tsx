'use client';

import React, { useEffect, useRef, useState } from 'react';

type EditorialStatCounterProps = {
  value: number;
  prefix?: string;
  accentSuffix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

export default function EditorialStatCounter({
  value,
  prefix = '',
  accentSuffix = '',
  suffix = '',
  duration = 1200,
  className = '',
}: EditorialStatCounterProps) {
  const [count, setCount] = useState(value);
  const rootRef = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCount(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || animated.current) return;
          animated.current = true;
          setCount(0);
          const start = performance.now();
          const frame = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const ease = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(value * ease));
            if (p < 1) requestAnimationFrame(frame);
            else setCount(value);
          };
          requestAnimationFrame(frame);
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={rootRef} className={className}>
      {prefix ? <span className="services-stat-accent">{prefix}</span> : null}
      <span className="tabular-nums">{count}</span>
      {accentSuffix ? (
        <span className="services-stat-accent">{accentSuffix}</span>
      ) : suffix ? (
        <span className="services-stat-accent">{suffix}</span>
      ) : null}
    </span>
  );
}