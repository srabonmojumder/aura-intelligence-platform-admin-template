import { ReactNode } from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AlertProps {
  variant?: 'info' | 'healthy' | 'warning' | 'urgent' | 'critical';
  title?: string;
  children: ReactNode;
  onClose?: () => void;
  className?: string;
}

export function Alert({ variant = 'info', title, children, onClose, className }: AlertProps) {
  const variants = {
    info: {
      container: 'bg-gradient-to-r from-info-50 to-info-100 border-info-300 text-info-900',
      icon: <Info className="w-5 h-5 text-info-600" />,
      title: 'text-info-800',
    },
    healthy: {
      container: 'bg-gradient-to-r from-healthy-50 to-healthy-100 border-healthy-300 text-healthy-900',
      icon: <CheckCircle className="w-5 h-5 text-healthy-600" />,
      title: 'text-healthy-800',
    },
    warning: {
      container: 'bg-gradient-to-r from-warning-50 to-warning-100 border-warning-300 text-warning-900',
      icon: <AlertTriangle className="w-5 h-5 text-warning-600" />,
      title: 'text-warning-800',
    },
    urgent: {
      container: 'bg-gradient-to-r from-urgent-50 to-urgent-100 border-urgent-300 text-urgent-900',
      icon: <AlertTriangle className="w-5 h-5 text-urgent-600" />,
      title: 'text-urgent-800',
    },
    critical: {
      container: 'bg-gradient-to-r from-critical-50 to-critical-100 border-critical-300 text-critical-900',
      icon: <AlertCircle className="w-5 h-5 text-critical-600" />,
      title: 'text-critical-800',
    },
  };

  const config = variants[variant];

  return (
    <div
      className={cn(
        'flex gap-3 p-4 border-2 rounded-xl shadow-md',
        config.container,
        className
      )}
      role="alert"
    >
      <div className="flex-shrink-0">{config.icon}</div>
      <div className="flex-1">
        {title && (
          <h4 className={cn('text-sm font-medium mb-1', config.title)}>{title}</h4>
        )}
        <div className="text-sm">{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 touch-target"
          aria-label="Close alert"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
