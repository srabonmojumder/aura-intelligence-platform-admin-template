import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  variant?: 'info' | 'healthy' | 'warning' | 'urgent' | 'critical' | 'gray' | 'outline' | 'primary' | 'success' | 'destructive' | 'danger';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ children, variant = 'gray', size = 'md', className }: BadgeProps) {
  const variants: Record<string, string> = {
    info: 'bg-info-100 text-info-700 border-info-300',
    healthy: 'bg-healthy-100 text-healthy-700 border-healthy-300',
    success: 'bg-healthy-100 text-healthy-700 border-healthy-300',
    warning: 'bg-warning-100 text-warning-700 border-warning-300',
    urgent: 'bg-urgent-100 text-urgent-700 border-urgent-300',
    critical: 'bg-critical-100 text-critical-700 border-critical-300',
    destructive: 'bg-critical-100 text-critical-700 border-critical-300',
    danger: 'bg-critical-100 text-critical-700 border-critical-300',
    gray: 'bg-gray-100 text-gray-700 border-gray-200',
    outline: 'bg-transparent text-gray-700 border-gray-300',
    primary: 'bg-blue-600 text-white border-blue-700',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-bold tracking-tight rounded-lg border shadow-sm transition-all',
        variants[variant] || variants.gray,
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}
