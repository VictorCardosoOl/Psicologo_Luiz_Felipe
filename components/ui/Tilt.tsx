"use client";

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { computeTiltAngles, SPRING_TILT } from '../../src/utils/motionTokens';

interface TiltProps {
  children: React.ReactNode;
  maxDegrees?: number;
  className?: string;
}

export const Tilt: React.FC<TiltProps> = ({
  children,
  maxDegrees = 9,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawShineX = useMotionValue(50);
  const rawShineOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, SPRING_TILT);
  const rotateY = useSpring(rawRotateY, SPRING_TILT);
  const shineX = useSpring(rawShineX, SPRING_TILT);
  const shineOpacity = useSpring(rawShineOpacity, SPRING_TILT);

  const shineTranslate = useTransform(shineX, [0, 100], ['-35%', '35%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const { rotateX: rx, rotateY: ry, normalizedX } = computeTiltAngles(
      e.clientX,
      e.clientY,
      rect,
      maxDegrees
    );
    rawRotateX.set(rx);
    rawRotateY.set(ry);
    rawShineX.set((normalizedX + 0.5) * 100);
    rawShineOpacity.set(0.85);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawShineX.set(50);
    rawShineOpacity.set(0);
  };

  return (
    <div className="perspective w-full h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`group relative transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] ${className}`}
      >
        {/* Diagonal Specular Reflection */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: shineOpacity,
            x: shineTranslate,
            mixBlendMode: 'soft-light',
          }}
          className="pointer-events-none absolute -inset-10 z-20 bg-gradient-to-tr from-white/0 via-white/60 to-white/0 transition-opacity duration-700 rounded-[inherit]"
        />
        {children}
      </motion.div>
    </div>
  );
};

export default Tilt;
