'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import {
  Search,
  Plus,
  Filter,
  Download,
  Building2,
  Globe,
  Phone,
  Mail,
  ChevronUp,
  ChevronDown,
  MoreHorizontal,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

const mockCompanies = [
  {
    id: '1',
    name: 'TechCorp',
    domain: 'techcorp.com',
    industry: 'Technology',
    size: '201-500',
    revenue: 50000000,
    phone: '+1 (555) 123-4567',
    email: 'info@techcorp.com',
    website: 'https://techcorp.com',
    type: 'CUSTOMER',
    contacts: 5,
    deals: 3,
    owner: { id: '1', name: 'Sarah Johnson' },
    createdAt: new Date('2023-06-15'),
  },
  {
    id: '2',
    name: 'Acme Industries',
    domain: 'acme.com',
    industry: 'Manufacturing',
    size: '501-1000',
    revenue: 120000000,
    phone: '+1 (555) 234-5678',
    email: 'contact@acme.com',
    website: 'https://acme.com',
    type: 'PROSPECT',
    contacts: 8,
    deals: 5,
    owner: { id: '2', name: 'Mike Chen' },
    createdAt: new Date('2023-08-20'),
  },
  {
    id: '3',
    name: 'GlobalTech',
    domain: 'globaltech.io',
    industry: 'Technology',
    size: '1001-5000',
    revenue: 250000000,
    phone: '+1 (555) 345-6789',
    email: 'hello@globaltech.io',
    website: 'https://globaltech.io',
    type: 'CUSTOMER',
    contacts: 12,
    deals: 8,
    owner: { id: '1', name: 'Sarah Johnson' },
    createdAt: new Date('2023-03-10'),
  },
  {
    id: '4',
    name: 'StartUp Inc',
    domain: 'startup.co',
    industry: 'Technology',
    size: '1-50',
    revenue: 500000,
    phone: '+1 (555) 456-7890',
    email: 'hey@startup.co',
    website: 'https://startup.co',
    type: 'PROSPECT',
    contacts: 2,
    deals: 1,
    createdAt: new Date('2024-01-05'),
  },
  {
    id: '5',
    name: 'Enterprise Co',
    domain: 'enterprise.com',
    industry: 'Finance',
    size: '5000+',
    revenue: 500000000,
    phone: '+1 (555) 567-8901',
    email: 'info@enterprise.com',
    website: 'https://enterprise.com',
    type: 'CUSTOMER',
    contacts: 20,
    deals: 12,
    owner: { id: '3', name: 'Emily Davis' },
    createdAt: new Date('2022-11-01'),
  },
];

export default function CompaniesPage() {
  const [companies] = useState(mockCompanies);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<'name' | 'revenue' | 'createdAt'>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filteredCompanies = companies
    .filter((c) => {
      return !search
        || c.name.toLowerCase().includes(search.toLowerCase())
        || c.domain?.toLowerCase().includes(search.toLowerCase())
        || c.industry?.toLowerCase().includes(search.toLowerCase());
    })
    .sort((a, b) => {
      const aVal = sortBy === 'name' ? a.name : sortBy === 'revenue' ? a.revenue : a.createdAt;
      const bVal = sortBy === 'name' ? b.name : sortBy === 'revenue' ? b.revenue : b.createdAt;
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });

  const handleSort = (field: 'name' | 'revenue' | 'createdAt') => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Companies
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {filteredCompanies.length} companies found
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Link href="/companies/new">
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Company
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
                placeholder="Search companies..."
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
                    Company
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Industry
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Size
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Revenue
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Type
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Contacts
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
                {filteredCompanies.map((company) => (
                  <tr
                    key={company.id}
                    className="border-b border-surface-100 hover:bg-surface-50 dark:border-dark-border dark:hover:bg-dark-muted"
                  >
                    <td className="py-3">
                      <Link
                        href={`/companies/${company.id}`}
                        className="flex items-center gap-2"
                      >
                        <Avatar name={company.name} size="sm" />
                        <div>
                          <div className="font-medium text-ink-900 dark:text-ink-50">
                            {company.name}
                          </div>
                          <div className="text-xs text-surface-400">
                            {company.domain}
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {company.industry}
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {company.size}
                    </td>
                    <td className="py-3 text-sm font-mono text-ink-500">
                      {formatCurrency(company.revenue)}
                    </td>
                    <td className="py-3">
                      <Badge
                        variant={
                          company.type === 'CUSTOMER'
                            ? 'success'
                            : company.type === 'PROSPECT'
                            ? 'info'
                            : 'default'
                        }
                      >
                        {company.type}
                      </Badge>
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {company.contacts}
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {company.owner?.name || '-'}
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {formatDate(company.createdAt)}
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
    </div>
  );
}