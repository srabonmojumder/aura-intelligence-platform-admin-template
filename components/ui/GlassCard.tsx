'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className,
  hover = true,
  gradient = false,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.02 } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={clsx(
        'rounded-2xl p-6',
        gradient
          ? 'bg-gradient-to-br from-white/90 to-gray-50/90'
          : 'bg-white/80',
        'backdrop-blur-lg border border-white/20',
        'shadow-xl hover:shadow-2xl transition-shadow duration-300',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
