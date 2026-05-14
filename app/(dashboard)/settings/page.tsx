'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Settings as SettingsIcon,
  Users,
  GitBranch,
  CustomFields,
  Tag,
  Mail,
  Bell,
  Database,
  Key,
  Webhook,
  CreditCard,
  Shield,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
} from 'lucide-react';

const mockWorkspace = {
  name: 'Acme Corp',
  slug: 'acme-corp',
  logo: null,
  timezone: 'America/New_York',
  currency: 'USD',
};

// Mock users with roles
const mockUsers = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah@acme.com', role: 'OWNER', status: 'active' },
  { id: '2', name: 'Mike Chen', email: 'mike@acme.com', role: 'ADMIN', status: 'active' },
  { id: '3', name: 'Emily Davis', email: 'emily@acme.com', role: 'MANAGER', status: 'active' },
  { id: '4', name: 'John Wilson', email: 'john@acme.com', role: 'MEMBER', status: 'active' },
  { id: '5', name: 'Lisa Anderson', email: 'lisa@acme.com', role: 'MEMBER', status: 'inactive' },
];

// Mock pipelines
const mockPipelines = [
  {
    id: '1',
    name: 'Sales Pipeline',
    isDefault: true,
    stages: ['Lead In', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won'],
  },
  {
    id: '2',
    name: 'Renewals',
    isDefault: false,
    stages: ['Up for Renewal', 'In Progress', 'Renewed'],
  },
  {
    id: '3',
    name: 'Partnerships',
    isDefault: false,
    stages: ['Initial Contact', 'Negotiation', 'Agreement', 'Active'],
  },
];

// Mock custom fields
const mockCustomFields = [
  { id: '1', entity: 'Contact', name: 'Middle Name', type: 'TEXT', required: false },
  { id: '2', entity: 'Contact', name: 'Salesforce ID', type: 'TEXT', required: false },
  { id: '3', entity: 'Deal', name: 'Contract Value', type: 'NUMBER', required: true },
  { id: '4', entity: 'Deal', name: 'Renewal Date', type: 'DATE', required: false },
  { id: '5', entity: 'Company', name: 'SIC Code', type: 'TEXT', required: false },
];

// Mock tags
const mockTags = [
  { id: '1', name: 'VIP', color: '#EF4444' },
  { id: '2', name: 'Enterprise', color: '#3B82F6' },
  { id: '3', name: 'SMB', color: '#10B981' },
  { id: '4', name: 'Prospect', color: '#F59E0B' },
  { id: '5', name: 'Hot', color: '#EC4899' },
  { id: '6', name: 'Cold', color: '#6B7280' },
];

const roleColors = {
  OWNER: 'danger',
  ADMIN: 'warning',
  MANAGER: 'info',
  MEMBER: 'default',
  READONLY: 'default',
};

export default function SettingsPage() {
  const [workspace, setWorkspace] = useState(mockWorkspace);
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
          Settings
        </h1>
        <p className="text-sm text-ink-500 mt-1">
          Manage your workspace and preferences
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="general" className="gap-2">
            <SettingsIcon className="h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <Users className="h-4 w-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="pipelines" className="gap-2">
            <GitBranch className="h-4 w-4" />
            Pipelines
          </TabsTrigger>
          <TabsTrigger value="fields" className="gap-2">
            <CustomFields className="h-4 w-4" />
            Custom Fields
          </TabsTrigger>
          <TabsTrigger value="tags" className="gap-2">
            <Tag className="h-4 w-4" />
            Tags
          </TabsTrigger>
          <TabsTrigger value="billing" className="gap-2">
            <CreditCard className="h-4 w-4" />
            Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Workspace Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">
                    Workspace Name
                  </label>
                  <Input
                    value={workspace.name}
                    onChange={(e) =>
                      setWorkspace({ ...workspace, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">
                    URL Slug
                  </label>
                  <Input value={workspace.slug} disabled />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">
                    Timezone
                  </label>
                  <Select
                    value={workspace.timezone}
                    onChange={(e) =>
                      setWorkspace({ ...workspace, timezone: e.target.value })
                    }
                    options={[
                      { value: 'America/New_York', label: 'Eastern Time' },
                      { value: 'America/Chicago', label: 'Central Time' },
                      { value: 'America/Denver', label: 'Mountain Time' },
                      { value: 'America/Los_Angeles', label: 'Pacific Time' },
                      { value: 'Europe/London', label: 'GMT' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">
                    Currency
                  </label>
                  <Select
                    value={workspace.currency}
                    onChange={(e) =>
                      setWorkspace({ ...workspace, currency: e.target.value })
                    }
                    options={[
                      { value: 'USD', label: 'USD - US Dollar' },
                      { value: 'EUR', label: 'EUR - Euro' },
                      { value: 'GBP', label: 'GBP - British Pound' },
                      { value: 'CAD', label: 'CAD - Canadian Dollar' },
                    ]}
                  />
                </div>
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Team Members</CardTitle>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Invite User
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between rounded-lg border border-surface-200 p-3 dark:border-dark-border"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} />
                      <div>
                        <div className="font-medium text-ink-900 dark:text-ink-50">
                          {user.name}
                        </div>
                        <div className="text-sm text-surface-400">
                          {user.email}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={roleColors[user.role as keyof typeof roleColors] as any}>
                        {user.role}
                      </Badge>
                      <Badge
                        variant={user.status === 'active' ? 'success' : 'default'}
                      >
                        {user.status}
                      </Badge>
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

        <TabsContent value="pipelines">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Pipelines</CardTitle>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Pipeline
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPipelines.map((pipeline) => (
                  <div
                    key={pipeline.id}
                    className="rounded-lg border border-surface-200 p-4 dark:border-dark-border"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <GitBranch className="h-4 w-4 text-surface-400" />
                        <span className="font-medium text-ink-900 dark:text-ink-50">
                          {pipeline.name}
                        </span>
                        {pipeline.isDefault && (
                          <Badge variant="info">Default</Badge>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {pipeline.stages.map((stage, index) => (
                        <div
                          key={index}
                          className="rounded-full bg-surface-100 px-3 py-1 text-xs dark:bg-dark-muted"
                        >
                          {stage}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fields">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Custom Fields</CardTitle>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Field
              </Button>
            </CardHeader>
            <CardContent>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-200 dark:border-dark-border">
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Entity
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Field Name
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Type
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Required
                    </th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockCustomFields.map((field) => (
                    <tr
                      key={field.id}
                      className="border-b border-surface-100 dark:border-dark-border"
                    >
                      <td className="py-3">
                        <Badge variant="default">{field.entity}</Badge>
                      </td>
                      <td className="py-3 font-medium text-ink-900 dark:text-ink-50">
                        {field.name}
                      </td>
                      <td className="py-3 text-ink-500">{field.type}</td>
                      <td className="py-3">
                        {field.required ? (
                          <Badge variant="warning">Required</Badge>
                        ) : (
                          <span className="text-surface-400">Optional</span>
                        )}
                      </td>
                      <td className="py-3 text-right">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tags">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Tags</CardTitle>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Tag
              </Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {mockTags.map((tag) => (
                  <div
                    key={tag.id}
                    className="flex items-center gap-2 rounded-full border border-surface-200 px-3 py-1.5 dark:border-dark-border"
                  >
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: tag.color }}
                    />
                    <span className="text-sm">{tag.name}</span>
                    <Button variant="ghost" size="sm" className="h-4 w-4 p-0">
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing">
          <Card>
            <CardHeader>
              <CardTitle>Billing & Plans</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-surface-200 p-6 dark:border-dark-border">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-surface-400">Current Plan</div>
                    <div className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
                      Free Plan
                    </div>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>
                <Separator className="my-4" />
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-surface-400">Seats Used</div>
                    <div className="text-lg font-mono">5 / 10</div>
                  </div>
                  <div>
                    <div className="text-sm text-surface-400">Contacts</div>
                    <div className="text-lg font-mono">150 / 2,500</div>
                  </div>
                  <div>
                    <div className="text-sm text-surface-400">Storage</div>
                    <div className="text-lg font-mono">1.2 GB / 5 GB</div>
                  </div>
                </div>
                <Button>Upgrade Plan</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}