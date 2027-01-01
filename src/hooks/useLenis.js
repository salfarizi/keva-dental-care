import { useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';

export function useLenis(isLocked = false) {
  const lenisRef = useRef(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    const raf = (time) => {
      lenis.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    };

    rafIdRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;

    if (isLocked) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isLocked]);

  const scrollTo = useCallback((target, options = {}) => {
    const mergedOptions = { offset: -80, ...options };
    const lenis = lenisRef.current;

    if (lenis) {
      lenis.scrollTo(target, mergedOptions);
      return;
    }

    if (typeof target === 'string') {
      const element = document.querySelector(target);
      if (element) {
        const top =
          element.getBoundingClientRect().top + window.scrollY + (mergedOptions.offset || 0);
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  return { scrollTo };
}
