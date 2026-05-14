'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import {
  Search,
  Plus,
  Filter,
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Clock,
  Check,
} from 'lucide-react';
import { formatRelativeDate, cn } from '@/lib/utils';

const mockActivities = [
  {
    id: '1',
    type: 'CALL',
    subject: 'Discovery call with TechCorp',
    body: 'Discussed their expansion plans and pricing requirements.',
    duration: 30,
    user: { id: '1', name: 'Sarah Johnson' },
    contact: { id: '1', name: 'Jane Smith' },
    company: { id: '1', name: 'TechCorp' },
    scheduledAt: new Date(Date.now() - 1000 * 60 * 30),
    isDone: true,
  },
  {
    id: '2',
    type: 'EMAIL',
    subject: 'Sent proposal to Acme',
    body: 'Attached the updated pricing proposal for Q1.',
    user: { id: '2', name: 'Mike Chen' },
    contact: { id: '2', name: 'Michael Chen' },
    company: { id: '2', name: 'Acme Industries' },
    scheduledAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    isDone: true,
  },
  {
    id: '3',
    type: 'MEETING',
    subject: 'Demo with GlobalTech',
    body: 'Product demo covering all features.',
    duration: 60,
    user: { id: '1', name: 'Sarah Johnson' },
    contact: { id: '3', name: 'Emily Davis' },
    company: { id: '3', name: 'GlobalTech' },
    scheduledAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
    isDone: true,
  },
  {
    id: '4',
    type: 'NOTE',
    subject: 'Meeting notes - pricing discussion',
    body: 'Client wants enterprise pricing for 500+ seats.',
    user: { id: '3', name: 'Emily Davis' },
    contact: { id: '1', name: 'Jane Smith' },
    company: { id: '1', name: 'TechCorp' },
    scheduledAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
    isDone: true,
  },
  {
    id: '5',
    type: 'TASK',
    subject: 'Follow up with Acme',
    body: 'Send updated contract terms.',
    user: { id: '2', name: 'Mike Chen' },
    contact: { id: '2', name: 'Michael Chen' },
    company: { id: '2', name: 'Acme Industries' },
    scheduledAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
    isDone: false,
  },
  {
    id: '6',
    type: 'CALL',
    subject: 'Check-in call',
    body: 'Weekly check-in call.',
    user: { id: '1', name: 'Sarah Johnson' },
    contact: { id: '1', name: 'Jane Smith' },
    company: { id: '1', name: 'TechCorp' },
    scheduledAt: new Date(Date.now() + 1000 * 60 * 60 * 48),
    isDone: false,
  },
];

const activityIcons = {
  CALL: Phone,
  EMAIL: Mail,
  MEETING: Calendar,
  NOTE: MessageSquare,
  TASK: CheckCircle2,
} as const;

const activityColors = {
  CALL: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20',
  EMAIL: 'text-green-500 bg-green-50 dark:bg-green-900/20',
  MEETING: 'text-purple-500 bg-purple-50 dark:bg-purple-900/20',
  NOTE: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20',
  TASK: 'text-brand-500 bg-brand-50 dark:bg-brand-900/20',
};

export default function ActivitiesPage() {
  const [activities] = useState(mockActivities);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed'>('all');

  const filteredActivities = activities.filter((a) => {
    const matchSearch =
      !search ||
      a.subject.toLowerCase().includes(search.toLowerCase()) ||
      a.contact?.name.toLowerCase().includes(search.toLowerCase());
    const matchType = !type || a.type === type;
    const matchFilter =
      filter === 'all' ||
      (filter === 'upcoming' && !a.isDone) ||
      (filter === 'completed' && a.isDone);
    return matchSearch && matchType && matchFilter;
  });

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Activities
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {filteredActivities.length} activities
          </p>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Log Activity
        </Button>
      </div>

      <div className="mb-4 flex gap-2">
        {(['all', 'upcoming', 'completed'] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search activities..."
                className="pl-9"
              />
            </div>
            <Select
              value={type}
              onChange={(e) => setType(e.target.value)}
              options={[
                { value: '', label: 'All Types' },
                { value: 'CALL', label: 'Call' },
                { value: 'EMAIL', label: 'Email' },
                { value: 'MEETING', label: 'Meeting' },
                { value: 'NOTE', label: 'Note' },
                { value: 'TASK', label: 'Task' },
              ]}
              placeholder="Type"
              className="w-36"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredActivities.map((activity) => {
              const Icon = activityIcons[activity.type as keyof typeof activityIcons];
              const colorClass = activityColors[activity.type as keyof typeof activityColors];
              return (
                <div
                  key={activity.id}
                  className={cn(
                    'flex items-start gap-3 rounded-lg border border-transparent p-3 hover:border-surface-200 hover:bg-surface-50 dark:hover:bg-dark-muted',
                    !activity.isDone && 'border-l-2 border-l-warning'
                  )}
                >
                  <div
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                      colorClass
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/activities/${activity.id}`}
                        className="font-medium text-ink-900 dark:text-ink-50 hover:text-brand-500"
                      >
                        {activity.subject}
                      </Link>
                      <Badge
                        variant={activity.isDone ? 'success' : 'warning'}
                      >
                        {activity.isDone ? 'Completed' : 'Pending'}
                      </Badge>
                    </div>
                    {activity.body && (
                      <p className="mt-1 text-sm text-ink-500 line-clamp-2">
                        {activity.body}
                      </p>
                    )}
                    <div className="mt-2 flex items-center gap-4 text-xs text-surface-400">
                      {activity.contact && (
                        <span className="flex items-center gap-1">
                          <Avatar name={activity.contact.name} size="sm" />
                          {activity.contact.name}
                        </span>
                      )}
                      {activity.duration && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {activity.duration} min
                        </span>
                      )}
                      <span>{formatRelativeDate(activity.scheduledAt)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Avatar name={activity.user.name} size="sm" />
                    {!activity.isDone && (
                      <Button variant="ghost" size="sm">
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}