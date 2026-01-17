import { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'info' | 'healthy' | 'warning' | 'urgent' | 'critical' | 'secondary' | 'ghost' | 'white' | 'white-outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = 'info',
  size = 'md',
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg hover:scale-105';

  const variants = {
    primary: 'bg-gradient-to-r from-info-500 to-info-600 text-white hover:from-info-600 hover:to-info-700 focus:ring-4 focus:ring-info-200 shadow-info-500/30',
    success: 'bg-gradient-to-r from-healthy-500 to-healthy-600 text-white hover:from-healthy-600 hover:to-healthy-700 focus:ring-4 focus:ring-healthy-200 shadow-healthy-500/30',
    info: 'bg-gradient-to-r from-info-500 to-info-600 text-white hover:from-info-600 hover:to-info-700 focus:ring-4 focus:ring-info-200 shadow-info-500/30',
    healthy: 'bg-gradient-to-r from-healthy-500 to-healthy-600 text-white hover:from-healthy-600 hover:to-healthy-700 focus:ring-4 focus:ring-healthy-200 shadow-healthy-500/30',
    warning: 'bg-gradient-to-r from-warning-500 to-warning-600 text-white hover:from-warning-600 hover:to-warning-700 focus:ring-4 focus:ring-warning-200 shadow-warning-500/30',
    urgent: 'bg-gradient-to-r from-urgent-500 to-urgent-600 text-white hover:from-urgent-600 hover:to-urgent-700 focus:ring-4 focus:ring-urgent-200 shadow-urgent-500/30',
    critical: 'bg-gradient-to-r from-critical-500 to-critical-600 text-white hover:from-critical-600 hover:to-critical-700 focus:ring-4 focus:ring-critical-200 shadow-critical-500/30',
    secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 focus:ring-4 focus:ring-white/10',
    ghost: 'text-white hover:bg-white/10 focus:ring-4 focus:ring-white/5',
    white: 'bg-white text-gray-900 hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 shadow-lg',
    'white-outline': 'bg-transparent text-white border-2 border-white hover:bg-white/10 focus:ring-4 focus:ring-white/20',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm md:text-base',
    lg: 'px-6 py-3 text-base md:text-lg',
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
