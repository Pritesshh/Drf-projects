import { useState } from 'react'
import { motion } from 'framer-motion'
import { KanbanColumn } from './KanbanColumn'
import { TaskModal } from './TaskModal'
import type { Task, TaskStatus } from '@/types'

interface KanbanBoardProps {
  tasks: Task[]
  onTaskDrop: (taskId: number, newStatus: TaskStatus) => void
  onTaskUpdate: (taskId: number, data: Partial<Task>) => Promise<void>
}

interface ColumnConfig {
  id: TaskStatus
  title: string
  color: string
}

const columns: ColumnConfig[] = [
  { id: 'backlog', title: 'Backlog', color: 'bg-graphite-400' },
  { id: 'todo', title: 'To Do', color: 'bg-nebula-400' },
  { id: 'in_progress', title: 'In Progress', color: 'bg-aurora-400' },
  { id: 'in_review', title: 'In Review', color: 'bg-solar-400' },
  { id: 'done', title: 'Done', color: 'bg-cyber-400' },
]

export function KanbanBoard({ tasks, onTaskDrop, onTaskUpdate }: KanbanBoardProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const getColumnTasks = (status: TaskStatus) =>
    tasks.filter((t) => t.status === status).sort((a, b) => a.order - b.order)

  const handleDrop = (taskId: number, newStatus: TaskStatus) => {
    onTaskDrop(taskId, newStatus)
  }

  const handleTaskUpdate = async (taskId: number, data: Partial<Task>) => {
    await onTaskUpdate(taskId, data)
  }

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin h-full">
        {columns.map((col, i) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <KanbanColumn
              title={col.title}
              status={col.id}
              tasks={getColumnTasks(col.id)}
              count={getColumnTasks(col.id).length}
              color={col.color}
              onTaskOpen={setSelectedTask}
              onDrop={handleDrop}
            />
          </motion.div>
        ))}
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={handleTaskUpdate}
        />
      )}
    </>
  )
}
