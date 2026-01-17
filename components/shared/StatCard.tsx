'use client';

import { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/lib/contexts/SidebarContext';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function StatCard({ label, value, icon, trend, className }: StatCardProps) {
  const { theme } = useSidebar();
  const isDark = theme === 'dark';

  return (
    <Card className={cn('relative overflow-hidden', className)} hover>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className={cn(
            'text-sm font-bold mb-2 uppercase tracking-wide',
            isDark ? 'text-slate-400' : 'text-slate-600'
          )}>
            {label}
          </p>
          <p className={cn(
            'text-2xl md:text-3xl font-bold',
            isDark ? 'text-slate-50' : 'text-slate-900'
          )}>
            {value}
          </p>
          {trend && (
            <div className="flex items-center mt-3">
              <span
                className={cn(
                  'text-sm font-bold px-2.5 py-1 rounded-lg border',
                  trend.isPositive
                    ? isDark
                      ? 'text-emerald-300 bg-emerald-500/20 border-emerald-500/40'
                      : 'text-emerald-700 bg-emerald-100 border-emerald-300'
                    : isDark
                      ? 'text-rose-300 bg-rose-500/20 border-rose-500/40'
                      : 'text-rose-700 bg-rose-100 border-rose-300'
                )}
              >
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
              <span className={cn(
                'text-xs ml-2',
                isDark ? 'text-slate-500' : 'text-slate-600'
              )}>
                vs last period
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className={cn(
            'flex-shrink-0 ml-4 p-3 rounded-xl shadow-sm border',
            isDark
              ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
              : 'bg-indigo-100 text-indigo-700 border-indigo-300'
          )}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
