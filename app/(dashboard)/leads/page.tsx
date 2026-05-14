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
  Download,
  UserPlus,
  MoreHorizontal,
  Phone,
  Mail,
  Globe,
  Calendar,
} from 'lucide-react';
import { formatDate, formatRelativeDate } from '@/lib/utils';

const mockLeads = [
  {
    id: '1',
    firstName: 'David',
    lastName: 'Miller',
    email: 'david@newcompany.com',
    phone: '+1 (555) 111-2222',
    companyName: 'NewCompany Inc',
    jobTitle: 'VP Sales',
    source: 'Website Form',
    status: 'NEW',
    score: 45,
    owner: { id: '1', name: 'Sarah Johnson' },
    createdAt: new Date('2024-02-10'),
  },
  {
    id: '2',
    firstName: 'Lisa',
    lastName: 'Anderson',
    email: 'lisa@startupxyz.com',
    phone: '+1 (555) 222-3333',
    companyName: 'StartupXYZ',
    jobTitle: 'CEO',
    source: 'LinkedIn',
    status: 'CONTACTED',
    score: 65,
    owner: { id: '2', name: 'Mike Chen' },
    createdAt: new Date('2024-02-05'),
  },
  {
    id: '3',
    firstName: 'Robert',
    lastName: 'Taylor',
    email: 'rtaylor@bigcorp.com',
    phone: '+1 (555) 333-4444',
    companyName: 'BigCorp',
    jobTitle: 'Director of IT',
    source: 'Conference',
    status: 'QUALIFIED',
    score: 85,
    owner: { id: '1', name: 'Sarah Johnson' },
    createdAt: new Date('2024-01-28'),
  },
  {
    id: '4',
    firstName: 'Amanda',
    lastName: 'White',
    email: 'amanda@techstart.io',
    phone: '+1 (555) 444-5555',
    companyName: 'TechStart',
    jobTitle: 'COO',
    source: 'Referral',
    status: 'NEW',
    score: 30,
    createdAt: new Date('2024-02-12'),
  },
  {
    id: '5',
    firstName: 'James',
    lastName: 'Brown',
    email: 'jbrown@enterprise.net',
    phone: '+1 (555) 555-6666',
    companyName: 'Enterprise Net',
    jobTitle: 'CFO',
    source: 'Website Form',
    status: 'QUALIFIED',
    score: 90,
    owner: { id: '3', name: 'Emily Davis' },
    createdAt: new Date('2024-01-20'),
  },
];

const statusColors = {
  NEW: 'info',
  CONTACTED: 'warning',
  QUALIFIED: 'success',
  UNQUALIFIED: 'default',
  CONVERTED: 'success',
};

export default function LeadsPage() {
  const [leads] = useState(mockLeads);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const filteredLeads = leads.filter((l) => {
    const matchSearch =
      !search ||
      `${l.firstName} ${l.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()) ||
      l.companyName?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !status || l.status === status;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Leads
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {filteredLeads.length} leads found
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Link href="/leads/new">
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Lead
            </Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search leads..."
                className="pl-9"
              />
            </div>
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={[
                { value: '', label: 'All Status' },
                { value: 'NEW', label: 'New' },
                { value: 'CONTACTED', label: 'Contacted' },
                { value: 'QUALIFIED', label: 'Qualified' },
                { value: 'UNQUALIFIED', label: 'Unqualified' },
              ]}
              placeholder="Status"
              className="w-36"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-200 dark:border-dark-border">
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Lead
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Company
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Source
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Status
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Score
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Owner
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Created
                  </th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-surface-100 hover:bg-surface-50 dark:border-dark-border dark:hover:bg-dark-muted"
                  >
                    <td className="py-3">
                      <Link
                        href={`/leads/${lead.id}`}
                        className="flex items-center gap-2"
                      >
                        <Avatar
                          name={`${lead.firstName} ${lead.lastName}`}
                          size="sm"
                        />
                        <div>
                          <div className="font-medium text-ink-900 dark:text-ink-50">
                            {lead.firstName} {lead.lastName}
                          </div>
                          <div className="text-xs text-surface-400">
                            {lead.jobTitle}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {lead.companyName || '-'}
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {lead.source}
                    </td>
                    <td className="py-3">
                      <Badge variant={statusColors[lead.status as keyof typeof statusColors] as any}>
                        {lead.status}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-12 rounded-full bg-surface-200 dark:bg-dark-muted">
                          <div
                            className="h-1.5 rounded-full bg-brand-500"
                            style={{ width: `${lead.score}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-ink-500">
                          {lead.score}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {lead.owner?.name || '-'}
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="sm">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}