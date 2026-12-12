"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lenisExponentialOut } from '../utils/motionTokens';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

interface ScrollContextValue {
  lenis: Lenis | null;
}

const ScrollContext = createContext<ScrollContextValue>({ lenis: null });

export const ScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenisInstance = new Lenis({
      duration: prefersReducedMotion ? 0.1 : 1.5,
      easing: lenisExponentialOut,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    window.__lenis = lenisInstance;
    setLenis(lenisInstance);

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };

    lenisInstance.on('scroll', onLenisScroll);

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value?: number) {
        if (arguments.length && typeof value === 'number') {
          lenisInstance.scrollTo(value, { immediate: true });
        }
        return lenisInstance.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    const raf = (time: number) => {
      lenisInstance.raf(time);
      rafIdRef.current = window.requestAnimationFrame(raf);
    };

    rafIdRef.current = window.requestAnimationFrame(raf);

    const refreshTimer = window.setTimeout(() => {
      lenisInstance.resize();
      ScrollTrigger.refresh();
    }, 150);

    let resizeDebounce: number | null = null;
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (resizeDebounce !== null) {
              window.clearTimeout(resizeDebounce);
            }
            resizeDebounce = window.setTimeout(() => {
              lenisInstance.resize();
              ScrollTrigger.refresh();
            }, 160);
          })
        : null;

    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      window.clearTimeout(refreshTimer);
      if (resizeDebounce !== null) {
        window.clearTimeout(resizeDebounce);
      }
      resizeObserver?.disconnect();
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      lenisInstance.off('scroll', onLenisScroll);
      lenisInstance.destroy();
      if (window.__lenis === lenisInstance) {
        delete window.__lenis;
      }
      setLenis(null);
    };
  }, []);

  return <ScrollContext.Provider value={{ lenis }}>{children}</ScrollContext.Provider>;
};

export const useLenis = (): Lenis | null => {
  const context = useContext(ScrollContext);
  return context.lenis;
};
