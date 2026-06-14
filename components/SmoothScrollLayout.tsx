"use client";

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

        // 1. Initialize Lenis with Premium Lerp Physics (Venetian Spa feel)
        const lenis = new Lenis({
            lerp: 0.05, // Suavidade extrema e amanteigada
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        });

        lenisRef.current = lenis;

        // 2. Sync GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);

        // 3. GSAP Ticker Loop (Prioridade máxima)
        const update = (time: number) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(update);
        
        // 4. Force high performance update without locking framerate
        gsap.ticker.lagSmoothing(0);

        return () => {
            // Cleanup
            lenis.off('scroll', ScrollTrigger.update);
            gsap.ticker.remove(update);
            lenis.destroy();
        };
    }, []);

    // RETORNO DIRETO: A remoção da div "overflow-hidden" previne as quedas de frame e engasgos.
    return <>{children}</>;
};

export default SmoothScrollLayout;
