'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [open, onOpenChange]);

  if (typeof window === 'undefined') return null;

  return createPortal(
    open && (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => onOpenChange(false)}
        />
        <div className="relative z-10 animate-scale-in">
          {children}
        </div>
      </div>
    ),
    document.body
  );
}

interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  onClose?: () => void;
}

const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, title, description, onClose, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'w-full max-w-md rounded-md border border-surface-200 bg-white p-6 shadow-xl dark:border-dark-border dark:bg-dark-surface',
          className
        )}
        {...props}
      >
        {onClose && (
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded p-1 text-surface-400 hover:text-ink-500 hover:bg-surface-100 dark:hover:bg-dark-muted"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {title && (
          <h2 className="text-lg font-semibold text-ink-900 dark:text-ink-50">
            {title}
          </h2>
        )}
        {description && (
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
            {description}
          </p>
        )}
        <div className="mt-4">{children}</div>
      </div>
    );
  }
);
DialogContent.displayName = 'DialogContent';

interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'mt-4 flex justify-end gap-2',
          className
        )}
        {...props}
      />
    );
  }
);
DialogFooter.displayName = 'DialogFooter';

export { Dialog, DialogContent, DialogFooter };