"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ArchiveLineProps {
  index: string;
  label: string;
  className?: string;
}

export const ArchiveLine: React.FC<ArchiveLineProps> = ({ index, label, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'start 0.6'],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`container-custom py-4 sm:py-6 2xl:py-8 3xl:py-10 flex items-center gap-4 sm:gap-6 select-none ${className}`}
    >
      <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-stone-500 tabular-nums shrink-0">
        {index}
      </span>
      <div className="relative flex-1 h-px bg-stone-200/70 overflow-hidden">
        <motion.div
          style={{ scaleX, opacity }}
          className="absolute inset-0 bg-stone-900 origin-left"
        />
      </div>
      <span className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-stone-500 shrink-0">
        {label}
      </span>
    </div>
  );
};

export default ArchiveLine;
