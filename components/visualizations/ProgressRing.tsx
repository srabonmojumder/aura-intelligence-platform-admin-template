'use client';

import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface ProgressRingProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'info' | 'healthy' | 'warning' | 'urgent' | 'critical';
  strokeWidth?: number;
  showValue?: boolean;
  showPercentage?: boolean;
  label?: string;
  animated?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { dimension: 80, fontSize: 'text-lg', labelSize: 'text-xs' },
  md: { dimension: 120, fontSize: 'text-2xl', labelSize: 'text-sm' },
  lg: { dimension: 160, fontSize: 'text-3xl', labelSize: 'text-base' },
  xl: { dimension: 200, fontSize: 'text-4xl', labelSize: 'text-lg' },
};

const colorMap = {
  info: {
    from: '#0ea5e9',
    to: '#0284c7',
    glow: 'rgba(14, 165, 233, 0.3)',
  },
  healthy: {
    from: '#22c55e',
    to: '#16a34a',
    glow: 'rgba(34, 197, 94, 0.3)',
  },
  warning: {
    from: '#eab308',
    to: '#ca8a04',
    glow: 'rgba(234, 179, 8, 0.3)',
  },
  urgent: {
    from: '#f97316',
    to: '#ea580c',
    glow: 'rgba(249, 115, 22, 0.3)',
  },
  critical: {
    from: '#ef4444',
    to: '#dc2626',
    glow: 'rgba(239, 68, 68, 0.3)',
  },
};

export function ProgressRing({
  value,
  max = 100,
  size = 'md',
  color = 'info',
  strokeWidth = 8,
  showValue = true,
  showPercentage = true,
  label,
  animated = true,
  className,
}: ProgressRingProps) {
  const { dimension, fontSize, labelSize } = sizeMap[size];
  const colors = colorMap[color];
  const percentage = Math.min((value / max) * 100, 100);

  const center = dimension / 2;
  const radius = (dimension - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const gradientId = `gradient-${color}-${Math.random().toString(36).substr(2, 9)}`;
  const glowId = `glow-${color}-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx('relative inline-flex flex-col items-center', className)}>
      <svg
        width={dimension}
        height={dimension}
        className="transform -rotate-90"
      >
        <defs>
          {/* Gradient definition */}
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.from} />
            <stop offset="100%" stopColor={colors.to} />
          </linearGradient>

          {/* Glow filter */}
          <filter id={glowId}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          stroke="rgba(0, 0, 0, 0.05)"
          fill="none"
        />

        {/* Progress circle */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={`url(#${gradientId})`}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={animated ? { strokeDashoffset: circumference } : { strokeDashoffset: offset }}
          animate={{ strokeDashoffset: offset }}
          transition={{
            duration: animated ? 1 : 0,
            ease: 'easeInOut',
            delay: animated ? 0.2 : 0,
          }}
          filter={`url(#${glowId})`}
          style={{
            filter: `drop-shadow(0 0 8px ${colors.glow})`,
          }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {showValue && (
          <div className={clsx('font-bold text-gray-900', fontSize)}>
            {Math.round(percentage)}
            {showPercentage && <span className="text-sm">%</span>}
          </div>
        )}
        {label && (
          <div className={clsx('text-gray-600 font-medium mt-1', labelSize)}>
            {label}
          </div>
        )}
      </div>
    </div>
  );
}
