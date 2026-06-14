import { useState, useEffect, useRef } from 'react';

export function useScroll() {
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const updateScroll = () => {
      const currentScrollY = window.scrollY;

      setIsVisible((prev) => {
        if (currentScrollY < 500) return false;
        if (currentScrollY > lastScrollY.current) return false;
        return true;
      });

      const isCurrentlyScrolled = currentScrollY > 10;
      setScrolled((prev) => prev !== isCurrentlyScrolled ? isCurrentlyScrolled : prev);

      lastScrollY.current = currentScrollY;
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateScroll);
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Run once on mount to set initial state
    updateScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { scrolled, isVisible };
}
