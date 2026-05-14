'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Search,
  Plus,
  Filter,
  Download,
  Upload,
  MoreHorizontal,
  Edit,
  Trash2,
  Mail,
  Phone,
  Building2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Archive,
  Tag as TagIcon,
  X,
} from 'lucide-react';
import { cn, formatDate, formatRelativeDate } from '@/lib/utils';

type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: { id: string; name: string };
  status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED';
  score: number;
  owner?: { id: string; name: string };
  createdAt: Date;
  lastActivity?: Date;
  tags: string[];
};

const mockContacts: Contact[] = [
  {
    id: '1',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@techcorp.com',
    phone: '+1 (555) 123-4567',
    company: { id: '1', name: 'TechCorp' },
    status: 'ACTIVE',
    score: 85,
    owner: { id: '1', name: 'Sarah Johnson' },
    createdAt: new Date('2024-01-15'),
    lastActivity: new Date(),
    tags: ['VIP', 'Enterprise'],
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'mchen@acme.com',
    phone: '+1 (555) 234-5678',
    company: { id: '2', name: 'Acme Industries' },
    status: 'ACTIVE',
    score: 72,
    owner: { id: '2', name: 'Mike Chen' },
    createdAt: new Date('2024-02-20'),
    lastActivity: new Date(Date.now() - 86400000),
    tags: ['Prospect'],
  },
  {
    id: '3',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily@globaltech.io',
    phone: '+1 (555) 345-6789',
    company: { id: '3', name: 'GlobalTech' },
    status: 'ACTIVE',
    score: 90,
    owner: { id: '1', name: 'Sarah Johnson' },
    createdAt: new Date('2024-03-10'),
    lastActivity: new Date(Date.now() - 172800000),
    tags: ['Enterprise'],
  },
  {
    id: '4',
    firstName: 'John',
    lastName: 'Wilson',
    email: 'jwilson@startup.co',
    phone: '+1 (555) 456-7890',
    company: { id: '4', name: 'StartUp Inc' },
    status: 'INACTIVE',
    score: 45,
    createdAt: new Date('2024-01-05'),
    tags: [],
  },
  {
    id: '5',
    firstName: 'Sarah',
    lastName: 'Brown',
    email: 'sbrown@enterprise.com',
    phone: '+1 (555) 567-8901',
    company: { id: '5', name: 'Enterprise Co' },
    status: 'ACTIVE',
    score: 68,
    owner: { id: '3', name: 'Emily Davis' },
    createdAt: new Date('2024-04-01'),
    lastActivity: new Date(Date.now() - 259200000),
    tags: ['SMB'],
  },
];

export default function ContactsPage() {
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>(mockContacts);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<'name' | 'createdAt' | 'score'>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [filters, setFilters] = useState({
    status: '',
    owner: '',
    tags: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredContacts = contacts
    .filter((c) => {
      const matchSearch = !search
        || `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase())
        || c.email.toLowerCase().includes(search.toLowerCase())
        || c.company?.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = !filters.status || c.status === filters.status;
      const matchOwner = !filters.owner || c.owner?.name.includes(filters.owner);
      return matchSearch && matchStatus && matchOwner;
    })
    .sort((a, b) => {
      const aVal = sortBy === 'name'
        ? `${a.firstName} ${a.lastName}`
        : sortBy === 'score'
        ? a.score
        : a.createdAt;
      const bVal = sortBy === 'name'
        ? `${b.firstName} ${b.lastName}`
        : sortBy === 'score'
        ? b.score
        : b.createdAt;
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });

  const paginatedContacts = filteredContacts.slice((page - 1) * 10, page * 10);

  const handleSort = (field: 'name' | 'createdAt' | 'score') => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
  };

  const toggleSelectAll = () => {
    if (selected.length === paginatedContacts.length) {
      setSelected([]);
    } else {
      setSelected(paginatedContacts.map((c) => c.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((i) => i !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  if (filteredContacts.length === 0 && !search && !filters.status) {
    return (
      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
              Contacts
            </h1>
            <p className="text-sm text-ink-500 mt-1">
              Manage your contacts and leads
            </p>
          </div>
          <Link href="/contacts/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Contact
            </Button>
          </Link>
        </div>
        <EmptyState
          icon={<Building2 className="h-12 w-12" />}
          title="No contacts yet"
          description="Start building your contact database by adding your first contact."
          action={{
            label: 'Add Contact',
            onClick: () => router.push('/contacts/new'),
          }}
        />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Contacts
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {filteredContacts.length} contacts found
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Link href="/contacts/new">
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Contact
            </Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search contacts..."
                className="pl-9"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className={showFilters ? 'bg-surface-100 dark:bg-dark-muted' : ''}
            >
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>

          {showFilters && (
            <div className="flex gap-3 rounded bg-surface-50 p-3 dark:bg-dark-muted">
              <Select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                options={[
                  { value: '', label: 'All Status' },
                  { value: 'ACTIVE', label: 'Active' },
                  { value: 'INACTIVE', label: 'Inactive' },
                  { value: 'BLOCKED', label: 'Blocked' },
                ]}
                placeholder="Status"
                className="w-32"
              />
              <Select
                value={filters.owner}
                onChange={(e) => setFilters({ ...filters, owner: e.target.value })}
                options={[
                  { value: '', label: 'All Owners' },
                  { value: 'Sarah Johnson', label: 'Sarah Johnson' },
                  { value: 'Mike Chen', label: 'Mike Chen' },
                  { value: 'Emily Davis', label: 'Emily Davis' },
                ]}
                placeholder="Owner"
                className="w-40"
              />
              <Select
                value={filters.tags}
                onChange={(e) => setFilters({ ...filters, tags: e.target.value })}
                options={[
                  { value: '', label: 'All Tags' },
                  { value: 'VIP', label: 'VIP' },
                  { value: 'Enterprise', label: 'Enterprise' },
                  { value: 'Prospect', label: 'Prospect' },
                  { value: 'SMB', label: 'SMB' },
                ]}
                placeholder="Tags"
                className="w-32"
              />
              {(filters.status || filters.owner || filters.tags) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilters({ status: '', owner: '', tags: '' })}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}

          {(filters.status || filters.owner || filters.tags || search) && (
            <div className="flex flex-wrap gap-2">
              {search && (
                <Badge variant="default" className="gap-1">
                  Search: {search}
                  <button onClick={() => setSearch('')}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.status && (
                <Badge variant="default" className="gap-1">
                  Status: {filters.status}
                  <button onClick={() => setFilters({ ...filters, status: '' })}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          )}
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-200 dark:border-dark-border">
                  <th className="pb-3 text-left">
                    <Checkbox
                      checked={selected.length === paginatedContacts.length && paginatedContacts.length > 0}
                      onChange={toggleSelectAll}
                    />
                  </th>
                  <th className="pb-3 text-left">
                    <button
                      onClick={() => handleSort('name')}
                      className="flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-ink-700"
                    >
                      Name
                      {sortBy === 'name' && (
                        sortDir === 'asc'
                          ? <ChevronUp className="h-3 w-3" />
                          : <ChevronDown className="h-3 w-3" />
                      )}
                    </button>
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Email
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Phone
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Company
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Owner
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-ink-500">
                    Status
                  </th>
                  <th className="pb-3 text-left">
                    <button
                      onClick={() => handleSort('score')}
                      className="flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-ink-700"
                    >
                      Score
                      {sortBy === 'score' && (
                        sortDir === 'asc'
                          ? <ChevronUp className="h-3 w-3" />
                          : <ChevronDown className="h-3 w-3" />
                      )}
                    </button>
                  </th>
                  <th className="pb-3 text-left">
                    <button
                      onClick={() => handleSort('createdAt')}
                      className="flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-ink-700"
                    >
                      Created
                      {sortBy === 'createdAt' && (
                        sortDir === 'asc'
                          ? <ChevronUp className="h-3 w-3" />
                          : <ChevronDown className="h-3 w-3" />
                      )}
                    </button>
                  </th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedContacts.map((contact) => (
                  <tr
                    key={contact.id}
                    className="border-b border-surface-100 hover:bg-surface-50 dark:border-dark-border dark:hover:bg-dark-muted"
                  >
                    <td className="py-3">
                      <Checkbox
                        checked={selected.includes(contact.id)}
                        onChange={() => toggleSelect(contact.id)}
                      />
                    </td>
                    <td className="py-3">
                      <Link
                        href={`/contacts/${contact.id}`}
                        className="flex items-center gap-2"
                      >
                        <Avatar name={`${contact.firstName} ${contact.lastName}`} size="sm" />
                        <span className="font-medium text-ink-900 dark:text-ink-50">
                          {contact.firstName} {contact.lastName}
                        </span>
                      </Link>
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {contact.email}
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {contact.phone}
                    </td>
                    <td className="py-3">
                      {contact.company ? (
                        <Link
                          href={`/companies/${contact.company.id}`}
                          className="text-sm text-brand-500 hover:underline"
                        >
                          {contact.company.name}
                        </Link>
                      ) : (
                        <span className="text-sm text-surface-400">-</span>
                      )}
                    </td>
                    <td className="py-3">
                      {contact.owner ? (
                        <span className="text-sm text-ink-500">
                          {contact.owner.name}
                        </span>
                      ) : (
                        <span className="text-sm text-surface-400">-</span>
                      )}
                    </td>
                    <td className="py-3">
                      <Badge
                        variant={
                          contact.status === 'ACTIVE'
                            ? 'success'
                            : contact.status === 'BLOCKED'
                            ? 'danger'
                            : 'default'
                        }
                      >
                        {contact.status}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-8 rounded-full bg-surface-200 dark:bg-dark-muted">
                          <div
                            className="h-1.5 rounded-full bg-brand-500"
                            style={{ width: `${contact.score}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-ink-500">
                          {contact.score}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-ink-500">
                      {formatDate(contact.createdAt)}
                    </td>
                    <td className="py-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="mr-2 h-4 w-4" />
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Phone className="mr-2 h-4 w-4" />
                            Call
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-danger">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-ink-500">
              Showing {(page - 1) * 10 + 1} to{' '}
              {Math.min(page * 10, filteredContacts.length)} of{' '}
              {filteredContacts.length} contacts
            </span>
            <Pagination
              page={page}
              total={filteredContacts.length}
              limit={10}
              onPageChange={setPage}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}