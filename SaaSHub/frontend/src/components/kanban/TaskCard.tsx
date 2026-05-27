import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MessageSquare, Paperclip, AlignLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import type { Task, TaskPriority, TaskStatus } from '@/types'

interface TaskCardProps {
  task: Task
  onOpen: (task: Task) => void
  index?: number
}

const priorityConfig: Record<TaskPriority, { label: string; color: string; bar: string }> = {
  urgent: { label: 'Urgent', color: 'text-magma-300 bg-magma-500/10 border-magma-500/20', bar: 'bg-magma-400' },
  high: { label: 'High', color: 'text-magma-400 bg-magma-500/10 border-magma-500/20', bar: 'bg-magma-400' },
  medium: { label: 'Medium', color: 'text-solar-400 bg-solar-500/10 border-solar-500/20', bar: 'bg-solar-400' },
  low: { label: 'Low', color: 'text-aurora-400 bg-aurora-500/10 border-aurora-500/20', bar: 'bg-aurora-400' },
  none: { label: '', color: '', bar: '' },
}

const typeConfig: Record<string, { label: string; color: string }> = {
  feature: { label: 'Feature', color: 'text-nebula-400 bg-nebula-500/10 border-nebula-500/20' },
  bug: { label: 'Bug', color: 'text-magma-400 bg-magma-500/10 border-magma-500/20' },
  improvement: { label: 'Improvement', color: 'text-aurora-400 bg-aurora-500/10 border-aurora-500/20' },
  task: { label: 'Task', color: 'text-cyber-400 bg-cyber-500/10 border-cyber-500/20' },
  epic: { label: 'Epic', color: 'text-solar-400 bg-solar-500/10 border-solar-500/20' },
}

function formatDate(date: string | null) {
  if (!date) return null
  const d = new Date(date)
  const now = new Date()
  const diff = d.getTime() - now.getTime()
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
  if (days < 0) return { text: `${Math.abs(days)}d overdue`, urgent: true }
  if (days === 0) return { text: 'Today', urgent: true }
  if (days === 1) return { text: 'Tomorrow', urgent: false }
  return { text: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), urgent: false }
}

export function TaskCard({ task, onOpen, index = 0 }: TaskCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const due = task.due_date ? formatDate(task.due_date) : null
  const priority = priorityConfig[task.priority]
  const type = typeConfig[task.type] || typeConfig.task

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      layout
      draggable
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      onClick={() => onOpen(task)}
      className={cn(
        'group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.04] bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-[12px] p-3.5 transition-all duration-200',
        'hover:border-nebula-500/20 hover:shadow-[0_0_20px_-4px_rgba(124,92,191,0.15)]',
        isDragging && 'opacity-50 scale-95 rotate-2 shadow-2xl',
      )}
    >
      {/* Priority bar */}
      {priority.bar && <div className={cn('absolute top-0 left-0 w-1 h-full rounded-l-2xl', priority.bar)} />}

      <div className="relative z-10 space-y-2.5">
        {/* Type badge + Priority */}
        <div className="flex items-center gap-2">
          <span className={cn('text-[10px] font-medium px-1.5 py-0.5 rounded-full border', type.color)}>
            {type.label}
          </span>
          {task.priority !== 'none' && (
            <span className={cn('text-[10px] font-medium px-1.5 py-0.5 rounded-full border', priority.color)}>
              {priority.label}
            </span>
          )}
        </div>

        {/* Title */}
        <h4 className="text-sm font-medium text-white leading-snug group-hover:text-nebula-300 transition-colors line-clamp-2">
          {task.title}
        </h4>

        {/* Description preview */}
        {task.description && (
          <p className="text-xs text-graphite-500 line-clamp-1 flex items-center gap-1">
            <AlignLeft className="w-3 h-3 shrink-0" />
            {task.description}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            {/* Due date */}
            {due && (
              <span className={cn(
                'flex items-center gap-1 text-[11px] font-medium',
                due.urgent ? 'text-magma-400' : 'text-graphite-500',
              )}>
                <Calendar className="w-3 h-3" />
                {due.text}
              </span>
            )}
            {/* Comments count */}
            {task.comment_count !== undefined && task.comment_count > 0 && (
              <span className="flex items-center gap-1 text-[11px] text-graphite-500">
                <MessageSquare className="w-3 h-3" />
                {task.comment_count}
              </span>
            )}
            {/* Attachments */}
            {task.labels && task.labels.length > 0 && (
              <span className="flex items-center gap-1 text-[11px] text-graphite-500">
                <Paperclip className="w-3 h-3" />
                {task.labels.length}
              </span>
            )}
          </div>

          {/* Assignee */}
          {task.assignee && (
            <Avatar className="w-6 h-6 ring-2 ring-white/[0.06]">
              <AvatarFallback className="text-[9px] font-bold bg-white/[0.04] text-graphite-400">
                {task.assignee.display_name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || task.assignee.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          )}
        </div>
      </div>
    </motion.div>
  )
}
