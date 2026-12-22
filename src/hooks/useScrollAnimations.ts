import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, type RefObject } from 'react';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(containerRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Scrubbed inner-image parallax layers
      const parallaxImgs = gsap.utils.toArray<HTMLElement>('[data-parallax-img="true"]', root);
      parallaxImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.18 },
          {
            yPercent: 6,
            scale: 1.18,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement ?? img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });

      // 2. Differential depth parallax layers
      const depthLayers = gsap.utils.toArray<HTMLElement>('[data-parallax-speed]', root);
      depthLayers.forEach((layer) => {
        const speed = Number(layer.dataset.parallaxSpeed ?? '0');
        if (!speed) return;
        gsap.fromTo(
          layer,
          { y: speed * -28 },
          {
            y: speed * 28,
            ease: 'none',
            scrollTrigger: {
              trigger: layer,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      });

      // 3. Staggered editorial reveal sections (zero-latency safe: starts subtly offset, never stuck hidden)
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal]', root);
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          },
        );
      });
    }, root);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
