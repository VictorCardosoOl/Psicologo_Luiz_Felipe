"use client";

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type RevealVariant = 'translate' | 'clip' | 'blur' | 'chars';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number; // in ms or seconds (if > 10 treated as ms)
  className?: string;
  as?: React.ElementType;
  text?: string; // optional explicit text for 'chars' variant
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'translate',
  delay = 0,
  className = '',
  as: Component = 'div',
  text,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  const delaySeconds = delay > 10 ? delay / 1000 : delay;
  const rawText = text ?? (typeof children === 'string' ? children : '');

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 768;
    const translateDistance = isCompactViewport ? 28 : 50;

    const ctx = gsap.context(() => {
      if (variant === 'translate') {
        gsap.fromTo(
          el,
          { opacity: 0, y: translateDistance },
          {
            opacity: 1,
            y: 0,
            duration: isCompactViewport ? 0.7 : 0.9,
            delay: delaySeconds,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      } else if (variant === 'clip') {
        const target = innerRef.current || el;
        gsap.fromTo(
          target,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: isCompactViewport ? 0.8 : 1.0,
            delay: delaySeconds,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      } else if (variant === 'blur') {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 1.06, filter: 'blur(10px)' },
          {
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: isCompactViewport ? 0.8 : 1.0,
            delay: delaySeconds,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      } else if (variant === 'chars') {
        const charEls = el.querySelectorAll('.reveal-char');
        if (charEls.length > 0) {
          gsap.fromTo(
            charEls,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.7,
              delay: delaySeconds,
              stagger: 0.025,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }
      }
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [variant, delaySeconds, rawText]);

  if (variant === 'clip') {
    return (
      <Component ref={rootRef} className={`overflow-hidden ${className}`}>
        <div ref={innerRef} className="will-change-transform pb-1">
          {children}
        </div>
      </Component>
    );
  }

  if (variant === 'chars' && rawText) {
    const words = rawText.split(' ');
    return (
      <Component ref={rootRef} className={className} aria-label={rawText}>
        <span aria-hidden="true" className="inline">
          {words.map((word, wIdx) => (
            <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
              {Array.from(word).map((ch, cIdx) => (
                <span
                  key={cIdx}
                  className="inline-block overflow-hidden align-bottom pb-[0.15em] -mb-[0.15em]"
                >
                  <span className="reveal-char inline-block will-change-transform">{ch}</span>
                </span>
              ))}
            </span>
          ))}
        </span>
      </Component>
    );
  }

  return (
    <Component ref={rootRef} className={className}>
      {children}
    </Component>
  );
};

export default Reveal;
