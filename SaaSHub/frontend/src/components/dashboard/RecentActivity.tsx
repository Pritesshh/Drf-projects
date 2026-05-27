import { motion } from 'framer-motion'
import { DashboardWidget } from './DashboardWidget'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

type ActivityColor = 'cyber' | 'emerald' | 'amber' | 'magma' | 'nebula'

interface Activity {
  user: string
  action: string
  target: string
  time: string
  initials: string
  color: ActivityColor
}

const activities: Activity[] = [
  { user: 'Alex Chen', action: 'completed task', target: 'API Integration', time: '2 min ago', initials: 'AC', color: 'emerald' },
  { user: 'Sarah Kim', action: 'commented on', target: 'User Dashboard Redesign', time: '8 min ago', initials: 'SK', color: 'cyber' },
  { user: 'Marcus Lee', action: 'moved task to', target: 'In Progress', time: '15 min ago', initials: 'ML', color: 'amber' },
  { user: 'Emily Zhao', action: 'created project', target: 'Mobile App v2', time: '32 min ago', initials: 'EZ', color: 'magma' },
  { user: 'James Park', action: 'updated task', target: 'Database Optimization', time: '1 hr ago', initials: 'JP', color: 'nebula' },
  { user: 'Priya Patel', action: 'assigned task', target: 'David Kim', time: '2 hr ago', initials: 'PP', color: 'emerald' },
  { user: 'David Kim', action: 'deployed build', target: 'Staging v2.1.0', time: '3 hr ago', initials: 'DK', color: 'cyber' },
]

const colorMap: Record<ActivityColor, { dot: string; line: string; badge: string }> = {
  emerald: { dot: 'bg-emerald-400 shadow-[0_0_6px_#22C55E80]', line: 'bg-emerald-500/20', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  cyber: { dot: 'bg-cyber-400 shadow-[0_0_6px_#00D9FF80]', line: 'bg-cyber-500/20', badge: 'bg-cyber-500/10 text-cyber-400 border-cyber-500/20' },
  amber: { dot: 'bg-solar-400 shadow-[0_0_6px_#F59E0B80]', line: 'bg-solar-500/20', badge: 'bg-solar-500/10 text-solar-400 border-solar-500/20' },
  magma: { dot: 'bg-magma-400 shadow-[0_0_6px_#F43F5E80]', line: 'bg-magma-500/20', badge: 'bg-magma-500/10 text-magma-400 border-magma-500/20' },
  nebula: { dot: 'bg-nebula-400 shadow-[0_0_6px_#7C5CBF80]', line: 'bg-nebula-500/20', badge: 'bg-nebula-500/10 text-nebula-400 border-nebula-500/20' },
}

function ActivityIcon({ action }: { action: string }) {
  if (action.startsWith('completed')) {
    return (
      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
        <circle cx="6" cy="6" r="5.5" stroke="currentColor" strokeWidth="1" />
        <path d="M4 6L5.5 7.5L8 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (action.startsWith('commented')) {
    return (
      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
        <path d="M1 2.5C1 1.67157 1.67157 1 2.5 1H9.5C10.3284 1 11 1.67157 11 2.5V7.5C11 8.32843 10.3284 9 9.5 9H6L3.5 11V9H2.5C1.67157 9 1 8.32843 1 7.5V2.5Z" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  }
  if (action.startsWith('created')) {
    return (
      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
        <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    )
  }
  if (action.startsWith('deployed')) {
    return (
      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
        <path d="M6 1L11 6L6 11" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 6H10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
      <path d="M6 4V6M6 8H6.005" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function RecentActivity() {
  return (
    <DashboardWidget
      title="Activity Timeline"
      subtitle="Latest actions across your workspace"
      accent="cyber"
      className="flex flex-col"
    >
      <div className="space-y-0 -mx-1">
        {activities.map((a, i) => {
          const c = colorMap[a.color]
          return (
            <motion.div
              key={`${a.user}-${a.action}-${i}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="group relative flex items-start gap-4 p-3 rounded-xl transition-colors duration-200 hover:bg-white/[0.02]"
            >
              {/* Timeline vertical line */}
              {i < activities.length - 1 && (
                <div className={cn('absolute left-[22px] top-10 w-px h-full', c.line)} />
              )}

              {/* Avatar with pulse ring — latest only */}
              <div className="relative shrink-0 mt-0.5">
                {i === 0 && (
                  <span className={cn(
                    'absolute -inset-1 rounded-full animate-ping opacity-40',
                    c.dot.replace('shadow', 'bg'),
                  )} style={{ animationDuration: '2s' }} />
                )}
                <Avatar className={cn(
                  'w-8 h-8 ring-2 ring-white/[0.06] relative',
                  i === 0 && 'ring-cyber-500/30',
                )}>
                  <AvatarFallback className={cn(
                    'text-[10px] font-semibold bg-white/[0.04]',
                    i === 0 && 'bg-cyber-500/10 text-cyber-400',
                  )}>
                    {a.initials}
                  </AvatarFallback>
                </Avatar>
                {/* Status dot */}
                <span className={cn(
                  'absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#07080d]',
                  c.dot,
                )} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pt-1">
                <p className="text-sm text-graphite-300 leading-relaxed">
                  <span className="font-medium text-white">{a.user}</span>{' '}
                  {a.action}{' '}
                  <span className="font-medium text-white/70">{a.target}</span>
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[11px] text-graphite-500">{a.time}</span>
                  <span className={cn(
                    'inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-md border',
                    c.badge,
                  )}>
                    <ActivityIcon action={a.action} />
                    {a.action.split(' ')[0]}
                  </span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </DashboardWidget>
  )
}
