import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Calendar, Users, Layers, MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
  index?: number
}

const statusConfig: Record<string, { label: string; color: string; dot: string }> = {
  active: { label: 'Active', color: 'bg-aurora-400', dot: 'bg-aurora-400 shadow-[0_0_6px_#06d6a080]' },
  planning: { label: 'Planning', color: 'bg-solar-400', dot: 'bg-solar-400 shadow-[0_0_6px_#f59e0b80]' },
  'on-hold': { label: 'On Hold', color: 'bg-magma-400', dot: 'bg-magma-400 shadow-[0_0_6px_#f43f5e80]' },
  archived: { label: 'Archived', color: 'bg-graphite-500', dot: 'bg-graphite-500' },
  completed: { label: 'Completed', color: 'bg-nebula-400', dot: 'bg-nebula-400 shadow-[0_0_6px_#7c5cbf80]' },
}

const priorityColors = {
  low: 'border-aurora-500/30 bg-aurora-500/10 text-aurora-400',
  medium: 'border-solar-500/30 bg-solar-500/10 text-solar-400',
  high: 'border-magma-500/30 bg-magma-500/10 text-magma-400',
  urgent: 'border-magma-400/30 bg-magma-400/10 text-magma-300',
}

function formatDate(date: string | null) {
  if (!date) return null
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(date))
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const navigate = useNavigate()
  const s = statusConfig[project.status]
  const progress = Math.min(Math.round((project.task_count / 20) * 100), 100)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={() => navigate(`/projects/${project.id}`)}
      className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.04] bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-[24px] p-5"
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-nebula-500/20" />
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-nebula-500/[0.04] to-transparent" />
      </div>

      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-nebula-500/10 border border-nebula-500/20 shrink-0">
              <span className="text-sm font-bold text-nebula-400">{project.key}</span>
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-white truncate group-hover:text-nebula-300 transition-colors">
                {project.name}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={cn('w-1.5 h-1.5 rounded-full', s.dot)} />
                <span className="text-xs text-graphite-500">{s.label}</span>
              </div>
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation() }}
            className="shrink-0 p-1.5 rounded-xl text-graphite-500 hover:text-white hover:bg-white/[0.06] transition-all"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Description */}
        {project.description && (
          <p className="text-sm text-graphite-400 line-clamp-2 leading-relaxed">{project.description}</p>
        )}

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-graphite-500">Progress</span>
            <span className="text-xs font-medium text-graphite-400">{progress}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-nebula-500/60 to-nebula-400"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-graphite-500">
              <Users className="w-3.5 h-3.5" />
              <span className="text-xs">{project.member_count}</span>
            </div>
            <div className="flex items-center gap-1.5 text-graphite-500">
              <Layers className="w-3.5 h-3.5" />
              <span className="text-xs">{project.task_count}</span>
            </div>
            {project.due_date && (
              <div className="flex items-center gap-1.5 text-graphite-500">
                <Calendar className="w-3.5 h-3.5" />
                <span className="text-xs">{formatDate(project.due_date)}</span>
              </div>
            )}
          </div>
          <span className={cn(
            'text-[10px] font-medium px-2 py-0.5 rounded-full border capitalize',
            priorityColors[project.priority],
          )}>
            {project.priority}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
