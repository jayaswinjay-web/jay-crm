'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import {
  Workflow,
  Plus,
  Zap,
  Play,
  Pause,
  Clock,
  Mail,
  MessageSquare,
  CheckCircle,
  User,
  Building2,
  Target,
  ArrowRight,
  Settings,
  Trash2,
  Copy,
} from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils';

const mockAutomations = [
  {
    id: '1',
    name: 'New Lead Welcome',
    description: 'Send welcome email when new lead is created',
    trigger: 'lead.created',
    actions: ['email.send'],
    isActive: true,
    runCount: 156,
    lastRunAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: '2',
    name: 'Deal Stage Notification',
    description: 'Notify owner when deal moves to negotiation',
    trigger: 'deal.stage_changed',
    condition: 'stage equals Negotiation',
    actions: ['notification.send', 'task.create'],
    isActive: true,
    runCount: 42,
    lastRunAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: '3',
    name: 'Cold Lead Follow-up',
    description: 'Create task for leads not contacted in 7 days',
    trigger: 'schedule.daily',
    condition: 'lastActivity > 7 days',
    actions: ['task.create'],
    isActive: false,
    runCount: 89,
    lastRunAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
  {
    id: '4',
    name: 'Deal Won Celebration',
    description: 'Send celebration email when deal is won',
    trigger: 'deal.won',
    actions: ['email.send', 'notification.send'],
    isActive: true,
    runCount: 24,
    lastRunAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
  },
  {
    id: '5',
    name: 'Task Reminder',
    description: 'Remind users of upcoming tasks',
    trigger: 'schedule.daily',
    condition: 'task.dueToday AND status = TODO',
    actions: ['notification.send'],
    isActive: true,
    runCount: 312,
    lastRunAt: new Date(Date.now() - 1000 * 60 * 60),
  },
];

const triggerOptions = [
  { value: 'contact.created', label: 'Contact Created' },
  { value: 'lead.created', label: 'Lead Created' },
  { value: 'deal.created', label: 'Deal Created' },
  { value: 'deal.stage_changed', label: 'Deal Stage Changed' },
  { value: 'deal.won', label: 'Deal Won' },
  { value: 'task.completed', label: 'Task Completed' },
  { value: 'schedule.daily', label: 'Daily Schedule' },
];

const actionOptions = [
  { value: 'email.send', label: 'Send Email' },
  { value: 'notification.send', label: 'Send Notification' },
  { value: 'task.create', label: 'Create Task' },
  { value: 'tag.add', label: 'Add Tag' },
  { value: 'tag.remove', label: 'Remove Tag' },
  { value: 'deal.update', label: 'Update Deal' },
  { value: 'webhook.send', label: 'Send Webhook' },
];

const mockForms = [
  {
    id: '1',
    name: 'Contact Us Form',
    description: 'Website contact form',
    fields: 4,
    submissions: 245,
    conversion: 12,
    status: 'published',
  },
  {
    id: '2',
    name: 'Demo Request',
    description: 'Request a product demo',
    fields: 6,
    submissions: 89,
    conversion: 22,
    status: 'published',
  },
  {
    id: '3',
    name: 'Newsletter Signup',
    description: 'Email newsletter signup',
    fields: 2,
    submissions: 567,
    conversion: 45,
    status: 'published',
  },
  {
    id: '4',
    name: 'Feedback Form',
    description: 'Customer feedback form',
    fields: 5,
    submissions: 34,
    conversion: 8,
    status: 'draft',
  },
];

export default function MarketingPage() {
  const [tab, setTab] = useState('automations');
  const [search, setSearch] = useState('');

  const filteredAutomations = mockAutomations.filter(
    (a) =>
      !search ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Marketing
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            Automate your marketing workflows
          </p>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          New Automation
        </Button>
      </div>

      <div className="flex gap-2 mb-6">
        <Button
          variant={tab === 'automations' ? 'secondary' : 'ghost'}
          onClick={() => setTab('automations')}
        >
          <Workflow className="mr-2 h-4 w-4" />
          Automations
        </Button>
        <Button
          variant={tab === 'forms' ? 'secondary' : 'ghost'}
          onClick={() => setTab('forms')}
        >
          <Plus className="mr-2 h-4 w-4" />
          Forms
        </Button>
        <Button
          variant={tab === 'sequences' ? 'secondary' : 'ghost'}
          onClick={() => setTab('sequences')}
        >
          <Zap className="mr-2 h-4 w-4" />
          Sequences
        </Button>
      </div>

      {tab === 'automations' && (
        <>
          <div className="mb-4 max-w-md">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search automations..."
            />
          </div>

          <div className="space-y-4">
            {filteredAutomations.map((automation) => (
              <Card key={automation.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div
                        className={`rounded-full p-2 ${
                          automation.isActive
                            ? 'bg-success-light'
                            : 'bg-surface-100 dark:bg-dark-muted'
                        }`}
                      >
                        {automation.isActive ? (
                          <Zap className="h-4 w-4 text-success" />
                        ) : (
                          <Pause className="h-4 w-4 text-surface-400" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-ink-900 dark:text-ink-50">
                            {automation.name}
                          </span>
                          <Badge
                            variant={automation.isActive ? 'success' : 'default'}
                          >
                            {automation.isActive ? 'Active' : 'Paused'}
                          </Badge>
                        </div>
                        <p className="mt-1 text-sm text-surface-400">
                          {automation.description}
                        </p>
                        <div className="mt-2 flex items-center gap-4 text-xs text-surface-400">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Trigger: {automation.trigger}
                          </span>
                          <span>Run count: {automation.runCount}</span>
                          <span>
                            Last run: {formatRelativeDate(automation.lastRunAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        {automation.isActive ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab === 'forms' && (
        <div className="grid gap-4 md:grid-cols-2">
          {mockForms.map((form) => (
            <Card key={form.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-ink-900 dark:text-ink-50">
                        {form.name}
                      </span>
                      <Badge
                        variant={form.status === 'published' ? 'success' : 'warning'}
                      >
                        {form.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-surface-400">
                      {form.description}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-sm">
                      <span className="text-surface-400">
                        {form.fields} fields
                      </span>
                      <span className="font-mono">{form.submissions} submissions</span>
                      <span className="text-success">{form.conversion}%</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === 'sequences' && (
        <Card>
          <CardHeader>
            <CardTitle>Email Sequences</CardTitle>
          </CardHeader>
          <CardContent className="text-center py-12">
            <Zap className="mx-auto h-12 w-12 text-surface-300" />
            <p className="mt-4 text-surface-400">
              No sequences yet. Create your first email sequence.
            </p>
            <Button className="mt-4">
              <Plus className="mr-2 h-4 w-4" />
              New Sequence
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}