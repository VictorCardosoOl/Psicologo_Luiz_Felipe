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
    (targetHash: string) => {
      if (targetHash === '#home' || targetHash === '#top') {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true, force: true });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      const targetEl = document.querySelector<HTMLElement>(targetHash);
      if (!targetEl) return;

      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -32, immediate: true, force: true });
      } else {
        targetEl.scrollIntoView({ behavior: 'auto' });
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

      if (prefersReducedMotion) {
        performScroll(targetHash);
        return;
      }

      if (busyRef.current) return;
      busyRef.current = true;
      clearTimers();

      const label = customLabel || SECTION_LABELS[targetHash] || 'LUIZ FELIPE • CRP 06/181948';
      setActiveCurtain({ id: Date.now(), label });

      const midTimer = window.setTimeout(() => {
        performScroll(targetHash);
        setActiveCurtain(null);
      }, 500);

      const doneTimer = window.setTimeout(() => {
        busyRef.current = false;
      }, 1250);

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
      navigateWithCurtain(href, anchor.getAttribute('data-transition-label') || undefined);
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
              transition: { duration: 0.72, ease: EASE_EDITORIAL },
            }}
            exit={{
              scaleY: 0,
              transformOrigin: 'top',
              transition: { duration: 0.65, ease: EASE_EDITORIAL },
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
