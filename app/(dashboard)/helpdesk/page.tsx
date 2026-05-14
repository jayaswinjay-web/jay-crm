'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Headphones,
  Plus,
  Search,
  Clock,
  User,
  AlertCircle,
  CheckCircle,
  Circle,
  MoreHorizontal,
  MessageSquare,
  Mail,
} from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils';

const mockTickets = [
  {
    id: '1',
    number: 1001,
    subject: 'Login issues with SSO',
    contact: { name: 'Jane Smith', email: 'jane@techcorp.com' },
    status: 'OPEN',
    priority: 'HIGH',
    assignee: 'Sarah Johnson',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    replies: 3,
  },
  {
    id: '2',
    number: 1002,
    subject: 'Billing question about invoice',
    contact: { name: 'Mike Chen', email: 'mike@acme.com' },
    status: 'IN_PROGRESS',
    priority: 'MEDIUM',
    assignee: 'Mike Chen',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    replies: 2,
  },
  {
    id: '3',
    number: 1003,
    subject: 'Feature request: API docs',
    contact: { name: 'Emily Davis', email: 'emily@globaltech.io' },
    status: 'OPEN',
    priority: 'LOW',
    assignee: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    replies: 1,
  },
  {
    id: '4',
    number: 1004,
    subject: 'Account locked out',
    contact: { name: 'John Wilson', email: 'john@startup.co' },
    status: 'RESOLVED',
    priority: 'HIGH',
    assignee: 'Sarah Johnson',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
    replies: 5,
  },
  {
    id: '5',
    number: 1005,
    subject: 'Integration not working',
    contact: { name: 'Lisa Anderson', email: 'lisa@enterprise.com' },
    status: 'OPEN',
    priority: 'MEDIUM',
    assignee: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    replies: 0,
  },
];

const mockStats = {
  open: 3,
  inProgress: 1,
  resolved: 1,
  avgResponseTime: '2h 15m',
  csat: 4.8,
};

const priorityStyles = {
  HIGH: 'danger',
  MEDIUM: 'warning',
  LOW: 'default',
};

const statusStyles = {
  OPEN: 'danger',
  IN_PROGRESS: 'warning',
  RESOLVED: 'success',
  CLOSED: 'default',
};

export default function HelpDeskPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [tab, setTab] = useState('all');

  const filteredTickets = mockTickets.filter((t) => {
    const matchSearch =
      !search ||
      t.subject.toLowerCase().includes(search.toLowerCase()) ||
      t.contact.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !status || t.status === status;
    const matchTab =
      tab === 'all' ||
      (tab === 'mine' && t.assignee === 'Sarah Johnson');
    return matchSearch && matchStatus && matchTab;
  });

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Help Desk
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {mockStats.open} open tickets
          </p>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          New Ticket
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-danger-light p-2">
                <AlertCircle className="h-4 w-4 text-danger" />
              </div>
              <div>
                <div className="text-2xl font-mono font-semibold">
                  {mockStats.open}
                </div>
                <div className="text-xs text-surface-400">Open</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-warning-light p-2">
                <Clock className="h-4 w-4 text-warning" />
              </div>
              <div>
                <div className="text-2xl font-mono font-semibold">
                  {mockStats.inProgress}
                </div>
                <div className="text-xs text-surface-400">In Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-success-light p-2">
                <CheckCircle className="h-4 w-4 text-success" />
              </div>
              <div>
                <div className="text-2xl font-mono font-semibold">
                  {mockStats.resolved}
                </div>
                <div className="text-xs text-surface-400">Resolved</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-info-light p-2">
                <Clock className="h-4 w-4 text-info" />
              </div>
              <div>
                <div className="text-2xl font-mono font-semibold">
                  {mockStats.avgResponseTime}
                </div>
                <div className="text-xs text-surface-400">
                  Avg Response
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all">All Tickets</TabsTrigger>
          <TabsTrigger value="mine">My Tickets</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search tickets..."
                    className="pl-9"
                  />
                </div>
                <Select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  options={[
                    { value: '', label: 'All Status' },
                    { value: 'OPEN', label: 'Open' },
                    { value: 'IN_PROGRESS', label: 'In Progress' },
                    { value: 'RESOLVED', label: 'Resolved' },
                    { value: 'CLOSED', label: 'Closed' },
                  ]}
                  placeholder="Status"
                  className="w-36"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="flex items-center gap-3 rounded-lg border border-surface-200 p-3 dark:border-dark-border hover:bg-surface-50 dark:hover:bg-dark-muted"
                  >
                    <div className="shrink-0">
                      {ticket.status === 'RESOLVED' ? (
                        <CheckCircle className="h-5 w-5 text-success" />
                      ) : ticket.status === 'IN_PROGRESS' ? (
                        <Clock className="h-5 w-5 text-warning" />
                      ) : (
                        <Circle className="h-5 w-5 text-danger" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-surface-400">
                          #{ticket.number}
                        </span>
                        <span className="font-medium text-ink-900 dark:text-ink-50 truncate">
                          {ticket.subject}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-surface-400 mt-1">
                        <span>{ticket.contact.name}</span>
                        <span>-</span>
                        <span>{formatRelativeDate(ticket.createdAt)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          priorityStyles[ticket.priority as keyof typeof priorityStyles] as any
                        }
                      >
                        {ticket.priority}
                      </Badge>
                      <Badge
                        variant={
                          statusStyles[ticket.status as keyof typeof statusStyles] as any
                        }
                      >
                        {ticket.status.replace('_', ' ')}
                      </Badge>
                      {ticket.assignee && (
                        <Avatar name={ticket.assignee} size="sm" />
                      )}
                      <div className="flex items-center gap-1 text-xs text-surface-400">
                        <MessageSquare className="h-3 w-3" />
                        {ticket.replies}
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mine">
          <Card>
            <CardHeader>
              <CardTitle>My Tickets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredTickets
                  .filter((t) => t.assignee === 'Sarah Johnson')
                  .map((ticket) => (
                    <div
                      key={ticket.id}
                      className="flex items-center gap-3 rounded-lg border border-surface-200 p-3 dark:border-dark-border"
                    >
                      <div className="shrink-0">
                        {ticket.status === 'RESOLVED' ? (
                          <CheckCircle className="h-5 w-5 text-success" />
                        ) : (
                          <Circle className="h-5 w-5 text-danger" />
                        )}
                      </div>
                      <div className="flex-1">
                        <span className="font-medium text-ink-900 dark:text-ink-50">
                          {ticket.subject}
                        </span>
                      </div>
                      <Badge
                        variant={
                          priorityStyles[ticket.priority as keyof typeof priorityStyles] as any
                        }
                      >
                        {ticket.priority}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}