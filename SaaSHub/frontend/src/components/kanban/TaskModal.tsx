import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, MessageSquare, History, Send, User, Tag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import type { Task, TaskStatus, TaskPriority } from '@/types'

interface TaskModalProps {
  task: Task
  onClose: () => void
  onUpdate: (taskId: number, data: Partial<Task>) => Promise<void>
}

const statusOptions: { value: TaskStatus; label: string; color: string }[] = [
  { value: 'backlog', label: 'Backlog', color: 'bg-graphite-400' },
  { value: 'todo', label: 'To Do', color: 'bg-nebula-400' },
  { value: 'in_progress', label: 'In Progress', color: 'bg-aurora-400' },
  { value: 'in_review', label: 'In Review', color: 'bg-solar-400' },
  { value: 'done', label: 'Done', color: 'bg-cyber-400' },
]

const priorityOptions: { value: TaskPriority; label: string; color: string }[] = [
  { value: 'none', label: 'None', color: '' },
  { value: 'low', label: 'Low', color: 'text-aurora-400 bg-aurora-500/10 border-aurora-500/20' },
  { value: 'medium', label: 'Medium', color: 'text-solar-400 bg-solar-500/10 border-solar-500/20' },
  { value: 'high', label: 'High', color: 'text-magma-400 bg-magma-500/10 border-magma-500/20' },
  { value: 'urgent', label: 'Urgent', color: 'text-magma-300 bg-magma-400/10 border-magma-400/20' },
]

const mockComments = [
  { id: 1, author: 'Alex Chen', initials: 'AC', content: 'I think we should prioritize the API authentication flow here. The current implementation is working but needs better error handling.', time: '2 hours ago', color: '#7c5cbf' },
  { id: 2, author: 'Sarah Kim', initials: 'SK', content: 'Agreed. I can take a look at the error handling part. Let me know if there are specific edge cases we need to cover.', time: '1 hour ago', color: '#06d6a0' },
]

const mockActivities = [
  { id: 1, user: 'Marcus Lee', action: 'moved task from To Do to In Progress', time: '3 hours ago' },
  { id: 2, user: 'Alex Chen', action: 'updated the priority to High', time: '4 hours ago' },
  { id: 3, user: 'Emily Zhao', action: 'added a comment', time: '5 hours ago' },
  { id: 4, user: 'Alex Chen', action: 'created this task', time: '1 day ago' },
]

const typeConfig: Record<string, { label: string; color: string }> = {
  feature: { label: 'Feature', color: 'text-nebula-400 bg-nebula-500/10 border-nebula-500/20' },
  bug: { label: 'Bug', color: 'text-magma-400 bg-magma-500/10 border-magma-500/20' },
  improvement: { label: 'Improvement', color: 'text-aurora-400 bg-aurora-500/10 border-aurora-500/20' },
  task: { label: 'Task', color: 'text-cyber-400 bg-cyber-500/10 border-cyber-500/20' },
  epic: { label: 'Epic', color: 'text-solar-400 bg-solar-500/10 border-solar-500/20' },
}

export function TaskModal({ task, onClose, onUpdate }: TaskModalProps) {
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description || '')
  const [status, setStatus] = useState(task.status)
  const [priority, setPriority] = useState(task.priority)
  const [newComment, setNewComment] = useState('')
  const [activeTab, setActiveTab] = useState<'comments' | 'activity'>('comments')

  const handleSave = async () => {
    await onUpdate(task.id, { title, description, status, priority })
    onClose()
  }

  const handleAddComment = () => {
    if (!newComment.trim()) return
    setNewComment('')
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-12 overflow-y-auto"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-midnight-950/70 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 30 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-midnight-900 to-midnight-950 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Ambient glow */}
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-48 bg-nebula-500/8 rounded-full blur-[100px]" />

          <div className="relative z-10 max-h-[85vh] overflow-y-auto scrollbar-thin">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-xl text-graphite-500 hover:text-white hover:bg-white/[0.06] transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 lg:p-8 space-y-6">
              {/* Title */}
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xl lg:text-2xl font-bold text-white bg-transparent border-none outline-none placeholder:text-graphite-600 pr-10"
                placeholder="Task title"
              />

              {/* Meta grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Status */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-graphite-500">Status</label>
                  <div className="flex flex-wrap gap-1.5">
                    {statusOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setStatus(opt.value)}
                        className={cn(
                          'text-xs font-medium px-2.5 py-1.5 rounded-full border transition-all',
                          status === opt.value
                            ? 'border-nebula-500/30 bg-nebula-500/10 text-nebula-300'
                            : 'border-white/[0.06] text-graphite-500 hover:text-white hover:bg-white/[0.04]'
                        )}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className={cn('w-1.5 h-1.5 rounded-full', opt.color)} />
                          {opt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Priority */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-graphite-500">Priority</label>
                  <div className="flex flex-wrap gap-1.5">
                    {priorityOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setPriority(opt.value)}
                        className={cn(
                          'text-xs font-medium px-2.5 py-1.5 rounded-full border transition-all',
                          priority === opt.value
                            ? opt.color || 'border-white/[0.15] bg-white/[0.04] text-white'
                            : 'border-white/[0.06] text-graphite-500 hover:text-white hover:bg-white/[0.04]'
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-graphite-500">Type</label>
                  <div className="flex items-center gap-2">
                    <span className={cn('text-xs font-medium px-2.5 py-1.5 rounded-full border', typeConfig[task.type]?.color || 'text-graphite-400 border-white/[0.06] bg-white/[0.04]')}>
                      {typeConfig[task.type]?.label || task.type}
                    </span>
                  </div>
                </div>

                {/* Due Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-graphite-500">Due Date</label>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-graphite-500" />
                    <span className="text-sm text-graphite-300">
                      {task.due_date ? new Date(task.due_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'No due date'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Assignee */}
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-graphite-500" />
                {task.assignee ? (
                  <div className="flex items-center gap-2">
                    <Avatar className="w-7 h-7 ring-2 ring-white/[0.06]">
                      <AvatarFallback className="text-[10px] font-bold bg-white/[0.04] text-graphite-400">
                        {task.assignee.display_name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || task.assignee.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-graphite-300">{task.assignee.display_name || task.assignee.username}</span>
                  </div>
                ) : (
                  <span className="text-sm text-graphite-500">Unassigned</span>
                )}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-graphite-500">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full text-sm text-graphite-300 bg-white/[0.04] border border-white/[0.08] rounded-2xl p-3.5 outline-none resize-none placeholder:text-graphite-600 focus:border-nebula-500/30 transition-colors"
                  placeholder="Add a description..."
                />
              </div>

              {/* Tabs: Comments / Activity */}
              <div>
                <div className="flex items-center gap-1 mb-4 border-b border-white/[0.06]">
                  <button
                    onClick={() => setActiveTab('comments')}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all',
                      activeTab === 'comments'
                        ? 'text-nebula-300 border-nebula-400'
                        : 'text-graphite-500 border-transparent hover:text-graphite-300'
                    )}
                  >
                    <MessageSquare className="w-4 h-4" />
                    Comments
                  </button>
                  <button
                    onClick={() => setActiveTab('activity')}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all',
                      activeTab === 'activity'
                        ? 'text-nebula-300 border-nebula-400'
                        : 'text-graphite-500 border-transparent hover:text-graphite-300'
                    )}
                  >
                    <History className="w-4 h-4" />
                    Activity
                  </button>
                </div>

                {/* Comments tab */}
                {activeTab === 'comments' && (
                  <div className="space-y-4">
                    {/* Comment input */}
                    <div className="flex items-start gap-3">
                      <Avatar className="w-8 h-8 ring-2 ring-white/[0.06] shrink-0">
                        <AvatarFallback className="text-[10px] font-bold bg-nebula-500/10 text-nebula-400">ME</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 flex items-center gap-2">
                        <Input
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Write a comment..."
                          className="flex-1 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-graphite-600 text-sm"
                          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleAddComment()}
                        />
                        <button
                          onClick={handleAddComment}
                          disabled={!newComment.trim()}
                          className="p-2 rounded-xl bg-nebula-500/20 border border-nebula-500/30 text-nebula-300 hover:bg-nebula-500/30 disabled:opacity-30 transition-all shrink-0"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Existing comments */}
                    <div className="space-y-3">
                      {mockComments.map((c) => (
                        <motion.div
                          key={c.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-start gap-3 p-3 rounded-2xl bg-white/[0.02]"
                        >
                          <Avatar className="w-8 h-8 ring-2 ring-white/[0.06] shrink-0">
                            <AvatarFallback className="text-[10px] font-bold" style={{ backgroundColor: `${c.color}20`, color: c.color }}>
                              {c.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-white">{c.author}</span>
                              <span className="text-xs text-graphite-500">{c.time}</span>
                            </div>
                            <p className="text-sm text-graphite-400 leading-relaxed">{c.content}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Activity tab */}
                {activeTab === 'activity' && (
                  <div className="space-y-0">
                    {mockActivities.map((a, i) => (
                      <motion.div
                        key={a.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="relative flex items-start gap-3 pb-4"
                      >
                        {/* Timeline line */}
                        {i < mockActivities.length - 1 && (
                          <div className="absolute left-3 top-8 bottom-0 w-px bg-white/[0.06]" />
                        )}
                        {/* Dot */}
                        <div className="w-6 h-6 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 mt-0.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-graphite-500" />
                        </div>
                        <div className="flex-1 min-w-0 pt-0.5">
                          <p className="text-sm text-graphite-400">
                            <span className="font-medium text-white">{a.user}</span>{' '}
                            {a.action}
                          </p>
                          <span className="text-xs text-graphite-600 mt-0.5 block">{a.time}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer actions */}
            <div className="sticky bottom-0 border-t border-white/[0.06] bg-midnight-950/80 backdrop-blur-xl px-6 lg:px-8 py-4 flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-graphite-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-5 py-2 text-sm font-medium text-white bg-nebula-500/20 border border-nebula-500/30 rounded-2xl hover:bg-nebula-500/30 transition-all"
              >
                Save Changes
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
