"use client";

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface FlipLinkProps {
  href: string;
  children: string;
  className?: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const FlipLink: React.FC<FlipLinkProps> = ({
  href,
  children,
  className = '',
  ariaLabel,
  target,
  rel,
  onClick,
}) => {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const chars = Array.from(children);

  return (
    <a
      href={href}
      aria-label={ariaLabel || children}
      target={target}
      rel={rel}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`group relative inline-flex items-center min-h-[44px] py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded ${className}`}
    >
      {prefersReducedMotion ? (
        <span>{children}</span>
      ) : (
        <>
          <span className="sr-only">{children}</span>
          <span aria-hidden="true" className="inline-flex items-center">
            {chars.map((char, index) => {
              const displayChar = char === ' ' ? '\u00A0' : char;
              return (
                <span
                  key={index}
                  className="relative inline-block overflow-hidden leading-[1.2]"
                >
                  <motion.span
                    animate={{ y: hovered ? '-100%' : '0%' }}
                    transition={{
                      duration: 0.25,
                      ease: 'easeInOut',
                      delay: 0.025 * index,
                    }}
                    className="inline-block"
                  >
                    {displayChar}
                  </motion.span>
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: hovered ? '0%' : '100%' }}
                    transition={{
                      duration: 0.25,
                      ease: 'easeInOut',
                      delay: 0.025 * index,
                    }}
                    className="absolute inset-0 inline-block font-semibold text-stone-950"
                  >
                    {displayChar}
                  </motion.span>
                </span>
              );
            })}
          </span>
        </>
      )}
    </a>
  );
};

export default FlipLink;
