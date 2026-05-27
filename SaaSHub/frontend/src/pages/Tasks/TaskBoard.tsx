import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Plus, Filter, MoreHorizontal, Calendar, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useTaskStore } from '@/store/taskStore'
import { cn, formatRelativeTime, getInitials } from '@/lib/utils'
import type { Task, TaskStatus } from '@/types'

const columns: { id: TaskStatus; title: string }[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'todo', title: 'Todo' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'in_review', title: 'In Review' },
  { id: 'done', title: 'Done' },
]

const colColors: Record<string, string> = {
  backlog: 'bg-graphite-500', todo: 'bg-cyber-400', in_progress: 'bg-solar-400',
  in_review: 'bg-nebula-400', done: 'bg-aurora-400',
}

const priorityBadge: Record<string, 'default' | 'secondary' | 'danger' | 'success' | 'warning'> = {
  none: 'secondary', low: 'default', medium: 'warning', high: 'danger', urgent: 'danger',
}

function TaskCard({ task }: { task: Task }) {
  const navigate = useNavigate()
  return (
    <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
      onClick={() => navigate(`/tasks/${task.id}`)}
      className="rounded-2xl border border-graphite-800/40 bg-graphite-900/60 p-4 cursor-pointer hover:bg-graphite-900/80 hover:border-graphite-700/50 transition-all duration-200 group space-y-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant={priorityBadge[task.priority] || 'secondary'} className="text-[10px]">{task.priority}</Badge>
          <Badge variant="secondary" className="text-[10px]">{task.type}</Badge>
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity"><MoreHorizontal className="w-4 h-4 text-graphite-400" /></button>
      </div>
      <h4 className="text-sm font-medium text-white group-hover:text-nebula-300 transition-colors line-clamp-2">{task.title}</h4>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-graphite-500">
          {task.due_date && <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatRelativeTime(task.due_date)}</span>}
          {task.comment_count ? <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{task.comment_count}</span> : null}
        </div>
        {task.assignee ? (
          <Avatar className="w-6 h-6 rounded-lg"><AvatarFallback className="text-[8px]">{getInitials(task.assignee.display_name)}</AvatarFallback></Avatar>
        ) : (
          <div className="w-6 h-6 rounded-lg bg-graphite-800/60 border border-graphite-700/50" />
        )}
      </div>
    </motion.div>
  )
}

export default function TaskBoard() {
  const { tasks, isLoading, fetchTasks } = useTaskStore()
  useEffect(() => { fetchTasks() }, [])

  const grouped = columns.reduce((acc, col) => {
    acc[col.id] = tasks.filter((t) => t.status === col.id)
    return acc
  }, {} as Record<string, Task[]>)

  return (
    <div className="space-y-6 animate-reveal-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">Tasks</h1>
          <p className="text-graphite-400 mt-1">Manage and track your team's work</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" className="gap-2"><Filter className="w-4 h-4" />Filter</Button>
          <Button size="sm" className="gap-2"><Plus className="w-4 h-4" />New Task</Button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ minHeight: '60vh' }}>
        {columns.map((col) => {
          const colTasks = grouped[col.id] || []
          return (
            <div key={col.id} className="flex-shrink-0 w-72">
              <div className="flex items-center gap-2 mb-4 px-1">
                <span className={cn('w-2 h-2 rounded-full', colColors[col.id])} />
                <h3 className="text-sm font-medium text-graphite-200">{col.title}</h3>
                <span className="text-xs text-graphite-500 ml-auto">{colTasks.length}</span>
              </div>
              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {colTasks.map((task) => <TaskCard key={task.id} task={task} />)}
                </AnimatePresence>
                {colTasks.length === 0 && !isLoading && (
                  <div className="rounded-2xl border border-graphite-800/30 bg-graphite-900/40 p-6 text-center">
                    <p className="text-xs text-graphite-500">No tasks</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
