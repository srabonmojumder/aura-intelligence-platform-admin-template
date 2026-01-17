'use client';

import { ReactNode, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { clsx } from 'clsx';
import { useMediaQuery, BREAKPOINTS } from '@/lib/hooks/useMediaQuery';

interface CollapsiblePanelProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  defaultOpenMobile?: boolean;
  defaultOpenDesktop?: boolean;
  criticalSection?: boolean;
  priority?: 'high' | 'medium' | 'low';
  badge?: ReactNode;
  icon?: ReactNode;
  headerAction?: ReactNode;
  variant?: 'default' | 'glass' | 'gradient';
  className?: string;
}

export function CollapsiblePanel({
  title,
  subtitle,
  children,
  defaultOpen,
  defaultOpenMobile,
  defaultOpenDesktop,
  criticalSection = false,
  priority = 'medium',
  badge,
  icon,
  headerAction,
  variant = 'glass',
  className,
}: CollapsiblePanelProps) {
  const isMobile = useMediaQuery(BREAKPOINTS.mobile);

  // Determine initial open state based on device and props
  const getInitialOpenState = () => {
    // Critical sections are always open
    if (criticalSection) return true;

    // Use device-specific defaults if provided
    if (isMobile && defaultOpenMobile !== undefined) return defaultOpenMobile;
    if (!isMobile && defaultOpenDesktop !== undefined) return defaultOpenDesktop;

    // Fall back to general defaultOpen
    if (defaultOpen !== undefined) return defaultOpen;

    // Final fallback: open on desktop, collapsed on mobile for non-critical
    return !isMobile;
  };

  const [isOpen, setIsOpen] = useState(getInitialOpenState());

  // Update open state when device type changes
  useEffect(() => {
    if (criticalSection) {
      setIsOpen(true);
      return;
    }

    if (isMobile && defaultOpenMobile !== undefined) {
      setIsOpen(defaultOpenMobile);
    } else if (!isMobile && defaultOpenDesktop !== undefined) {
      setIsOpen(defaultOpenDesktop);
    }
  }, [isMobile, defaultOpenMobile, defaultOpenDesktop, criticalSection]);

  const variantStyles = {
    default: 'bg-white border border-gray-200',
    glass: 'glass-surface backdrop-blur-xl border-glass-border shadow-glass-lg',
    gradient: 'bg-gradient-to-br from-white/90 to-gray-50/90 backdrop-blur-md border border-white/30 shadow-glass',
  };

  // Priority indicator for critical sections
  const priorityColors = {
    high: 'from-critical-500 to-critical-600',
    medium: 'from-info-500 to-info-600',
    low: 'from-gray-500 to-gray-600',
  };

  return (
    <div
      className={clsx(
        'rounded-xl overflow-hidden transition-all duration-300',
        variantStyles[variant],
        isOpen ? 'shadow-lg' : 'shadow-md hover:shadow-lg',
        className
      )}
    >
      {/* Header */}
      <button
        onClick={() => !criticalSection && setIsOpen(!isOpen)}
        disabled={criticalSection}
        className={clsx(
          'w-full px-6 py-4 flex items-center justify-between hover:bg-white/30 transition-all duration-200 group touch-target',
          criticalSection && 'cursor-default'
        )}
      >
        <div className="flex items-center gap-4 flex-1">
          {icon && (
            <div
              className={clsx(
                'flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-lg ring-2 ring-white/30',
                priorityColors[priority]
              )}
            >
              {icon}
            </div>
          )}
          <div className="text-left">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              {criticalSection && (
                <span className="px-2 py-0.5 text-xs font-semibold bg-critical-100 text-critical-700 rounded-full">
                  CRITICAL
                </span>
              )}
              {badge}
            </div>
            {subtitle && <p className="text-sm text-gray-600 mt-1 font-medium">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {headerAction && <div onClick={(e) => e.stopPropagation()}>{headerAction}</div>}
          {!criticalSection && (
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-gray-400 group-hover:text-gray-700"
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          )}
        </div>
      </button>

      {/* Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6 pt-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
