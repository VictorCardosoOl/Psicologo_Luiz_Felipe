import React, { useEffect, useRef, useLayoutEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollLayoutProps {
    children: React.ReactNode;
}

const SmoothScrollLayout: React.FC<SmoothScrollLayoutProps> = ({ children }) => {
    const lenisRef = useRef<Lenis | null>(null);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            // Desabilita animações globais do GSAP para acessibilidade
            gsap.ticker.lagSmoothing(0);
            return;
        }

        // 1. Initialize Lenis with "Heavy" Physics settings
        const lenis = new Lenis({
            duration: 1.5, // Increased duration for more "weight"
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        } as any);

        lenisRef.current = lenis;

        // 2. Sync GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);

        // 3. RAF Loop - Critical for sync
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        // 4. Disable lag smoothing to prevent jumpiness on heavy load
        gsap.ticker.lagSmoothing(0);
        gsap.ticker.fps(120);

        return () => {
            // Cleanup
            gsap.ticker.remove(lenis.raf);
            lenis.destroy();
        };
    }, []);

    return (
        <div id="smooth-wrapper" className="w-full overflow-hidden">
            <div id="smooth-content">
                {children}
            </div>
        </div>
    );
};

export default SmoothScrollLayout;
