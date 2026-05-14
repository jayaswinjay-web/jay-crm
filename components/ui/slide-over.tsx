'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

interface SlideOverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export function SlideOver({
  open,
  onOpenChange,
  children,
  title,
  description,
}: SlideOverProps) {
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
      <div className="fixed inset-0 z-50 flex justify-end">
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => onOpenChange(false)}
        />
        <div className="relative z-10 w-full max-w-lg h-full animate-slide-in-right border-l border-surface-200 bg-white shadow-xl dark:border-dark-border dark:bg-dark-surface dark:text-ink-50">
          <div className="flex h-14 items-center justify-between border-b border-surface-200 px-6 dark:border-dark-border">
            <div>
              {title && (
                <h2 className="text-base font-semibold text-ink-900 dark:text-ink-50">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-sm text-ink-500 dark:text-ink-300">
                  {description}
                </p>
              )}
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="rounded p-1.5 text-surface-400 hover:text-ink-500 hover:bg-surface-100 dark:hover:bg-dark-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">{children}</div>
        </div>
      </div>
    ),
    document.body
  );
}