"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
    children: string; // Restringindo para string para facilitar o split
    className?: string;
    elementType?: React.ElementType;
}

const TextReveal: React.FC<TextRevealProps> = ({ children, className = "", elementType: Component = "div" }) => {
    const textRef = useRef<HTMLElement>(null);

    // Fazemos o split de forma nativa e rápida no React
    // Prevenindo erro letal caso children venha como array pelo compilador React
    const textContent = Array.isArray(children) ? children.join('') : typeof children === 'string' ? children : String(children);
    const words = textContent.split(" ");

    useGSAP(() => {
        if (!textRef.current) return;

        gsap.fromTo(
            ".word-inner",
            { yPercent: 120, rotateZ: 2, opacity: 0 },
            {
                yPercent: 0,
                opacity: 1,
                rotateZ: 0,
                duration: 1.4,
                stagger: 0.03,
                ease: "expo.out",
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 85%",
                }
            }
        );
    }, { scope: textRef });

    return (
        <Component className={className} ref={textRef}>
            <span className="sr-only">{children}</span>
            <span aria-hidden="true" className="inline-block">
                {words.map((word, index) => (
                    <span 
                        key={index} 
                        className="inline-block overflow-hidden align-top"
                        style={{ paddingBottom: '0.2em', marginBottom: '-0.2em' }}
                    >
                        <span className="word-inner inline-block origin-bottom-left">
                            {word}&nbsp;
                        </span>
                    </span>
                ))}
            </span>
        </Component>
    );
};

export default TextReveal;
