'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Plug,
  Mail,
  Calendar,
  MessageSquare,
  Phone,
  CreditCard,
  FileText,
  Cloud,
  Zap,
  ExternalLink,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

const integrations = [
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Sync email, calendar, and contacts with Google',
    category: 'email',
    status: 'connected',
    icon: Mail,
  },
  {
    id: 'outlook',
    name: 'Microsoft 365',
    description: 'Sync email and calendar with Outlook',
    category: 'email',
    status: 'available',
    icon: Mail,
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    description: 'Two-way sync with Google Calendar',
    category: 'calendar',
    status: 'available',
    icon: Calendar,
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Send notifications and create tasks from Slack',
    category: 'communication',
    status: 'available',
    icon: MessageSquare,
  },
  {
    id: 'twilio',
    name: 'Twilio',
    description: 'SMS and voice calls',
    category: 'communication',
    status: 'available',
    icon: Phone,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'View customer subscription and payment data',
    category: 'billing',
    status: 'available',
    icon: CreditCard,
  },
  {
    id: 'clearbit',
    name: 'Clearbit',
    description: 'Enrich company and contact data',
    category: 'enrichment',
    status: 'available',
    icon: Zap,
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Sync contacts and deals with HubSpot',
    category: 'crm',
    status: 'available',
    icon: Plug,
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Connect with 5,000+ apps',
    category: 'automation',
    status: 'available',
    icon: Zap,
  },
  {
    id: 'sheets',
    name: 'Google Sheets',
    description: 'Export data to Google Sheets',
    category: 'productivity',
    status: 'available',
    icon: FileText,
  },
  {
    id: 'drive',
    name: 'Google Drive',
    description: 'Attach Drive files to records',
    category: 'productivity',
    status: 'available',
    icon: Cloud,
  },
  {
    id: 'zoom',
    name: 'Zoom',
    description: 'Create meeting links and log recordings',
    category: 'communication',
    status: 'available',
    icon: ExternalLink,
  },
];

const categories = [
  { id: 'all', label: 'All' },
  { id: 'email', label: 'Email & Calendar' },
  { id: 'communication', label: 'Communication' },
  { id: 'billing', label: 'Billing' },
  { id: 'enrichment', label: 'Data Enrichment' },
  { id: 'automation', label: 'Automation' },
  { id: 'productivity', label: 'Productivity' },
  { id: 'crm', label: 'CRM' },
];

export default function IntegrationsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const filteredIntegrations = integrations.filter((i) => {
    const matchSearch =
      !search ||
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'all' || i.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
          Integrations
        </h1>
        <p className="text-sm text-ink-500 mt-1">
          Connect your favorite tools
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={category === cat.id ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setCategory(cat.id)}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      <div className="mb-6 max-w-md">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search integrations..."
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredIntegrations.map((integration) => {
          const Icon = integration.icon;
          return (
            <Card key={integration.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-surface-100 p-2 dark:bg-dark-muted">
                    <Icon className="h-5 w-5 text-surface-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-ink-900 dark:text-ink-50">
                        {integration.name}
                      </span>
                      {integration.status === 'connected' ? (
                        <Badge variant="success" className="gap-1">
                          <CheckCircle className="h-3 w-3" />
                          Connected
                        </Badge>
                      ) : (
                        <Badge variant="default">Available</Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-surface-400">
                      {integration.description}
                    </p>
                    <div className="mt-3">
                      {integration.status === 'connected' ? (
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            Configure
                          </Button>
                          <Button variant="ghost" size="sm">
                            Disconnect
                          </Button>
                        </div>
                      ) : (
                        <Button size="sm">Connect</Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>API Access</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-surface-400 mb-4">
            Use our REST API to build custom integrations.
          </p>
          <div className="rounded bg-dark-bg p-4 font-mono text-sm text-surface-300">
            <div>curl -X GET https://api.jaycrm.com/v1/contacts \</div>
            <div>  -H &quot;Authorization: Bearer YOUR_API_KEY&quot; \</div>
            <div>  -H &quot;Content-Type: application/json&quot;</div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" size="sm">
              View API Docs
            </Button>
            <Button size="sm">
              Generate API Key
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Webhooks</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-surface-400 mb-4">
            Receive real-time updates when events occur in your CRM.
          </p>
          <div className="space-y-2">
            {[
              { event: 'contact.created', description: 'New contact created' },
              { event: 'deal.stage_changed', description: 'Deal moved to new stage' },
              { event: 'deal.won', description: 'Deal marked as won' },
              { event: 'task.completed', description: 'Task marked as complete' },
            ].map((webhook) => (
              <div
                key={webhook.event}
                className="flex items-center justify-between rounded border border-surface-200 p-3 dark:border-dark-border"
              >
                <div>
                  <div className="font-mono text-sm">{webhook.event}</div>
                  <div className="text-xs text-surface-400">
                    {webhook.description}
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Add Webhook
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}