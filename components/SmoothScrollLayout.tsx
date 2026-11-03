"use client";

import React, { useRef, useLayoutEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

interface SmoothScrollLayoutProps {
  children: React.ReactNode;
}

const SmoothScrollLayout: React.FC<SmoothScrollLayoutProps> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useLayoutEffect(() => {
    const lenis = new Lenis({
      lerp: 0.05,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
      autoRaf: false,
      respectReducedMotion: false,
      anchors: false,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    // Sincroniza o ScrollTrigger a cada frame do Lenis
    lenis.on('scroll', ScrollTrigger.update);

    // Loop de alta precisão via GSAP Ticker (em milissegundos)
    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update, false, true);
    gsap.ticker.lagSmoothing(0);

    // Intercepta cliques em âncoras internas (#home, #sinais, #methodology, #about, #services, #contact)
    // aplicando preventDefault() para impedir o salto seco nativo do navegador
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;

      const hash = href.slice(hashIndex);
      if (!hash || hash === '#') return;

      if (hash === '#home' || hash === '#top') {
        event.preventDefault();
        lenis.scrollTo(0, {
          duration: 1.35,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }

      const targetElement = document.querySelector<HTMLElement>(hash);
      if (targetElement) {
        event.preventDefault();
        lenis.scrollTo(targetElement, {
          offset: -80,
          duration: 1.35,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      lenis.off('scroll', ScrollTrigger.update);
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__lenis;
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScrollLayout;
