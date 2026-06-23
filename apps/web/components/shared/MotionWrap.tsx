'use client';

import React, { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion';

export type AnimationVariant =
  | 'fadeInUp'
  | 'fadeInDown'
  | 'fadeInScale'
  | 'slideInLeft'
  | 'slideInRight'
  | 'staggerChildren'
  | 'scaleIn'
  | 'rotateIn'
  | 'none';

interface MotionWrapProps {
  children: ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  stagger?: number;
  className?: string;
  once?: boolean;
}

const variants: Record<AnimationVariant, Variants> = {
  fadeInUp: {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
  },
  fadeInDown: {
    hidden: { opacity: 0, y: -40, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
  },
  fadeInScale: {
    hidden: { opacity: 0, scale: 0.8, filter: 'blur(8px)' },
    visible: { opacity: 1, scale: 1, filter: 'blur(0px)' },
  },
  slideInLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  slideInRight: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  staggerChildren: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.5 },
    visible: { opacity: 1, scale: 1 },
  },
  rotateIn: {
    hidden: { opacity: 0, rotate: -10, scale: 0.9 },
    visible: { opacity: 1, rotate: 0, scale: 1 },
  },
  none: {
    hidden: {},
    visible: {},
  },
};

export function MotionWrap({
  children,
  variant = 'fadeInUp',
  delay = 0,
  duration = 0.9,
  stagger = 0.1,
  className = '',
  once = true,
}: MotionWrapProps) {
  const v = variants[variant];

  if (variant === 'staggerChildren') {
    return (
      <motion.div
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: '-50px' }}
        variants={v}
        transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
      >
        {React.Children.map(children, (child, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, delay: i * stagger }}
          >
            {child}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-50px' }}
      variants={v}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Per-word text reveal component
interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function TextReveal({ text, className = '', delay = 0, stagger = 0.03 }: TextRevealProps) {
  const words = text.split(' ');

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block' }}
          variants={{
            hidden: { opacity: 0, y: 20, filter: 'blur(14px)' },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.9, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        >
          {word + ' '}
        </motion.span>
      ))}
    </motion.span>
  );
}

// Scroll-linked animation wrapper
interface ScrollAnimationProps {
  children: ReactNode;
  className?: string;
}

export function ScrollAnimation({ children, className = '' }: ScrollAnimationProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
