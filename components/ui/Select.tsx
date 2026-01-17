'use client';

import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  className?: string;
}

export function Select({ options, className, ...props }: SelectProps) {
  return (
    <div className="relative">
      <select
        {...props}
        className={cn(
          'w-full px-4 py-2.5 pr-10',
          'bg-white border-2 border-gray-200',
          'rounded-xl shadow-sm',
          'text-sm font-medium text-gray-900',
          'appearance-none cursor-pointer',
          'transition-all duration-200',
          'hover:border-info-300 hover:shadow-md',
          'focus:outline-none focus:ring-2 focus:ring-info-500 focus:border-info-500',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          className
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </div>
    </div>
  );
}
