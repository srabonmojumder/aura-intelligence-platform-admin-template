'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';

interface StatCardModernProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  color?: 'info' | 'healthy' | 'warning' | 'urgent' | 'critical';
}

const colorStyles = {
  info: {
    gradient: 'from-info-500 to-info-600',
    bg: 'bg-info-50',
    text: 'text-info-700',
    ring: 'ring-info-500/20',
  },
  healthy: {
    gradient: 'from-healthy-500 to-healthy-600',
    bg: 'bg-healthy-50',
    text: 'text-healthy-700',
    ring: 'ring-healthy-500/20',
  },
  warning: {
    gradient: 'from-warning-500 to-warning-600',
    bg: 'bg-warning-50',
    text: 'text-warning-700',
    ring: 'ring-warning-500/20',
  },
  urgent: {
    gradient: 'from-urgent-500 to-urgent-600',
    bg: 'bg-urgent-50',
    text: 'text-urgent-700',
    ring: 'ring-urgent-500/20',
  },
  critical: {
    gradient: 'from-critical-500 to-critical-600',
    bg: 'bg-critical-50',
    text: 'text-critical-700',
    ring: 'ring-critical-500/20',
  },
};

export function StatCardModern({
  label,
  value,
  icon,
  trend,
  subtitle,
  color = 'info',
}: StatCardModernProps) {
  const styles = colorStyles[color];

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-50/50 pointer-events-none" />

      <div className="relative p-6">
        {/* Icon */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={clsx(
              'p-3 rounded-xl bg-gradient-to-br shadow-lg',
              styles.gradient
            )}
          >
            <div className="text-white">{icon}</div>
          </div>
          {trend && (
            <div
              className={clsx(
                'flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold',
                trend.isPositive
                  ? 'bg-healthy-100 text-healthy-700'
                  : 'bg-critical-100 text-critical-700'
              )}
            >
              {trend.isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {Math.abs(trend.value)}%
            </div>
          )}
        </div>

        {/* Value */}
        <div className="mb-2">
          <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
          <div className="text-sm font-medium text-gray-600">{label}</div>
        </div>

        {/* Subtitle */}
        {subtitle && <div className="text-xs text-gray-500 mt-2">{subtitle}</div>}
      </div>
    </motion.div>
  );
}
