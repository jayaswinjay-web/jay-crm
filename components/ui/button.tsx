import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-dark-bg disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-brand-500 text-white hover:bg-brand-600': variant === 'primary',
            'bg-surface-100 text-ink-900 hover:bg-surface-200 dark:bg-dark-muted dark:text-ink-50 dark:hover:bg-dark-border':
              variant === 'secondary',
            'border border-surface-200 bg-transparent hover:bg-surface-50 dark:border-dark-border dark:hover:bg-dark-surface':
              variant === 'outline',
            'bg-transparent hover:bg-surface-100 dark:hover:bg-dark-muted':
              variant === 'ghost',
            'bg-danger text-white hover:bg-red-600': variant === 'destructive',
          },
          {
            'h-8 px-3 text-sm rounded': size === 'sm',
            'h-10 px-4 text-sm rounded': size === 'md',
            'h-12 px-6 text-base rounded-md': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };