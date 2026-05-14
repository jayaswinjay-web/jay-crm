'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  dot?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', dot, ...props }, ref) => {
    const colors = {
      default: 'bg-surface-100 text-ink-500 dark:bg-dark-muted dark:text-ink-300',
      success: 'bg-success-light text-success',
      warning: 'bg-warning-light text-warning',
      danger: 'bg-danger-light text-danger',
      info: 'bg-info-light text-info',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-xs font-medium',
          colors[variant],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn('h-1.5 w-1.5 rounded-full', {
              'bg-success': variant === 'success',
              'bg-warning': variant === 'warning',
              'bg-danger': variant === 'danger',
              'bg-info': variant === 'info',
              'bg-surface-400': variant === 'default',
            })}
          />
        )}
        {props.children}
      </span>
    );
  }
);
Badge.displayName = 'Badge';

export { Badge };