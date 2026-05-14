'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Mail,
  Send,
  Inbox,
  FileText,
  Plus,
  Search,
  Star,
  Archive,
  Trash2,
  Reply,
  Forward,
  MoreHorizontal,
  Paperclip,
  Bold,
  Italic,
  List,
  Link,
  Image,
} from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils';

const mockEmails = [
  {
    id: '1',
    subject: 'Q1 Proposal Review',
    from: { name: 'Jane Smith', email: 'jane@techcorp.com' },
    to: 'sarah@acme.com',
    preview: 'Hi Sarah, I wanted to follow up on the proposal we discussed...',
    isRead: false,
    isStarred: true,
    folder: 'inbox',
    date: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '2',
    subject: 'Meeting Notes - Discovery Call',
    from: { name: 'Mike Chen', email: 'mike@acme.com' },
    to: 'sarah@acme.com',
    preview: 'Thanks for your time today. Here are the notes from our...',
    isRead: true,
    isStarred: false,
    folder: 'inbox',
    date: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: '3',
    subject: 'Contract Terms Feedback',
    from: { name: 'Emily Davis', email: 'emily@globaltech.io' },
    to: 'sarah@acme.com',
    preview: 'We have reviewed the contract and have a few questions about...',
    isRead: false,
    isStarred: false,
    folder: 'inbox',
    date: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: '4',
    subject: 'Re: Partnership Discussion',
    from: { name: 'Sarah Johnson', email: 'sarah@acme.com' },
    to: 'john@partner.com',
    preview: 'Great meeting you yesterday. Looking forward to...',
    isRead: true,
    isStarred: true,
    folder: 'sent',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
];

const mockCampaigns = [
  {
    id: '1',
    name: 'Q1 Newsletter',
    subject: 'Q1 Updates from Acme Corp',
    status: 'SENT',
    sent: 1250,
    opened: 485,
    clicked: 156,
    sentAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
  },
  {
    id: '2',
    name: 'Product Launch',
    subject: 'Introducing Our New Feature',
    status: 'SCHEDULED',
    scheduledAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
  },
  {
    id: '3',
    name: 'Webinar Invite',
    subject: 'Join Our Free Workshop',
    status: 'DRAFT',
  },
];

const mockTemplates = [
  { id: '1', name: 'Follow Up', subject: 'Following up on our conversation' },
  { id: '2', name: 'Meeting Request', subject: 'Can we schedule a meeting?' },
  { id: '3', name: 'Proposal', subject: 'Project Proposal Attached' },
  { id: '4', name: 'Thank You', subject: 'Thank you for your time' },
];

export default function EmailPage() {
  const [tab, setTab] = useState('inbox');
  const [search, setSearch] = useState('');
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);

  const filteredEmails = mockEmails.filter(
    (e) =>
      e.folder === tab &&
      (!search ||
        e.subject.toLowerCase().includes(search.toLowerCase()) ||
        e.from.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Email
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            Manage your inbox and campaigns
          </p>
        </div>
        <Button size="sm" onClick={() => setComposeOpen(true)}>
          <Send className="mr-2 h-4 w-4" />
          Compose
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="flex-col items-stretch">
              <TabsTrigger value="inbox" className="justify-start gap-2">
                <Inbox className="h-4 w-4" />
                Inbox
              </TabsTrigger>
              <TabsTrigger value="sent" className="justify-start gap-2">
                <Send className="h-4 w-4" />
                Sent
              </TabsTrigger>
              <TabsTrigger value="drafts" className="justify-start gap-2">
                <FileText className="h-4 w-4" />
                Drafts
              </TabsTrigger>
              <TabsTrigger value="archive" className="justify-start gap-2">
                <Archive className="h-4 w-4" />
                Archive
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Card className="mt-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Campaigns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {mockCampaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="rounded px-2 py-1.5 text-sm hover:bg-surface-50 dark:hover:bg-dark-muted cursor-pointer"
                >
                  {campaign.name}
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full justify-start mt-2">
                <Plus className="mr-2 h-4 w-4" />
                New Campaign
              </Button>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Templates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {mockTemplates.map((template) => (
                <div
                  key={template.id}
                  className="rounded px-2 py-1.5 text-sm hover:bg-surface-50 dark:hover:bg-dark-muted cursor-pointer"
                >
                  {template.name}
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full justify-start">
                <Plus className="mr-2 h-4 w-4" />
                New Template
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search emails..."
                    className="pl-9"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {filteredEmails.map((email) => (
                  <div
                    key={email.id}
                    onClick={() => setSelectedEmail(email.id)}
                    className={`flex items-center gap-3 rounded-lg p-3 cursor-pointer hover:bg-surface-50 dark:hover:bg-dark-muted ${
                      !email.isRead ? 'bg-brand-50 dark:bg-brand-900/20' : ''
                    }`}
                  >
                    <Avatar name={email.from.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-medium ${
                            !email.isRead
                              ? 'text-ink-900 dark:text-ink-50'
                              : 'text-ink-500'
                          }`}
                        >
                          {email.from.name}
                        </span>
                        {email.isStarred && (
                          <Star className="h-3 w-3 fill-warning text-warning" />
                        )}
                      </div>
                      <div className="text-sm text-ink-900 dark:text-ink-50 truncate">
                        {email.subject}
                      </div>
                      <div className="text-xs text-surface-400 truncate">
                        {email.preview}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-surface-400">
                        {formatRelativeDate(email.date)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {composeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-2xl rounded-lg bg-white dark:bg-dark-surface p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">New Email</h2>
              <Button variant="ghost" onClick={() => setComposeOpen(false)}>
                &times;
              </Button>
            </div>
            <div className="space-y-4">
              <Input placeholder="To" />
              <Input placeholder="Subject" />
              <Textarea
                placeholder="Write your message..."
                className="min-h-[200px]"
              />
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Bold className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Italic className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <List className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Link className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setComposeOpen(false)}>
                  Save Draft
                </Button>
                <Button>
                  <Send className="mr-2 h-4 w-4" />
                  Send
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}