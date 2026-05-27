import { motion } from 'framer-motion'
import { DashboardWidget } from './DashboardWidget'
import { cn } from '@/lib/utils'

interface Deadline {
  task: string
  project: string
  due: string
  priority: 'high' | 'medium' | 'low'
  assignee: string
}

const deadlines: Deadline[] = [
  { task: 'API Integration', project: 'Backend Core', due: 'Today, 6:00 PM', priority: 'high', assignee: 'AC' },
  { task: 'User Dashboard Redesign', project: 'Frontend Revamp', due: 'Tomorrow, 5:00 PM', priority: 'medium', assignee: 'SK' },
  { task: 'Database Migration', project: 'Infra', due: 'Jun 25, 12:00 PM', priority: 'high', assignee: 'JP' },
  { task: 'Mobile App Wireframes', project: 'Mobile v2', due: 'Jun 27, 3:00 PM', priority: 'low', assignee: 'EZ' },
  { task: 'Load Testing Reports', project: 'QA Pipeline', due: 'Jun 28, 10:00 AM', priority: 'medium', assignee: 'ML' },
]

const priorityConfig = {
  high: { bar: 'bg-magma-500', text: 'text-magma-400', bg: 'bg-magma-500/10', border: 'border-magma-500/20', badge: 'bg-magma-500/10 text-magma-400 border-magma-500/20', indicator: 'bg-magma-400' },
  medium: { bar: 'bg-solar-500', text: 'text-solar-400', bg: 'bg-solar-500/10', border: 'border-solar-500/20', badge: 'bg-solar-500/10 text-solar-400 border-solar-500/20', indicator: 'bg-solar-400' },
  low: { bar: 'bg-emerald-500', text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', indicator: 'bg-emerald-400' },
}

function TimeUrgency({ due }: { due: string }) {
  const isUrgent = due.startsWith('Today')
  const isSoon = due.startsWith('Tomorrow')
  return (
    <div className="flex items-center gap-1.5">
      {isUrgent && (
        <span className="w-1.5 h-1.5 rounded-full bg-magma-400 animate-ping" style={{ animationDuration: '1.5s' }} />
      )}
      <span className={cn(
        'text-[11px]',
        isUrgent ? 'text-magma-400 font-medium' : 'text-graphite-500',
      )}>
        {due}
      </span>
    </div>
  )
}

function TimelineBar({ priority }: { priority: Deadline['priority'] }) {
  const widths = { high: 'w-full', medium: 'w-2/3', low: 'w-1/3' }
  const config = priorityConfig[priority]
  return (
    <div className="w-8 h-[2px] rounded-full bg-white/[0.04] overflow-hidden shrink-0">
      <div className={cn('h-full rounded-full', config.bar, widths[priority])} />
    </div>
  )
}

export function UpcomingDeadlines() {
  return (
    <DashboardWidget
      title="Deadline Radar"
      subtitle="5 tasks approaching due dates"
      accent="amber"
      className="flex flex-col"
    >
      <div className="space-y-1">
        {deadlines.map((d, i) => {
          const config = priorityConfig[d.priority]
          return (
            <motion.div
              key={d.task}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className="group flex items-center gap-3 p-3 rounded-xl transition-colors duration-200 hover:bg-white/[0.02]"
            >
              {/* Priority indicator bar */}
              <div className={cn(
                'w-1 h-9 rounded-full shrink-0',
                config.indicator,
                d.priority === 'high' && 'shadow-[0_0_6px_#F43F5E60]',
              )} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-white truncate">{d.task}</p>
                  <span className={cn(
                    'text-[10px] font-medium px-1.5 py-0.5 rounded-md border',
                    config.badge,
                  )}>
                    {d.priority}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-graphite-500">{d.project}</span>
                  <span className="text-graphite-600">·</span>
                  <TimeUrgency due={d.due} />
                </div>
              </div>

              {/* Assignee + timeline */}
              <div className="flex items-center gap-2.5 shrink-0">
                <TimelineBar priority={d.priority} />
                <div
                  className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold',
                    'border border-white/[0.06] ring-2 ring-white/[0.03]',
                  )}
                  style={{
                    backgroundColor: `${config.bar}20`,
                    color: d.priority === 'high' ? '#F43F5E' : d.priority === 'medium' ? '#F59E0B' : '#22C55E',
                  }}
                >
                  {d.assignee}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Summary bar */}
      <div className="mt-3 pt-3 border-t border-white/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {deadlines.slice(0, 3).map((d, i) => (
              <div
                key={i}
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold',
                  'border border-midnight-950',
                )}
                style={{
                  backgroundColor: d.priority === 'high' ? '#F43F5E30' : d.priority === 'medium' ? '#F59E0B30' : '#22C55E30',
                  color: d.priority === 'high' ? '#F43F5E' : d.priority === 'medium' ? '#F59E0B' : '#22C55E',
                }}
              >
                {d.assignee}
              </div>
            ))}
            <div className="w-6 h-6 rounded-full bg-white/[0.04] border border-midnight-950 flex items-center justify-center text-[9px] font-medium text-graphite-500">
              +2
            </div>
          </div>
          <span className="text-[11px] text-graphite-500">assigned</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-magma-400" />
          <span className="text-[11px] text-graphite-500">1 urgent</span>
        </div>
      </div>
    </DashboardWidget>
  )
}
