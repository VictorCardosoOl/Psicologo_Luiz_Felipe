"use client";

import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { SPRING_SCROLL_PROGRESS } from '../src/utils/motionTokens';

const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRING_SCROLL_PROGRESS);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[9990] pointer-events-none mix-blend-difference"
    >
      <motion.div
        className="h-full w-full bg-white origin-left"
        style={{ scaleX }}
      />
    </div>
  );
};

export default ScrollProgress;
