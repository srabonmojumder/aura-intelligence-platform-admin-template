import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'info' | 'healthy' | 'warning' | 'urgent' | 'critical';
  showLabel?: boolean;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  size = 'md',
  variant = 'info',
  showLabel = false,
  className,
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const sizes = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };

  const variants = {
    info: 'bg-gradient-to-r from-info-500 to-info-600',
    healthy: 'bg-gradient-to-r from-healthy-500 to-healthy-600',
    warning: 'bg-gradient-to-r from-warning-500 to-warning-600',
    urgent: 'bg-gradient-to-r from-urgent-500 to-urgent-600',
    critical: 'bg-gradient-to-r from-critical-500 to-critical-600',
  };

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">
            {percentage.toFixed(0)}%
          </span>
        </div>
      )}
      <div className={cn('w-full bg-gray-200 rounded-full overflow-hidden shadow-inner border border-gray-300', sizes[size])}>
        <div
          className={cn('h-full transition-all duration-500 ease-out rounded-full', variants[variant])}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
    </div>
  );
}

interface ProgressStepsProps {
  steps: {
    id: string;
    name: string;
    status: 'pending' | 'in_progress' | 'completed' | 'failed';
  }[];
  className?: string;
}

export function ProgressSteps({ steps, className }: ProgressStepsProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;

        return (
          <div key={step.id} className="relative">
            <div className="flex items-start gap-3">
              {/* Step indicator */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 border-2 shadow-md',
                    step.status === 'completed' && 'bg-gradient-to-br from-healthy-500 to-healthy-600 text-white border-healthy-400',
                    step.status === 'in_progress' && 'bg-gradient-to-br from-info-500 to-info-600 text-white border-info-400',
                    step.status === 'failed' && 'bg-gradient-to-br from-critical-500 to-critical-600 text-white border-critical-400',
                    step.status === 'pending' && 'bg-gray-200 text-gray-500 border-gray-300'
                  )}
                >
                  {step.status === 'completed' ? '✓' : index + 1}
                </div>
                {!isLast && (
                  <div
                    className={cn(
                      'w-1 h-12 mt-1 rounded-full',
                      step.status === 'completed' ? 'bg-gradient-to-b from-healthy-500 to-healthy-600' : 'bg-gray-200'
                    )}
                  />
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 pt-1">
                <p
                  className={cn(
                    'text-sm font-semibold',
                    step.status === 'completed' && 'text-healthy-700',
                    step.status === 'in_progress' && 'text-info-700',
                    step.status === 'failed' && 'text-critical-700',
                    step.status === 'pending' && 'text-gray-500'
                  )}
                >
                  {step.name}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
