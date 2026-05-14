'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Users,
  Mail,
  Clock,
  Download,
  Calendar,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

// Sales overview data
const salesData = {
  revenue: { current: 567000, previous: 423000, change: '+34%' },
  dealsWon: { current: 24, previous: 18, change: '+33%' },
  avgDealSize: { current: 23625, previous: 23500, change: '+1%' },
  winRate: { current: 32, previous: 28, change: '+14%' },
};

// Monthly revenue chart
const revenueByMonth = [
  { month: 'May', revenue: 65000, deals: 8 },
  { month: 'Jun', revenue: 78000, deals: 10 },
  { month: 'Jul', revenue: 92000, deals: 12 },
  { month: 'Aug', revenue: 84000, deals: 9 },
  { month: 'Sep', revenue: 105000, deals: 14 },
  { month: 'Oct', revenue: 118000, deals: 15 },
  { month: 'Nov', revenue: 134000, deals: 18 },
  { month: 'Dec', revenue: 156000, deals: 20 },
  { month: 'Jan', revenue: 142000, deals: 16 },
  { month: 'Feb', revenue: 189000, deals: 22 },
  { month: 'Mar', revenue: 167000, deals: 19 },
  { month: 'Apr', revenue: 210000, deals: 24 },
];

// Pipeline stages
const pipelineData = [
  { stage: 'Lead In', count: 45, value: 125000, dropOff: 0 },
  { stage: 'Discovery', count: 32, value: 245000, dropOff: 29 },
  { stage: 'Proposal', count: 18, value: 380000, dropOff: 44 },
  { stage: 'Negotiation', count: 8, value: 290000, dropOff: 56 },
  { stage: 'Closed Won', count: 24, value: 567000, dropOff: 0 },
];

// Team performance
const teamPerformance = [
  { id: '1', name: 'Sarah Johnson', deals: 12, revenue: 156000, winRate: 42 },
  { id: '2', name: 'Mike Chen', deals: 8, revenue: 89000, winRate: 35 },
  { id: '3', name: 'Emily Davis', deals: 6, revenue: 67000, winRate: 28 },
  { id: '4', name: 'John Wilson', deals: 4, revenue: 45000, winRate: 22 },
];

// Activity metrics
const activityMetrics = {
  total: { current: 245, previous: 198, change: '+24%' },
  calls: { current: 85, previous: 72, change: '+18%' },
  emails: { current: 120, previous: 95, change: '+26%' },
  meetings: { current: 40, previous: 31, change: '+29%' },
};

// Lead metrics
const leadMetrics = {
  new: { current: 85, previous: 62, change: '+37%' },
  qualified: { current: 45, previous: 38, change: '+18%' },
  converted: { current: 18, previous: 12, change: '+50%' },
  avgScore: { current: 68, previous: 52, change: '+31%' },
};

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [period, setPeriod] = useState('month');

  const maxRevenue = Math.max(...revenueByMonth.map((d) => d.revenue));

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Reports
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            Analytics and insights
          </p>
        </div>
        <div className="flex gap-2">
          <Select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            options={[
              { value: 'week', label: 'This Week' },
              { value: 'month', label: 'This Month' },
              { value: 'quarter', label: 'This Quarter' },
              { value: 'year', label: 'This Year' },
            ]}
            className="w-36"
          />
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-surface-400">Revenue</div>
                    <div className="text-2xl font-mono font-semibold">
                      {formatCurrency(salesData.revenue.current)}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      {salesData.revenue.change} vs last period
                    </div>
                  </div>
                  <DollarSign className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-surface-400">Deals Won</div>
                    <div className="text-2xl font-mono font-semibold">
                      {salesData.dealsWon.current}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      {salesData.dealsWon.change} vs last period
                    </div>
                  </div>
                  <Target className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-surface-400">Win Rate</div>
                    <div className="text-2xl font-mono font-semibold">
                      {salesData.winRate.current}%
                    </div>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      {salesData.winRate.change} vs last period
                    </div>
                  </div>
                  <TrendingUp className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-surface-400">Avg Deal Size</div>
                    <div className="text-2xl font-mono font-semibold">
                      {formatCurrency(salesData.avgDealSize.current)}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" />
                      {salesData.avgDealSize.change} vs last period
                    </div>
                  </div>
                  <DollarSign className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-1 h-48">
                  {revenueByMonth.map((d) => (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-brand-500 rounded-t"
                        style={{
                          height: `${(d.revenue / maxRevenue) * 160}px`,
                        }}
                      />
                      <span className="text-2xs text-surface-400">
                        {d.month}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pipeline Funnel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pipelineData.map((stage, index) => (
                    <div key={stage.stage} className="flex items-center gap-3">
                      <span className="w-24 text-sm text-ink-700 dark:text-ink-50">
                        {stage.stage}
                      </span>
                      <div className="flex-1 h-6 bg-surface-100 dark:bg-dark-muted rounded overflow-hidden">
                        <div
                          className="h-full bg-brand-500 rounded"
                          style={{
                            width: `${(stage.count / 45) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="w-16 text-right font-mono text-sm">
                        {stage.count}
                      </span>
                      {stage.dropOff > 0 && (
                        <Badge variant="danger" className="w-12">
                          -{stage.dropOff}%
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="team">
          <Card>
            <CardHeader>
              <CardTitle>Team Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-200 dark:border-dark-border">
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Team Member
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Deals Closed
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Revenue
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-ink-500">
                      Win Rate
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {teamPerformance.map((member) => (
                    <tr
                      key={member.id}
                      className="border-b border-surface-100 dark:border-dark-border"
                    >
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <Avatar name={member.name} size="sm" />
                          <span className="font-medium">
                            {member.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 font-mono">
                        {member.deals}
                      </td>
                      <td className="py-3 font-mono">
                        {formatCurrency(member.revenue)}
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-16 rounded-full bg-surface-200 dark:bg-dark-muted">
                            <div
                              className="h-full rounded-full bg-success"
                              style={{ width: `${member.winRate}%` }}
                            />
                          </div>
                          <span className="font-mono text-sm">
                            {member.winRate}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activities">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-surface-400">Total Activities</div>
                <div className="text-2xl font-mono font-semibold">
                  {activityMetrics.total.current}
                </div>
                <div className="text-xs text-success">
                  {activityMetrics.total.change}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-surface-400">Calls</div>
                <div className="text-2xl font-mono font-semibold">
                  {activityMetrics.calls.current}
                </div>
                <div className="text-xs text-success">
                  {activityMetrics.calls.change}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-surface-400">Emails</div>
                <div className="text-2xl font-mono font-semibold">
                  {activityMetrics.emails.current}
                </div>
                <div className="text-xs text-success">
                  {activityMetrics.emails.change}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-surface-400">Meetings</div>
                <div className="text-2xl font-mono font-semibold">
                  {activityMetrics.meetings.current}
                </div>
                <div className="text-xs text-success">
                  {activityMetrics.meetings.change}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}