import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MagneticProps {
    children: React.ReactElement; // Enforce single child
    strength?: number; // How strong the magnetic pull is (default: 0.5)
    active?: boolean;
}

const Magnetic: React.FC<MagneticProps> = ({ children, strength = 0.5, active = true }) => {
    const magneticRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion || !active || !magneticRef.current) return;

        const element = magneticRef.current;
        
        const xTo = gsap.quickTo(element, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
        const yTo = gsap.quickTo(element, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { height, width, left, top } = element.getBoundingClientRect();
            
            // Calculate center of element
            const centerX = left + width / 2;
            const centerY = top + height / 2;
            
            // Calculate distance from mouse to center
            const x = clientX - centerX;
            const y = clientY - centerY;

            // Apply movement based on strength
            xTo(x * strength);
            yTo(y * strength);
        };

        const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [active, strength]);

    // Clone child to attach ref without adding extra DOM node if possible, 
    // but a wrapper div is safer for the event listeners.
    // If we want to avoid wrapper, we need to cloneElement, but that's risky with custom components.
    // Let's use a wrapper div that doesn't affect layout much (inline-block).
    return (
        <div ref={magneticRef} style={{ display: 'inline-block', flexShrink: 0 }}>
            {children}
        </div>
    );
};

export default Magnetic;
