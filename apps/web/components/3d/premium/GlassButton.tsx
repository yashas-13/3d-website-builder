"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface GlassButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'glass';
  className?: string;
  onClick?: () => void;
}

export function GlassButton({ children, href = '#', variant = 'primary', className = '', onClick }: GlassButtonProps) {
  const baseClass = `inline-flex items-center gap-2 rounded-pill px-6 py-3 font-heading text-sm group transition-all ${
    variant === 'primary'
      ? 'bg-accent text-black hover:bg-accent-dark'
      : 'bg-white/10 text-white border border-white/20 backdrop-blur-sm hover:bg-white/20'
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors">
        <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </>
  );

  if (onClick) {
    return (
      <motion.button
        className={baseClass}
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.button>
    );
  }

  return (
    <motion.a
      href={href}
      className={baseClass}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.a>
  );
}
