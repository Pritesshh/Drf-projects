import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Users, Settings, MoreHorizontal, UserPlus, Edit, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { KanbanBoard } from '@/components/kanban/KanbanBoard'
import { ProjectCreateModal } from '@/components/projects/ProjectCreateModal'
import { ProjectDeleteDialog } from '@/components/projects/ProjectDeleteDialog'
import { InviteMemberModal } from '@/components/projects/InviteMemberModal'
import type { Task, TaskStatus } from '@/types'

// Mock data
const mockProject = {
  id: 1, name: 'Backend Core API', key: 'BEC', description: 'Building the core REST API infrastructure with authentication, rate limiting, and comprehensive error handling.',
  status: 'active' as const, priority: 'high' as const,
  start_date: '2026-01-15', due_date: '2026-06-30',
  member_count: 4, task_count: 42,
}

const mockTasks: Task[] = [
  { id: 1, title: 'Design authentication flow', description: 'Implement OAuth2 with JWT tokens and refresh mechanism', project: 1, reporter: { id: 1 } as any, assignee: { id: 1, username: 'alex', display_name: 'Alex Chen', avatar: null, role: 'member', email: '', bio: '', is_online: true, last_seen: '', created_at: '', updated_at: '' }, status: 'done', priority: 'high', type: 'feature', parent: null, order: 1, due_date: '2026-05-20', estimated_hours: null, actual_hours: null, labels: ['auth'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 5 },
  { id: 2, title: 'Rate limiting middleware', description: 'Implement rate limiting per user and per IP', project: 1, reporter: { id: 1 } as any, assignee: { id: 1, username: 'sarah', display_name: 'Sarah Kim', avatar: null, role: 'member', email: '', bio: '', is_online: true, last_seen: '', created_at: '', updated_at: '' }, status: 'done', priority: 'medium', type: 'feature', parent: null, order: 2, due_date: '2026-05-25', estimated_hours: null, actual_hours: null, labels: ['security'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 3 },
  { id: 3, title: 'Error handling middleware', description: 'Global exception handler with structured error responses', project: 1, reporter: { id: 1 } as any, assignee: null, status: 'in_review', priority: 'high', type: 'improvement', parent: null, order: 1, due_date: '2026-06-01', estimated_hours: null, actual_hours: null, labels: ['backend'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 2 },
  { id: 4, title: 'API documentation', description: 'Auto-generate OpenAPI/Swagger docs for all endpoints', project: 1, reporter: { id: 1 } as any, assignee: { id: 1, username: 'marcus', display_name: 'Marcus Lee', avatar: null, role: 'member', email: '', bio: '', is_online: true, last_seen: '', created_at: '', updated_at: '' }, status: 'in_progress', priority: 'medium', type: 'task', parent: null, order: 1, due_date: '2026-06-10', estimated_hours: null, actual_hours: null, labels: ['docs'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 0 },
  { id: 5, title: 'Database connection pooling', description: 'Optimize database connections for high throughput', project: 1, reporter: { id: 1 } as any, assignee: null, status: 'todo', priority: 'medium', type: 'improvement', parent: null, order: 1, due_date: '2026-06-15', estimated_hours: null, actual_hours: null, labels: ['database'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 0 },
  { id: 6, title: 'WebSocket support', description: 'Add WebSocket endpoint for real-time updates', project: 1, reporter: { id: 1 } as any, assignee: { id: 1, username: 'emily', display_name: 'Emily Zhao', avatar: null, role: 'member', email: '', bio: '', is_online: true, last_seen: '', created_at: '', updated_at: '' }, status: 'todo', priority: 'low', type: 'feature', parent: null, order: 2, due_date: '2026-07-01', estimated_hours: null, actual_hours: null, labels: ['realtime'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 1 },
  { id: 7, title: 'Research caching strategies', description: 'Evaluate Redis vs Memcached for API caching', project: 1, reporter: { id: 1 } as any, assignee: null, status: 'backlog', priority: 'low', type: 'task', parent: null, order: 1, due_date: '2026-07-15', estimated_hours: null, actual_hours: null, labels: ['research'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 0 },
  { id: 8, title: 'Unit test coverage', description: 'Achieve 80%+ unit test coverage across all modules', project: 1, reporter: { id: 1 } as any, assignee: { id: 1, username: 'priya', display_name: 'Priya Patel', avatar: null, role: 'member', email: '', bio: '', is_online: true, last_seen: '', created_at: '', updated_at: '' }, status: 'in_progress', priority: 'high', type: 'task', parent: null, order: 2, due_date: '2026-06-20', estimated_hours: null, actual_hours: null, labels: ['testing'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 4 },
  { id: 9, title: 'Fix pagination bug', description: 'Cursor-based pagination returns duplicate results on last page', project: 1, reporter: { id: 1 } as any, assignee: { id: 1, username: 'sarah', display_name: 'Sarah Kim', avatar: null, role: 'member', email: '', bio: '', is_online: true, last_seen: '', created_at: '', updated_at: '' }, status: 'in_review', priority: 'urgent', type: 'bug', parent: null, order: 2, due_date: '2026-05-22', estimated_hours: null, actual_hours: null, labels: ['bug', 'pagination'], is_blocked: false, start_date: null, completed_at: null, created_at: '', updated_at: '', comment_count: 6 },
]

const members = [
  { id: 1, name: 'Alex Chen', role: 'Lead Developer', initials: 'AC', color: '#7c5cbf', status: 'online' as const },
  { id: 2, name: 'Sarah Kim', role: 'Backend Engineer', initials: 'SK', color: '#06d6a0', status: 'online' as const },
  { id: 3, name: 'Marcus Lee', role: 'Frontend Engineer', initials: 'ML', color: '#ffd166', status: 'away' as const },
  { id: 4, name: 'Emily Zhao', role: 'DevOps', initials: 'EZ', color: '#ef476f', status: 'online' as const },
]

const tabs = [
  { id: 'board', label: 'Board' },
  { id: 'members', label: 'Members' },
  { id: 'settings', label: 'Settings' },
]

const statusColors = { online: 'bg-aurora-400', away: 'bg-solar-400', offline: 'bg-graphite-600' }

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('board')
  const [tasks, setTasks] = useState(mockTasks)
  const [showEdit, setShowEdit] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [showInvite, setShowInvite] = useState(false)

  const handleTaskDrop = (taskId: number, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    )
  }

  const handleTaskUpdate = async (taskId: number, data: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, ...data } : t))
    )
  }

  return (
    <div className="relative min-h-full">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-nebula-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[250px] bg-aurora-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-8 space-y-6">
        {/* Back + Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-1.5 text-sm text-graphite-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-nebula-500/10 border border-nebula-500/20 shrink-0">
                <span className="text-lg font-bold text-nebula-400">{mockProject.key}</span>
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">{mockProject.name}</h1>
                <p className="mt-1 text-sm text-graphite-400 line-clamp-1">{mockProject.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowInvite(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-aurora-300 bg-aurora-500/10 border border-aurora-500/20 rounded-2xl hover:bg-aurora-500/20 transition-all"
              >
                <UserPlus className="w-4 h-4" />
                Invite
              </button>
              <button
                onClick={() => setShowEdit(true)}
                className="p-2.5 rounded-2xl text-graphite-400 hover:text-white hover:bg-white/[0.06] transition-all"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowDelete(true)}
                className="p-2.5 rounded-2xl text-graphite-400 hover:text-magma-400 hover:bg-magma-500/10 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-graphite-500">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              Due {mockProject.due_date ? new Date(mockProject.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'No date'}
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              {mockProject.member_count} members
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-white/[0.06]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-4 py-2.5 text-sm font-medium border-b-2 transition-all',
                activeTab === tab.id
                  ? 'text-nebula-300 border-nebula-400'
                  : 'text-graphite-500 border-transparent hover:text-graphite-300'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Board tab */}
        {activeTab === 'board' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-[calc(100vh-340px)] min-h-[500px]"
          >
            <KanbanBoard
              tasks={tasks}
              onTaskDrop={handleTaskDrop}
              onTaskUpdate={handleTaskUpdate}
            />
          </motion.div>
        )}

        {/* Members tab */}
        {activeTab === 'members' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl space-y-3"
          >
            {members.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all"
              >
                <div className="relative shrink-0">
                  <Avatar className="w-10 h-10 ring-2 ring-white/[0.06]">
                    <AvatarFallback className="text-xs font-bold" style={{ backgroundColor: `${m.color}20`, color: m.color }}>
                      {m.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className={cn('absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-midnight-950', statusColors[m.status])} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">{m.name}</p>
                  <p className="text-xs text-graphite-500">{m.role}</p>
                </div>
                <span className="text-xs text-graphite-500 capitalize">{m.status}</span>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Settings tab */}
        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg space-y-4"
          >
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04] space-y-4">
              <h3 className="text-sm font-semibold text-white">Project Settings</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-graphite-400">Project Key</span>
                  <span className="text-sm font-mono font-medium text-white">{mockProject.key}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-graphite-400">Status</span>
                  <span className="text-sm font-medium text-aurora-400 capitalize">{mockProject.status}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-graphite-400">Priority</span>
                  <span className="text-sm font-medium text-magma-400 capitalize">{mockProject.priority}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-graphite-400">Created</span>
                  <span className="text-sm text-graphite-300">{new Date(mockProject.start_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
            </div>

            {/* Danger zone */}
            <div className="p-5 rounded-2xl bg-magma-500/5 border border-magma-500/10 space-y-3">
              <h3 className="text-sm font-semibold text-magma-400">Danger Zone</h3>
              <p className="text-xs text-graphite-500">Permanently delete this project and all associated data.</p>
              <button
                onClick={() => setShowDelete(true)}
                className="px-4 py-2 text-sm font-medium text-magma-300 bg-magma-500/10 border border-magma-500/20 rounded-2xl hover:bg-magma-500/20 transition-all"
              >
                Delete Project
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Modals */}
      <ProjectCreateModal
        open={showEdit}
        onClose={() => setShowEdit(false)}
        editProject={mockProject}
      />
      <ProjectDeleteDialog
        open={showDelete}
        onClose={() => setShowDelete(false)}
        projectId={mockProject.id}
        projectName={mockProject.name}
      />
      <InviteMemberModal
        open={showInvite}
        onClose={() => setShowInvite(false)}
        projectId={mockProject.id}
      />
    </div>
  )
}
