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
  LayoutGrid,
  Kanban,
  MoreHorizontal,
  GripVertical,
  Calendar,
  DollarSign,
  Flag,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

const mockDeals = [
  {
    id: '1',
    title: 'TechCorp Enterprise Deal',
    value: 150000,
    pipeline: 'Sales',
    stage: 'Negotiation',
    contact: { id: '1', name: 'Jane Smith' },
    company: { id: '1', name: 'TechCorp' },
    owner: { id: '1', name: 'Sarah Johnson' },
    expectedCloseDate: new Date('2024-02-15'),
    probability: 75,
    priority: 'HIGH',
    status: 'OPEN',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '2',
    title: 'Acme Industries Annual Contract',
    value: 85000,
    pipeline: 'Sales',
    stage: 'Proposal',
    contact: { id: '2', name: 'Michael Chen' },
    company: { id: '2', name: 'Acme Industries' },
    owner: { id: '2', name: 'Mike Chen' },
    expectedCloseDate: new Date('2024-02-28'),
    probability: 50,
    priority: 'MEDIUM',
    status: 'OPEN',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    title: 'GlobalTech Expansion',
    value: 250000,
    pipeline: 'Sales',
    stage: 'Discovery',
    contact: { id: '3', name: 'Emily Davis' },
    company: { id: '3', name: 'GlobalTech' },
    owner: { id: '1', name: 'Sarah Johnson' },
    expectedCloseDate: new Date('2024-03-15'),
    probability: 25,
    priority: 'HIGH',
    stage: 'Discovery',
    status: 'OPEN',
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '4',
    title: 'StartUp Inc Pilot',
    value: 15000,
    pipeline: 'Sales',
    stage: 'Lead In',
    contact: { id: '4', name: 'John Wilson' },
    company: { id: '4', name: 'StartUp Inc' },
    expectedCloseDate: new Date('2024-03-01'),
    probability: 10,
    priority: 'LOW',
    status: 'OPEN',
    createdAt: new Date('2024-02-01'),
  },
];

const stages = ['Lead In', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won'];

const priorityColors = {
  HIGH: 'danger',
  MEDIUM: 'warning',
  LOW: 'default',
};

const stageColors = {
  'Lead In': '#6B7280',
  Discovery: '#8B5CF6',
  Proposal: '#3B82F6',
  'Negotiation': '#F59E0B',
  'Closed Won': '#10B981',
};

export default function DealsPage() {
  const [deals] = useState(mockDeals);
  const [view, setView] = useState<'pipeline' | 'list'>('pipeline');
  const [search, setSearch] = useState('');

  const filteredDeals = deals.filter(
    (d) =>
      !search ||
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.company?.name.toLowerCase().includes(search.toLowerCase())
  );

  const getDealsByStage = (stage: string) =>
    filteredDeals.filter((d) => d.stage === stage);

  const getStageTotal = (stage: string) =>
    getDealsByStage(stage).reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Deals
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {filteredDeals.length} deals - {formatCurrency(filteredDeals.reduce((s, d) => s + d.value, 0))} total
          </p>
        </div>
        <div className="flex gap-2">
          <div className="flex rounded border border-surface-200 dark:border-dark-border">
            <button
              onClick={() => setView('pipeline')}
              className={`px-3 py-1.5 text-sm ${
                view === 'pipeline'
                  ? 'bg-brand-500 text-white'
                  : 'text-ink-500 hover:bg-surface-100 dark:hover:bg-dark-muted'
              }`}
            >
              <Kanban className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-3 py-1.5 text-sm ${
                view === 'list'
                  ? 'bg-brand-500 text-white'
                  : 'text-ink-500 hover:bg-surface-100 dark:hover:bg-dark-muted'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
          <Link href="/deals/new">
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Deal
            </Button>
          </Link>
        </div>
      </div>

      {view === 'pipeline' ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => (
            <div key={stage} className="w-72 shrink-0">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: stageColors[stage as keyof typeof stageColors] }}
                  />
                  <span className="font-medium text-ink-900 dark:text-ink-50">
                    {stage}
                  </span>
                  <Badge variant="default">
                    {getDealsByStage(stage).length}
                  </Badge>
                </div>
                <span className="text-sm font-mono text-ink-500">
                  {formatCurrency(getStageTotal(stage))}
                </span>
              </div>
              <div className="space-y-2">
                {getDealsByStage(stage).map((deal) => (
                  <Card key={deal.id} className="cursor-move hover:shadow-md">
                    <CardContent className="p-3">
                      <div className="flex items-start justify-between">
                        <Link
                          href={`/deals/${deal.id}`}
                          className="font-medium text-sm text-ink-900 dark:text-ink-50 hover:text-brand-500"
                        >
                          {deal.title}
                        </Link>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <GripVertical className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-sm font-mono text-ink-900 dark:text-ink-50">
                          {formatCurrency(deal.value)}
                        </span>
                        {deal.company && (
                          <span className="text-xs text-surface-400">
                            {deal.company.name}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        {deal.owner && (
                          <Avatar name={deal.owner.name} size="sm" />
                        )}
                        <div className="flex items-center gap-2 text-xs text-surface-400">
                          {deal.expectedCloseDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(deal.expectedCloseDate)}
                            </span>
                          )}
                          {deal.priority !== 'MEDIUM' && (
                            <Badge variant={priorityColors[deal.priority as keyof typeof priorityColors] as any}>
                              {deal.priority}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button variant="ghost" size="sm" className="w-full justify-start text-surface-400">
                  <Plus className="mr-2 h-4 w-4" />
                  Add deal
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search deals..."
                  className="pl-9"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-200 dark:border-dark-border">
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Deal
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Company
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Stage
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Value
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Close Date
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Owner
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Status
                    </th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDeals.map((deal) => (
                    <tr
                      key={deal.id}
                      className="border-b border-surface-100 hover:bg-surface-50 dark:border-dark-border dark:hover:bg-dark-muted"
                    >
                      <td className="py-3">
                        <Link
                          href={`/deals/${deal.id}`}
                          className="font-medium text-ink-900 dark:text-ink-50 hover:text-brand-500"
                        >
                          {deal.title}
                        </Link>
                      </td>
                      <td className="py-3 text-sm text-ink-500">
                        {deal.company?.name || '-'}
                      </td>
                      <td className="py-3">
                        <Badge
                          style={{
                            backgroundColor: `${stageColors[deal.stage as keyof typeof stageColors]}20`,
                            color: stageColors[deal.stage as keyof typeof stageColors],
                          }}
                        >
                          {deal.stage}
                        </Badge>
                      </td>
                      <td className="py-3 text-sm font-mono text-ink-500">
                        {formatCurrency(deal.value)}
                      </td>
                      <td className="py-3 text-sm text-ink-500">
                        {deal.expectedCloseDate
                          ? formatDate(deal.expectedCloseDate)
                          : '-'}
                      </td>
                      <td className="py-3">
                        {deal.owner ? (
                          <div className="flex items-center gap-2">
                            <Avatar name={deal.owner.name} size="sm" />
                            <span className="text-sm text-ink-500">
                              {deal.owner.name}
                            </span>
                          </div>
                        ) : (
                          <span className="text-sm text-surface-400">-</span>
                        )}
                      </td>
                      <td className="py-3">
                        <Badge
                          variant={
                            deal.status === 'OPEN'
                              ? 'success'
                              : deal.status === 'WON'
                              ? 'info'
                              : 'default'
                          }
                        >
                          {deal.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-right">
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}