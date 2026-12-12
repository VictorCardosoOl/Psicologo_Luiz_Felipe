'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { evaluateSmartNavbarState, SmartNavbarState } from '../src/utils/smartScroll';

export interface UseSmartScrollOptions {
  /** Minimum pixel delta before toggling visibility (default: 8px). */
  threshold?: number;
  /** Scroll Y below which the navbar is considered integrated at the top (default: 16px). */
  topOffset?: number;
  /** Scroll Y after which downward scroll can hide the navbar (default: 72px). */
  hideAfter?: number;
  /** When true (e.g. mobile menu open), the navbar stays pinned and never hides. */
  isLocked?: boolean;
  /** Reveal navbar when pointer approaches top edge of desktop viewport. */
  enableMouseProximity?: boolean;
}

export function useSmartScroll({
  threshold = 8,
  topOffset = 16,
  hideAfter = 72,
  isLocked = false,
  enableMouseProximity = true,
}: UseSmartScrollOptions = {}) {
  const [state, setState] = useState<SmartNavbarState>({
    isVisible: true,
    isAtTop: true,
    isElevated: false,
  });

  const stateRef = useRef<SmartNavbarState>(state);
  const lastScrollYRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const isLockedRef = useRef<boolean>(isLocked);

  useEffect(() => {
    isLockedRef.current = isLocked;
    if (isLocked && !stateRef.current.isVisible) {
      const next: SmartNavbarState = { ...stateRef.current, isVisible: true };
      stateRef.current = next;
      setState(next);
    }
  }, [isLocked]);

  const reveal = useCallback(() => {
    if (!stateRef.current.isVisible) {
      const next: SmartNavbarState = { ...stateRef.current, isVisible: true };
      stateRef.current = next;
      setState(next);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Sync initial position on mount (e.g. reload mid-page)
    const initialY = Math.max(0, window.scrollY || window.pageYOffset || 0);
    lastScrollYRef.current = initialY;
    const initialAtTop = initialY <= topOffset;
    const synced: SmartNavbarState = {
      isVisible: true,
      isAtTop: initialAtTop,
      isElevated: !initialAtTop,
    };
    stateRef.current = synced;
    setState(synced);

    const updateOnFrame = () => {
      rafIdRef.current = null;
      const currentY = window.scrollY || window.pageYOffset || 0;
      const { nextState, shouldUpdateAnchor } = evaluateSmartNavbarState({
        currentScrollY: currentY,
        lastScrollY: lastScrollYRef.current,
        innerHeight: window.innerHeight,
        scrollHeight: document.documentElement.scrollHeight,
        currentState: stateRef.current,
        isLocked: isLockedRef.current,
        threshold,
        topOffset,
        hideAfter,
      });

      if (shouldUpdateAnchor) {
        lastScrollYRef.current = Math.max(0, currentY);
      }

      if (
        nextState.isVisible !== stateRef.current.isVisible ||
        nextState.isAtTop !== stateRef.current.isAtTop ||
        nextState.isElevated !== stateRef.current.isElevated
      ) {
        stateRef.current = nextState;
        setState(nextState);
      }
    };

    const handleScroll = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(updateOnFrame);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [threshold, topOffset, hideAfter]);

  useEffect(() => {
    if (!enableMouseProximity || typeof window === 'undefined') return;

    const handleMouseMove = (event: MouseEvent) => {
      if (event.clientY <= 80 && !stateRef.current.isVisible) {
        reveal();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [enableMouseProximity, reveal]);

  return {
    isVisible: state.isVisible,
    isAtTop: state.isAtTop,
    isElevated: state.isElevated,
    reveal,
  };
}
