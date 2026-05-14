'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Bell, HelpCircle, Plus, Search } from 'lucide-react';

interface TopBarProps {
  user?: {
    name: string;
    avatar?: string;
  };
}

export function TopBar({ user }: TopBarProps) {
  const pathname = usePathname();
  
  const getBreadcrumbs = () => {
    const parts = pathname.split('/').filter(Boolean);
    return parts.map((part, index) => {
      const href = '/' + parts.slice(0, index + 1).join('/');
      const label = part.charAt(0).toUpperCase() + part.slice(1);
      return { href, label };
    });
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="flex h-14 items-center justify-between border-b border-surface-200 bg-white px-4 dark:border-dark-border dark:bg-dark-surface">
      <div className="flex items-center gap-4">
        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/dashboard"
            className="text-ink-500 hover:text-ink-900 dark:text-ink-300 dark:hover:text-ink-50"
          >
            Home
          </Link>
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.href}>
              <span className="text-surface-300 dark:text-dark-border">/</span>
              <Link
                href={crumb.href}
                className={cn(
                  index === breadcrumbs.length - 1
                    ? 'font-medium text-ink-900 dark:text-ink-50'
                    : 'text-ink-500 hover:text-ink-900 dark:text-ink-300 dark:hover:text-ink-50'
                )}
              >
                {crumb.label}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="gap-2 text-surface-500"
        >
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden rounded border border-surface-200 bg-surface-50 px-1.5 text-xs font-mono text-surface-500 dark:border-dark-border dark:bg-dark-muted sm:inline">
            Cmd+K
          </kbd>
        </Button>

        <div className="h-6 w-px bg-surface-200 dark:bg-dark-border" />

        <Button variant="ghost" size="sm" className="gap-1">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New</span>
        </Button>

        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
        </Button>

        <Button variant="ghost" size="sm">
          <HelpCircle className="h-4 w-4" />
        </Button>

        <div className="h-6 w-px bg-surface-200 dark:bg-dark-border" />

        {user && (
          <Link href="/settings/profile">
            <Avatar name={user.name} src={user.avatar} size="sm" />
          </Link>
        )}
      </div>
    </header>
  );
}