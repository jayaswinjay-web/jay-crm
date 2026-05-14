'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import {
  Plus,
  User,
  Building2,
  Target,
  Mail,
  Settings,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Global search"
      className={cn(
        'fixed inset-x-0 top-[20%] z-50 mx-auto w-full max-w-xl overflow-hidden rounded-md border border-surface-200 bg-white shadow-xl dark:border-dark-border dark:bg-dark-surface',
        'data-[state=open]:animate-scale-in'
      )}
    >
      <div className="flex items-center border-b border-surface-200 px-3 dark:border-dark-border">
        <Search className="mr-2 h-4 w-4 text-surface-400" />
        <Command.Input
          placeholder="Search contacts, companies, deals..."
          className="flex h-12 w-full bg-transparent text-sm outline-none placeholder:text-surface-400"
        />
        <kbd className="rounded border border-surface-200 bg-surface-50 px-1.5 py-0.5 text-xs font-mono text-surface-400 dark:border-dark-border dark:bg-dark-muted">
          Esc
        </kbd>
      </div>
      <Command.List className="max-h-[300px] overflow-y-auto p-2">
        <Command.Empty className="py-6 text-center text-sm text-surface-400">
          No results found.
        </Command.Empty>

        <Command.Group heading="Actions" className="mb-2">
          <Command.Item
            onSelect={() => runCommand(() => router.push('/contacts/new'))}
            className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm text-ink-700 hover:bg-surface-100 dark:text-ink-50 dark:hover:bg-dark-muted"
          >
            <Plus className="h-4 w-4" />
            <span>Create contact</span>
          </Command.Item>
          <Command.Item
            onSelect={() => runCommand(() => router.push('/deals/new'))}
            className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm text-ink-700 hover:bg-surface-100 dark:text-ink-50 dark:hover:bg-dark-muted"
          >
            <Target className="h-4 w-4" />
            <span>Create deal</span>
          </Command.Item>
          <Command.Item
            onSelect={() => runCommand(() => router.push('/companies/new'))}
            className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm text-ink-700 hover:bg-surface-100 dark:text-ink-50 dark:hover:bg-dark-muted"
          >
            <Building2 className="h-4 w-4" />
            <span>Create company</span>
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Quick navigate" className="mb-2">
          <Command.Item
            onSelect={() => runCommand(() => router.push('/contacts'))}
            className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm text-ink-700 hover:bg-surface-100 dark:text-ink-50 dark:hover:bg-dark-muted"
          >
            <User className="h-4 w-4" />
            <span>Go to Contacts</span>
          </Command.Item>
          <Command.Item
            onSelect={() => runCommand(() => router.push('/deals'))}
            className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm text-ink-700 hover:bg-surface-100 dark:text-ink-50 dark:hover:bg-dark-muted"
          >
            <Target className="h-4 w-4" />
            <span>Go to Deals</span>
          </Command.Item>
          <Command.Item
            onSelect={() => runCommand(() => router.push('/email'))}
            className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm text-ink-700 hover:bg-surface-100 dark:text-ink-50 dark:hover:bg-dark-muted"
          >
            <Mail className="h-4 w-4" />
            <span>Go to Email</span>
          </Command.Item>
          <Command.Item
            onSelect={() => runCommand(() => router.push('/settings'))}
            className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm text-ink-700 hover:bg-surface-100 dark:text-ink-50 dark:hover:bg-dark-muted"
          >
            <Settings className="h-4 w-4" />
            <span>Go to Settings</span>
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}