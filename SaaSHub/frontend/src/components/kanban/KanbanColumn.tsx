import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TaskCard } from './TaskCard'
import type { Task, TaskStatus } from '@/types'

interface KanbanColumnProps {
  title: string
  status: TaskStatus
  tasks: Task[]
  count: number
  color: string
  onTaskOpen: (task: Task) => void
  onDrop: (taskId: number, newStatus: TaskStatus) => void
}

const columnGradients: Record<TaskStatus, string> = {
  backlog: 'from-graphite-500/10',
  todo: 'from-nebula-500/10',
  in_progress: 'from-aurora-500/10',
  in_review: 'from-solar-500/10',
  done: 'from-cyber-500/10',
  cancelled: 'from-magma-500/10',
}

export function KanbanColumn({ title, status, tasks, count, color, onTaskOpen, onDrop }: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const dragCounter = useRef(0)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current++
    if (dragCounter.current === 1) {
      setIsDragOver(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current--
    if (dragCounter.current === 0) {
      setIsDragOver(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    dragCounter.current = 0
    const taskId = e.dataTransfer.getData('text/plain')
    if (taskId) {
      onDrop(parseInt(taskId), status)
    }
  }

  return (
    <div
      className={cn(
        'flex flex-col min-w-[280px] w-[280px] shrink-0 rounded-3xl border border-white/[0.04] bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-[12px] transition-all duration-300',
        isDragOver && 'border-nebula-500/30 bg-nebula-500/[0.04] scale-[1.01]',
      )}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/[0.04]">
        <div className="flex items-center gap-2.5">
          <div className={cn('w-2 h-2 rounded-full', color)} />
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <span className="text-xs font-medium text-graphite-500 bg-white/[0.04] px-1.5 py-0.5 rounded-full">{count}</span>
        </div>
        <button className="p-1 rounded-lg text-graphite-500 hover:text-white hover:bg-white/[0.06] transition-all">
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Tasks */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {tasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-8 text-center"
            >
              <div className="w-8 h-8 rounded-xl bg-white/[0.03] flex items-center justify-center mb-2">
                <Plus className="w-4 h-4 text-graphite-600" />
              </div>
              <p className="text-xs text-graphite-600">No tasks yet</p>
            </motion.div>
          ) : (
            tasks.map((task, i) => (
              <TaskCard key={task.id} task={task} onOpen={onTaskOpen} index={i} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
