"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from '../src/context/ScrollContext';
import { EASE_EDITORIAL } from '../src/utils/motionTokens';

interface PageTransitionContextValue {
  navigateWithCurtain: (targetHash: string, customLabel?: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigateWithCurtain: () => {},
  isTransitioning: false,
});

const SECTION_LABELS: Record<string, string> = {
  '#home': 'INÍCIO',
  '#sinais': '01 • SINAIS & SINTOMAS',
  '#methodology': '02 • ABORDAGEM TCC',
  '#about': '03 • SOBRE O PSICÓLOGO',
  '#services': '04 • SERVIÇOS CLÍNICOS',
  '#faq': '05 • DÚVIDAS COMUNS',
  '#contact': '06 • CONTATO',
};

export const PageTransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenis = useLenis();
  const [activeCurtain, setActiveCurtain] = useState<{ id: number; label: string } | null>(null);
  const busyRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const performScroll = useCallback(
    (targetHash: string, immediate = false) => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const shouldJump = immediate || prefersReducedMotion;

      if (targetHash === '#home' || targetHash === '#top') {
        if (lenis) {
          lenis.scrollTo(0, shouldJump ? { immediate: true, force: true } : { duration: 1.35, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        } else {
          window.scrollTo({ top: 0, behavior: shouldJump ? 'auto' : 'smooth' });
        }
        return;
      }

      const targetEl = document.querySelector<HTMLElement>(targetHash);
      if (!targetEl) return;

      if (lenis) {
        lenis.scrollTo(
          targetEl,
          shouldJump
            ? { offset: -64, immediate: true, force: true }
            : {
                offset: -64,
                duration: 1.35,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
              }
        );
      } else {
        targetEl.scrollIntoView({ behavior: shouldJump ? 'auto' : 'smooth' });
      }
    },
    [lenis]
  );

  const navigateWithCurtain = useCallback(
    (targetHash: string, customLabel?: string) => {
      if (!targetHash || targetHash === '#') return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // For same-page section anchors, glide seamlessly with Lenis unless customLabel explicitly requests a curtain
      if (!customLabel || prefersReducedMotion) {
        performScroll(targetHash, prefersReducedMotion);
        return;
      }

      if (busyRef.current) return;
      busyRef.current = true;
      clearTimers();

      const label = customLabel || SECTION_LABELS[targetHash] || 'LUIZ FELIPE • CRP 06/181948';
      setActiveCurtain({ id: Date.now(), label });

      const midTimer = window.setTimeout(() => {
        performScroll(targetHash, true);
        setActiveCurtain(null);
      }, 560);

      const doneTimer = window.setTimeout(() => {
        busyRef.current = false;
      }, 1350);

      timersRef.current.push(midTimer, doneTimer);
    },
    [performScroll]
  );

  useEffect(() => {
    const handleDocumentAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.hasAttribute('data-no-curtain')) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      event.preventDefault();
      const explicitCurtainLabel = anchor.hasAttribute('data-curtain')
        ? anchor.getAttribute('data-transition-label') || SECTION_LABELS[href] || 'LUIZ FELIPE'
        : undefined;
      navigateWithCurtain(href, explicitCurtainLabel);
    };

    document.addEventListener('click', handleDocumentAnchorClick);
    return () => document.removeEventListener('click', handleDocumentAnchorClick);
  }, [navigateWithCurtain]);

  return (
    <PageTransitionContext.Provider
      value={{
        navigateWithCurtain,
        isTransitioning: activeCurtain !== null,
      }}
    >
      {children}

      <AnimatePresence mode="wait">
        {activeCurtain && (
          <motion.div
            key={activeCurtain.id}
            aria-hidden="true"
            initial={{ scaleY: 0, transformOrigin: 'bottom' }}
            animate={{
              scaleY: 1,
              transformOrigin: 'bottom',
              transition: { duration: 0.8, ease: EASE_EDITORIAL },
            }}
            exit={{
              scaleY: 0,
              transformOrigin: 'top',
              transition: { duration: 0.72, ease: EASE_EDITORIAL },
            }}
            className="fixed inset-0 z-[9995] bg-stone-950 pointer-events-none flex items-center justify-center overflow-hidden"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.2, y: 0, transition: { duration: 0.4, ease: EASE_EDITORIAL } }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.3, ease: EASE_EDITORIAL } }}
              className="font-serif text-white text-xs sm:text-sm tracking-[0.35em] uppercase select-none"
            >
              {activeCurtain.label}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  );
};

export const usePageTransition = () => useContext(PageTransitionContext);
