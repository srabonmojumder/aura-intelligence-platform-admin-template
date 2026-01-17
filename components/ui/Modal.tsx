'use client';

import { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';
import { useSidebar } from '@/lib/contexts/SidebarContext';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
  footer?: ReactNode;
  className?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  footer,
  className,
}: ModalProps) {
  const { setIsModalOpen } = useSidebar();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsModalOpen(true);
    } else {
      document.body.style.overflow = 'unset';
      setIsModalOpen(false);
    }
    return () => {
      document.body.style.overflow = 'unset';
      setIsModalOpen(false);
    };
  }, [isOpen, setIsModalOpen]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-7xl',
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-gray-900 bg-opacity-60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className={cn(
            'relative w-full bg-white rounded-2xl shadow-2xl transform transition-all border-2',
            'bg-gradient-to-br from-white via-info-50/30 to-healthy-50/30',
            'border-info-300',
            sizes[size],
            className
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 md:p-6 border-b-2 border-info-200 bg-gradient-to-r from-info-50 to-healthy-50">
            <h3 id="modal-title" className="text-lg md:text-xl font-semibold text-gray-900">
              {title}
            </h3>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-critical-600 hover:bg-critical-50 rounded-lg p-1 transition-all duration-300 touch-target"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Body */}
          <div className="p-4 md:p-6 max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="flex items-center justify-end gap-3 p-4 md:p-6 border-t-2 border-info-200 bg-gradient-to-r from-info-50/50 to-healthy-50/50">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
