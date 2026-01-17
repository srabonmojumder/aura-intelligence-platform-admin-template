'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/lib/contexts/SidebarContext';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: boolean;
  hover?: boolean;
}

export function Card({ children, className, padding = true, hover = false }: CardProps) {
  const { theme } = useSidebar();
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'rounded-2xl border shadow-lg backdrop-blur-xl transition-all duration-300',
        isDark
          ? 'bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 border-slate-700/60 shadow-black/50'
          : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/20 border-slate-200 shadow-slate-200/50',
        padding && 'p-4 md:p-6',
        hover && (isDark
          ? 'hover:shadow-2xl hover:shadow-indigo-900/30 hover:border-indigo-600/60 hover:scale-[1.02]'
          : 'hover:shadow-2xl hover:shadow-blue-200/50 hover:border-blue-400 hover:scale-[1.02]'
        ),
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function CardHeader({ title, subtitle, action, className }: CardHeaderProps) {
  const { theme } = useSidebar();
  const isDark = theme === 'dark';

  return (
    <div className={cn('flex items-start justify-between mb-4', className)}>
      <div>
        <h3 className={cn(
          'text-lg md:text-xl font-bold',
          isDark ? 'text-slate-100' : 'text-slate-900'
        )}>
          {title}
        </h3>
        {subtitle && (
          <p className={cn(
            'text-sm mt-1',
            isDark ? 'text-slate-400' : 'text-slate-600'
          )}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="flex-shrink-0 ml-4">{action}</div>}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={cn('space-y-4', className)}>{children}</div>;
}
