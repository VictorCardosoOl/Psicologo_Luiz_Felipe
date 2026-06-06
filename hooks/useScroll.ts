import { useState, useEffect, useRef, useCallback } from 'react';

export function useScroll() {
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  const handleScroll = useCallback(() => {
    if (typeof window === 'undefined') return;
    const currentScrollY = window.scrollY;

    if (currentScrollY < 500) {
      if (isVisible) setIsVisible(false);
    } else {
      if (currentScrollY > lastScrollY.current) {
        if (isVisible) setIsVisible(false);
      } else {
        if (!isVisible) setIsVisible(true);
      }
    }

    if (currentScrollY > 10 && !scrolled) {
      setScrolled(true);
    } else if (currentScrollY <= 10 && scrolled) {
      setScrolled(false);
    }

    lastScrollY.current = currentScrollY;
  }, [isVisible, scrolled]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { scrolled, isVisible };
}
