import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, fullWidth = false, className, ...props }, ref) => {
    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full')}>
        {label && (
          <label htmlFor={props.id} className="text-sm font-medium text-gray-700">
            {label}
            {props.required && <span className="text-critical-600 ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'px-4 py-2.5 border-2 rounded-xl text-sm transition-all duration-300 shadow-sm',
            'focus:outline-none focus:ring-2 focus:ring-info-400 focus:border-info-500',
            'disabled:bg-gray-100 disabled:cursor-not-allowed',
            error
              ? 'border-critical-300 focus:ring-critical-400 focus:border-critical-500'
              : 'border-info-200 hover:border-info-300',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-critical-600 font-medium">{error}</p>}
        {helperText && !error && <p className="text-xs text-info-600">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

interface TextareaProps extends InputHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  rows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, fullWidth = false, rows = 4, className, ...props }, ref) => {
    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full')}>
        {label && (
          <label htmlFor={props.id} className="text-sm font-medium text-gray-700">
            {label}
            {props.required && <span className="text-critical-600 ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          rows={rows}
          className={cn(
            'px-4 py-2.5 border-2 rounded-xl text-sm transition-all duration-300 resize-vertical shadow-sm',
            'focus:outline-none focus:ring-2 focus:ring-info-400 focus:border-info-500',
            'disabled:bg-gray-100 disabled:cursor-not-allowed',
            error
              ? 'border-critical-300 focus:ring-critical-400 focus:border-critical-500'
              : 'border-info-200 hover:border-info-300',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-critical-600 font-medium">{error}</p>}
        {helperText && !error && <p className="text-xs text-info-600">{helperText}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

interface SelectProps extends InputHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helperText, fullWidth = false, options, className, ...props }, ref) => {
    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full')}>
        {label && (
          <label htmlFor={props.id} className="text-sm font-medium text-gray-700">
            {label}
            {props.required && <span className="text-critical-600 ml-1">*</span>}
          </label>
        )}
        <select
          ref={ref}
          className={cn(
            'px-4 py-2.5 border-2 rounded-xl text-sm transition-all duration-300 shadow-sm',
            'focus:outline-none focus:ring-2 focus:ring-info-400 focus:border-info-500',
            'disabled:bg-gray-100 disabled:cursor-not-allowed',
            error
              ? 'border-critical-300 focus:ring-critical-400 focus:border-critical-500'
              : 'border-info-200 hover:border-info-300',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-critical-600 font-medium">{error}</p>}
        {helperText && !error && <p className="text-xs text-info-600">{helperText}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
