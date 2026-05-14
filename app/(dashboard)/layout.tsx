'use client';

import { Sidebar, TopBar, CommandPalette } from '@/components/layout';
import { useState } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen">
      <Sidebar
        collapsed={sidebarCollapsed}
        onCollapse={setSidebarCollapsed}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar
          user={{
            name: 'Demo User',
            avatar: undefined,
          }}
        />
        <main className="flex-1 overflow-auto bg-surface-50 dark:bg-dark-bg">
          {children}
        </main>
      </div>
      <CommandPalette />
    </div>
  );
}