"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'splitting/dist/splitting.css';
import 'splitting/dist/splitting-cells.css';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
    children: React.ReactNode;
    className?: string;
    elementType?: React.ElementType;
}

const TextReveal: React.FC<TextRevealProps> = ({ children, className = "", elementType: Component = "div" }) => {
    const textRef = useRef<HTMLElement>(null);

    useGSAP(async () => {
        if (!textRef.current) return;

        // Dynamic import to avoid "document is not defined" in SSR
        // @ts-ignore
        const Splitting = (await import('splitting')).default;

        // Limpa possíveis renderizações anteriores para React Strict Mode
        const el = textRef.current;

        // 1. Splitting.js - Quebra o texto em palavras
        const splitResult = Splitting({ target: el, by: 'words' });
        
        if (!splitResult || splitResult.length === 0) return;
        const words = splitResult[0].words;

        if (!words) return;

        // 2. Cria as "Máscaras" (Overflow Hidden Wrappers) para cada palavra
        words.forEach((word: HTMLElement) => {
             if (word.parentElement?.classList.contains('word-mask-wrapper')) return;

             const wrapper = document.createElement('span');
             wrapper.style.display = 'inline-block';
             wrapper.style.overflow = 'hidden';
             wrapper.style.verticalAlign = 'top';
             wrapper.style.paddingTop = '0.2em';
             wrapper.style.marginTop = '-0.2em';
             wrapper.style.paddingBottom = '0.2em';
             wrapper.style.marginBottom = '-0.2em';
             wrapper.className = 'word-mask-wrapper';
             
             word.parentNode?.insertBefore(wrapper, word);
             wrapper.appendChild(word);
        });

        // 3. Estado Inicial do GSAP
        gsap.set(words, {
            yPercent: 120, 
            rotateZ: 2,
            opacity: 0,
            transformOrigin: "left top"
        });

        // 4. Animação ScrollTrigger
        gsap.to(words, {
            yPercent: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 1.4,
            stagger: 0.03,
            ease: "expo.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            }
        });

    }, { dependencies: [children], scope: textRef });

    return (
        <Component className={className}>
            {/* Texto original para Screen Readers */}
            <span className="sr-only">{children}</span>
            {/* Texto animado oculto para Screen Readers */}
            <span ref={textRef} aria-hidden="true" className="inline-block">
                {children}
            </span>
        </Component>
    );
};

export default TextReveal;
