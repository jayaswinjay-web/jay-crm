'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Plus,
  Search,
  FolderKanban,
  List,
  Calendar,
  MoreHorizontal,
  Clock,
  Users,
  GripVertical,
  CheckSquare,
  Circle,
} from 'lucide-react';

const mockProjects = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Overhaul company website with new branding',
    status: 'ACTIVE',
    progress: 65,
    tasks: { total: 24, completed: 16 },
    members: ['Sarah', 'Mike', 'Emily'],
    dueDate: '2024-03-15',
  },
  {
    id: '2',
    name: 'Q1 Marketing Campaign',
    description: 'Spring marketing initiative',
    status: 'ACTIVE',
    progress: 30,
    tasks: { total: 18, completed: 5 },
    members: ['Emily', 'John'],
    dueDate: '2024-04-01',
  },
  {
    id: '3',
    name: 'Mobile App Launch',
    description: 'Launch iOS and Android apps',
    status: 'PAUSED',
    progress: 80,
    tasks: { total: 32, completed: 26 },
    members: ['Sarah', 'Mike'],
    dueDate: '2024-05-30',
  },
  {
    id: '4',
    name: 'Customer Portal',
    description: 'Build self-service portal',
    status: 'ACTIVE',
    progress: 10,
    tasks: { total: 45, completed: 4 },
    members: ['John', 'Lisa'],
    dueDate: '2024-06-15',
  },
  {
    id: '5',
    name: 'Data Migration',
    description: 'Move to new CRM',
    status: 'COMPLETED',
    progress: 100,
    tasks: { total: 12, completed: 12 },
    members: ['Mike'],
    dueDate: '2024-01-31',
  },
];

const mockBoards = [
  {
    id: '1',
    projectId: '1',
    name: 'To Do',
    order: 0,
    cards: [
      { id: '1', title: 'Design homepage mockup', priority: 'HIGH' },
      { id: '2', title: 'Write copy for about page', priority: 'MEDIUM' },
    ],
  },
  {
    id: '2',
    projectId: '1',
    name: 'In Progress',
    order: 1,
    cards: [
      { id: '3', title: 'Set up Next.js project', priority: 'HIGH' },
      { id: '4', title: 'Create component library', priority: 'MEDIUM' },
    ],
  },
  {
    id: '3',
    projectId: '1',
    name: 'Review',
    order: 2,
    cards: [
      { id: '5', title: 'Logo design', priority: 'HIGH' },
    ],
  },
  {
    id: '4',
    projectId: '1',
    name: 'Done',
    order: 3,
    cards: [
      { id: '6', title: 'Project kickoff', priority: 'LOW' },
      { id: '7', title: 'Competitor analysis', priority: 'LOW' },
    ],
  },
];

const priorityStyles = {
  HIGH: 'danger',
  MEDIUM: 'warning',
  LOW: 'default',
};

export default function ProjectsPage() {
  const [view, setView] = useState<'board' | 'list'>('board');
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const filteredProjects = mockProjects.filter(
    (p) =>
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const getProjectBoards = (projectId: string) =>
    mockBoards.filter((b) => b.projectId === projectId);

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Projects
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            {filteredProjects.length} projects
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FolderKanban className="mr-2 h-4 w-4" />
            Board
          </Button>
          <Button variant="outline" size="sm">
            <List className="mr-2 h-4 w-4" />
            List
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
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
                placeholder="Search projects..."
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {view === 'board' ? (
            <div className="space-y-6">
              {filteredProjects.map((project) => (
                <div key={project.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FolderKanban className="h-4 w-4 text-surface-400" />
                      <span className="font-medium text-ink-900 dark:text-ink-50">
                        {project.name}
                      </span>
                      <Badge
                        variant={
                          project.status === 'ACTIVE'
                            ? 'success'
                            : project.status === 'COMPLETED'
                            ? 'info'
                            : 'warning'
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-surface-400">
                      <span className="flex items-center gap-1">
                        <CheckSquare className="h-3 w-3" />
                        {project.tasks.completed}/{project.tasks.total}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Due {project.dueDate}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {getProjectBoards(project.id).map((board) => (
                      <div
                        key={board.id}
                        className="rounded-lg border border-surface-200 p-3 dark:border-dark-border"
                      >
                        <div className="mb-2 text-sm font-medium text-ink-700 dark:text-ink-50">
                          {board.name}
                        </div>
                        <div className="space-y-2">
                          {board.cards.map((card) => (
                            <div
                              key={card.id}
                              className="rounded bg-surface-50 p-2 text-sm hover:bg-surface-100 dark:bg-dark-muted"
                            >
                              <div className="flex items-start gap-2">
                                <GripVertical className="mt-1 h-3 w-3 cursor-grab text-surface-300" />
                                <span className="flex-1">{card.title}</span>
                              </div>
                              <Badge
                                variant={priorityStyles[card.priority as keyof typeof priorityStyles] as any}
                                className="mt-1"
                              >
                                {card.priority}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between rounded-lg border border-surface-200 p-4 dark:border-dark-border"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-ink-900 dark:text-ink-50">
                        {project.name}
                      </span>
                      <Badge
                        variant={
                          project.status === 'ACTIVE'
                            ? 'success'
                            : project.status === 'COMPLETED'
                            ? 'info'
                            : 'warning'
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-surface-400">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-sm text-surface-400">Progress</div>
                      <div className="font-mono">{project.progress}%</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-surface-400">Tasks</div>
                      <div className="font-mono">
                        {project.tasks.completed}/{project.tasks.total}
                      </div>
                    </div>
                    <div className="flex -space-x-2">
                      {project.members.map((member, i) => (
                        <Avatar
                          key={i}
                          name={member}
                          size="sm"
                          className="ring-2"
                        />
                      ))}
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}