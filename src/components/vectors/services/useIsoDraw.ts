'use client';

import { useEffect, useRef, useState } from 'react';

export function useIsoDraw() {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const layer = (delay = 0) =>
    drawn ? `services-iso-draw is-drawn${delay ? ` services-iso-draw--d${delay}` : ''}` : 'services-iso-draw';

  return { ref, drawn, layer };
}