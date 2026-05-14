'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';

interface DropdownMenuProps {
  children: React.ReactNode;
}

export function DropdownMenu({ children }: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, {
            onOpenChange: setOpen,
            open,
          });
        }
        return child;
      })}
    </div>
  );
}

interface DropdownMenuTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
}

export function DropdownMenuTrigger({
  children,
  asChild,
  onOpenChange,
  open,
}: DropdownMenuTriggerProps) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(
      children as React.ReactElement<any>,
      {
        onClick: () => onOpenChange?.(!open),
      }
    );
  }
  return (
    <button
      onClick={() => onOpenChange?.(!open)}
      className="focus:outline-none"
    >
      {children}
    </button>
  );
}

interface DropdownMenuContentProps {
  children: React.ReactNode;
  align?: 'start' | 'center' | 'end';
  onOpenChange?: (open: boolean) => void;
}

export function DropdownMenuContent({
  children,
  align = 'end',
  onOpenChange,
}: DropdownMenuContentProps) {
  if (typeof window === 'undefined') return null;

  return createPortal(
    <div
      className={`absolute z-50 mt-1 min-w-[160px] overflow-hidden rounded border border-surface-200 bg-white shadow-lg animate-fade-in dark:border-dark-border dark:bg-dark-surface ${
        align === 'start'
          ? 'left-0'
          : align === 'center'
          ? 'left-1/2 -translate-x-1/2'
          : 'right-0'
      }`}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, {
            onClick: () => onOpenChange?.(false),
          });
        }
        return child;
      })}
    </div>,
    document.body
  );
}

interface DropdownMenuItemProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function DropdownMenuItem({
  children,
  onClick,
  className,
}: DropdownMenuItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-2 px-3 py-2 text-sm text-ink-700 hover:bg-surface-100 dark:text-ink-50 dark:hover:bg-dark-muted ${className}`}
    >
      {children}
    </button>
  );
}