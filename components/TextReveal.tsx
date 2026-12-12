"use client";

import React from 'react';
import { motion } from 'motion/react';
import { SPRING_TEXT_REVEAL } from '../src/utils/motionTokens';

interface TextRevealProps {
  children: string;
  className?: string;
  elementType?: React.ElementType;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const wordVariants = {
  hidden: {
    y: '110%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: SPRING_TEXT_REVEAL,
  },
};

const TextReveal: React.FC<TextRevealProps> = ({
  children,
  className = '',
  elementType: Component = 'div',
}) => {
  const textContent = Array.isArray(children)
    ? children.join('')
    : typeof children === 'string'
      ? children
      : String(children);
  const words = textContent.split(' ');

  return (
    <Component className={className}>
      <span className="sr-only">{textContent}</span>
      <motion.span
        aria-hidden="true"
        className="inline-block"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        {words.map((word, index) => (
          <span
            key={index}
            className="inline-block overflow-hidden align-top"
            style={{ paddingBottom: '0.18em', marginBottom: '-0.18em' }}
          >
            <motion.span
              variants={wordVariants}
              className="inline-block origin-bottom-left will-change-transform"
            >
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
};

export default TextReveal;
