import { motion } from 'framer-motion'
import { DashboardWidget } from './DashboardWidget'
import { cn } from '@/lib/utils'

interface Project {
  name: string
  status: 'active' | 'planning' | 'on-hold'
  progress: number
  accent: string
  members: number
  initials: string
}

const projects: Project[] = [
  { name: 'Backend Core', status: 'active', progress: 85, accent: '#00D9FF', members: 4, initials: 'BC' },
  { name: 'Frontend Revamp', status: 'active', progress: 62, accent: '#22C55E', members: 3, initials: 'FR' },
  { name: 'Mobile App v2', status: 'planning', progress: 20, accent: '#F59E0B', members: 2, initials: 'MA' },
  { name: 'QA Pipeline', status: 'active', progress: 45, accent: '#7C5CBF', members: 3, initials: 'QP' },
  { name: 'Infra Migration', status: 'on-hold', progress: 78, accent: '#F43F5E', members: 2, initials: 'IM' },
]

const statusConfig = {
  active: { label: 'Active', dot: 'bg-emerald-400', pulse: 'shadow-[0_0_6px_#22C55E80]' },
  planning: { label: 'Planning', dot: 'bg-solar-400', pulse: 'shadow-[0_0_6px_#F59E0B80]' },
  'on-hold': { label: 'On Hold', dot: 'bg-magma-400', pulse: 'shadow-[0_0_6px_#F43F5E80]' },
}

function ProjectIcon({ initials, accent }: { initials: string; accent: string }) {
  return (
    <div
      className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
      style={{
        backgroundColor: `${accent}15`,
        color: accent,
        boxShadow: `inset 0 0 0 1px ${accent}20`,
      }}
    >
      {initials}
    </div>
  )
}

export function ProjectOverview() {
  return (
    <DashboardWidget
      title="Project Status"
      subtitle="5 active projects tracked"
      accent="cyber"
      action={
        <button className="text-xs font-medium text-cyber-400 hover:text-cyber-300 transition-colors">
          View All
        </button>
      }
    >
      <div className="space-y-3">
        {projects.map((p, i) => {
          const status = statusConfig[p.status]
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className="group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-2">
                <ProjectIcon initials={p.initials} accent={p.accent} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white">{p.name}</span>
                    <div className="flex items-center gap-1.5">
                      <span className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        status.dot,
                        status.pulse,
                      )} />
                      <span className="text-[11px] text-graphite-500">{status.label}</span>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-1.5 flex items-center gap-3">
                    <div className="flex-1 h-1.5 rounded-full bg-white/[0.03] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: p.accent,
                          boxShadow: `0 0 8px ${p.accent}30`,
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${p.progress}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-graphite-400 font-mono w-8 text-right tabular-nums">
                      {p.progress}%
                    </span>
                  </div>
                  {/* Member count */}
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <svg className="w-3 h-3 text-graphite-500" viewBox="0 0 12 12" fill="none">
                      <circle cx="6" cy="4" r="2.5" stroke="currentColor" strokeWidth="1" />
                      <path d="M1 11C1 8.79086 2.79086 7 5 7H7C9.20914 7 11 8.79086 11 11H1Z" stroke="currentColor" strokeWidth="1" />
                    </svg>
                    <span className="text-[11px] text-graphite-500">{p.members} members</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Footer summary */}
      <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_4px_#22C55E60]" />
            <span className="text-[11px] text-graphite-500">{projects.filter(p => p.status === 'active').length} active</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-solar-400" />
            <span className="text-[11px] text-graphite-500">{projects.filter(p => p.status === 'planning').length} planning</span>
          </div>
        </div>
        <div className="text-[11px] text-graphite-500">
          <span className="font-medium text-graphite-400">Avg {Math.round(projects.reduce((a, p) => a + p.progress, 0) / projects.length)}%</span> complete
        </div>
      </div>
    </DashboardWidget>
  )
}
