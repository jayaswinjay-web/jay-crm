'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  Building2,
  Target,
  UserPlus,
  Calendar,
  Mail,
  Megaphone,
  FolderKanban,
  Headphones,
  BarChart3,
  Workflow,
  Plug,
  Settings,
  ChevronRight,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Contacts', href: '/contacts', icon: Users },
  { label: 'Companies', href: '/companies', icon: Building2 },
  { label: 'Deals', href: '/deals', icon: Target },
  { label: 'Leads', href: '/leads', icon: UserPlus },
  { label: 'Activities', href: '/activities', icon: Calendar },
  { label: 'Email', href: '/email', icon: Mail },
  { label: 'Marketing', href: '/marketing', icon: Megaphone },
  { label: 'Projects', href: '/projects', icon: FolderKanban },
  { label: 'Help Desk', href: '/helpdesk', icon: Headphones },
  { label: 'Reports', href: '/reports', icon: BarChart3 },
  { label: 'Integrations', href: '/integrations', icon: Plug },
  { label: 'Settings', href: '/settings', icon: Settings },
];

interface SidebarProps {
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
}

export function Sidebar({ collapsed = false }: SidebarProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = React.useState<string | null>(null);

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r border-surface-200 bg-surface-50 dark:border-dark-border dark:bg-dark-surface',
        collapsed ? 'w-14' : 'w-60'
      )}
    >
      <div className="flex h-14 items-center border-b border-surface-200 px-4 dark:border-dark-border">
        <span className="font-mono text-lg font-bold text-brand-500">JAY</span>
        {!collapsed && (
          <span className="ml-2 font-semibold text-ink-900 dark:text-ink-50">CRM</span>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2 text-sm font-medium transition-colors',
                collapsed && 'justify-center px-2',
                isActive
                  ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400'
                  : 'text-ink-500 hover:bg-surface-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-dark-muted dark:hover:text-ink-50'
              )}
            >
              {item.icon && <item.icon className="h-4 w-4" />}
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}