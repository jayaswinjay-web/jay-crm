'use client';

import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Users,
  CheckCircle2,
  Calendar,
  Phone,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { formatCurrency, formatRelativeDate } from '@/lib/utils';
import Link from 'next/link';

const kpiCards = [
  {
    label: 'Open Deals',
    value: '24',
    change: '+12%',
    trend: 'up',
    totalValue: '$245,000',
    icon: Target,
  },
  {
    label: 'Deals Won This Month',
    value: '8',
    change: '+33%',
    trend: 'up',
    totalValue: '$89,500',
    icon: DollarSign,
  },
  {
    label: 'Deals Lost',
    value: '3',
    change: '-25%',
    trend: 'down',
    totalValue: '$31,200',
    icon: TrendingDown,
  },
  {
    label: 'New Leads This Week',
    value: '15',
    change: '+8%',
    trend: 'up',
    totalValue: '',
    icon: Users,
  },
  {
    label: 'Activities Today',
    value: '12',
    change: '+5%',
    trend: 'up',
    totalValue: '',
    icon: CheckCircle2,
  },
];

const pipelineStages = [
  { stage: 'Lead In', deals: 45, value: 125000, color: '#6B7280' },
  { stage: 'Discovery', deals: 32, value: 245000, color: '#8B5CF6' },
  { stage: 'Proposal', deals: 18, value: 380000, color: '#3B82F6' },
  { stage: 'Negotiation', deals: 8, value: 290000, color: '#F59E0B' },
  { stage: 'Closed Won', deals: 24, value: 567000, color: '#10B981' },
];

const recentActivities = [
  {
    id: '1',
    type: 'call',
    user: { name: 'Sarah Johnson', avatar: null },
    description: 'Called Jane Smith from TechCorp',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    entity: 'Contact',
  },
  {
    id: '2',
    type: 'email',
    user: { name: 'Mike Chen', avatar: null },
    description: 'Sent proposal to Acme Industries',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    entity: 'Deal',
  },
  {
    id: '3',
    type: 'meeting',
    user: { name: 'Emily Davis', avatar: null },
    description: 'Had discovery call with GlobalTech',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
    entity: 'Deal',
  },
  {
    id: '4',
    type: 'note',
    user: { name: 'John Wilson', avatar: null },
    description: 'Added note about pricing discussion',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
    entity: 'Contact',
  },
  {
    id: '5',
    type: 'task',
    user: { name: 'Sarah Johnson', avatar: null },
    description: 'Completed follow-up task',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
    entity: 'Task',
  },
];

const activityIcons = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  note: MessageSquare,
  task: CheckCircle2,
};

export default function DashboardPage() {
  const greeting = new Date().getHours() < 12 
    ? 'Good morning' 
    : new Date().getHours() < 18 
    ? 'Good afternoon' 
    : 'Good evening';
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            {greeting}, User
          </h1>
          <p className="text-sm text-ink-500 mt-1">{today}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/contacts/new">
            <Button size="sm" variant="outline">
              + Contact
            </Button>
          </Link>
          <Link href="/deals/new">
            <Button size="sm">
              + Deal
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {kpiCards.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-ink-500">
                  {kpi.label}
                </span>
                <kpi.icon className="h-4 w-4 text-surface-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-mono font-semibold text-ink-900 dark:text-ink-50">
                  {kpi.value}
                </span>
                {kpi.totalValue && (
                  <span className="text-sm text-ink-500">
                    {kpi.totalValue}
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-center gap-1">
                {kpi.trend === 'up' ? (
                  <TrendingUp className="h-3 w-3 text-success" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-danger" />
                )}
                <span
                  className={`text-xs ${
                    kpi.trend === 'up' ? 'text-success' : 'text-danger'
                  }`}
                >
                  {kpi.change}
                </span>
                <span className="text-xs text-ink-500">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[240px] flex items-end gap-1">
              {['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'].map((month, index) => (
                <div
                  key={month}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  <div
                    className="w-full bg-brand-500 rounded-t"
                    style={{
                      height: `${Math.max(20, (index + 1) * 16)}px`,
                    }}
                  />
                  <span className="text-2xs text-surface-400">
                    {month}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pipeline Snapshot</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pipelineStages.map((stage) => (
                <div
                  key={stage.stage}
                  className="flex items-center gap-3"
                >
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: stage.color }}
                  />
                  <span className="w-24 text-sm font-medium text-ink-900 dark:text-ink-50">
                    {stage.stage}
                  </span>
                  <div className="flex-1 h-2 bg-surface-100 dark:bg-dark-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(stage.value / 567000) * 100}%`,
                        backgroundColor: stage.color,
                      }}
                    />
                  </div>
                  <span className="text-sm font-mono text-ink-500">
                    {formatCurrency(stage.value)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = activityIcons[activity.type as keyof typeof activityIcons];
                return (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-100 dark:bg-dark-muted">
                      <Icon className="h-4 w-4 text-surface-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-ink-900 dark:text-ink-50">
                        {activity.description}
                      </p>
                      <p className="text-xs text-surface-400">
                        {formatRelativeDate(activity.timestamp)}
                      </p>
                    </div>
                    <Avatar name={activity.user.name} size="sm" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { title: 'Follow up with TechCorp', due: 'Today', priority: 'high' },
                { title: 'Send proposal to Acme', due: 'Today', priority: 'high' },
                { title: 'Call with GlobalTech', due: 'Tomorrow', priority: 'medium' },
                { title: 'Update deal stage', due: 'Tomorrow', priority: 'low' },
                { title: 'Review contract terms', due: 'Feb 3', priority: 'medium' },
              ].map((task, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded p-2 hover:bg-surface-50 dark:hover:bg-dark-muted"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-surface-300"
                  />
                  <span className="flex-1 text-sm text-ink-900 dark:text-ink-50">
                    {task.title}
                  </span>
                  <Badge
                    variant={
                      task.priority === 'high'
                        ? 'danger'
                        : task.priority === 'medium'
                        ? 'warning'
                        : 'default'
                    }
                  >
                    {task.priority}
                  </Badge>
                  <span className="text-xs text-surface-400">{task.due}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}