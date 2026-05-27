import { motion } from 'framer-motion'
import { DashboardWidget } from './DashboardWidget'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

interface Member {
  name: string
  role: string
  status: 'online' | 'away' | 'busy' | 'offline'
  initials: string
  accent: string
}

const members: Member[] = [
  { name: 'Alex Chen', role: 'Lead Developer', status: 'online', initials: 'AC', accent: '#00D9FF' },
  { name: 'Sarah Kim', role: 'UI/UX Designer', status: 'online', initials: 'SK', accent: '#22C55E' },
  { name: 'Marcus Lee', role: 'Frontend Engineer', status: 'away', initials: 'ML', accent: '#F59E0B' },
  { name: 'Emily Zhao', role: 'Backend Engineer', status: 'online', initials: 'EZ', accent: '#F43F5E' },
  { name: 'James Park', role: 'DevOps', status: 'busy', initials: 'JP', accent: '#7C5CBF' },
  { name: 'Priya Patel', role: 'Product Manager', status: 'away', initials: 'PP', accent: '#00D9FF' },
  { name: 'David Kim', role: 'Data Analyst', status: 'online', initials: 'DK', accent: '#22C55E' },
]

const statusConfig = {
  online: { dot: 'bg-emerald-400', pulse: 'shadow-[0_0_8px_#22C55E80]' },
  away: { dot: 'bg-solar-400', pulse: 'shadow-[0_0_8px_#F59E0B80]' },
  busy: { dot: 'bg-magma-400', pulse: 'shadow-[0_0_8px_#F43F5E80]' },
  offline: { dot: 'bg-graphite-600', pulse: '' },
}

export function TeamMembers() {
  return (
    <DashboardWidget
      title="Flight Crew"
      subtitle="7 team members online"
      accent="emerald"
      action={
        <button className="text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors">
          View All
        </button>
      }
    >
      <div className="space-y-1">
        {/* Constellation visual — decorative connecting lines */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.04]"
          viewBox="0 0 400 350"
          preserveAspectRatio="none"
        >
          {members.slice(0, -1).map((_, i) => (
            <line
              key={i}
              x1={`${15 + (i % 2) * 70}%`}
              y1={`${12 + i * 12}%`}
              x2={`${25 + ((i + 1) % 2) * 70}%`}
              y2={`${12 + (i + 1) * 12}%`}
              stroke="white"
              strokeWidth="0.3"
              opacity="0.2"
            />
          ))}
        </svg>

        {members.map((m, i) => {
          const status = statusConfig[m.status]
          return (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group relative flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200 hover:bg-white/[0.02] cursor-pointer"
            >
              {/* Orbit accent — hover reveal */}
              <div
                className={cn(
                  'pointer-events-none absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500',
                  'bg-gradient-to-r from-transparent via-white/[0.02] to-transparent',
                )}
              />

              <div className="relative shrink-0">
                <Avatar className="w-9 h-9 ring-2 ring-white/[0.06]">
                  <AvatarFallback
                    className="text-xs font-semibold bg-white/[0.04]"
                    style={{ color: m.accent }}
                  >
                    {m.initials}
                  </AvatarFallback>
                </Avatar>
                {/* Status with pulse */}
                <span className={cn(
                  'absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-midnight-950',
                  status.dot,
                  status.pulse,
                )}>
                  {m.status === 'online' && (
                    <span className={cn(
                      'absolute -inset-1 rounded-full animate-ping opacity-30',
                      status.dot,
                    )} style={{ animationDuration: '2.5s' }} />
                  )}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">{m.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className={cn(
                    'w-1 h-1 rounded-full',
                    status.dot,
                  )} />
                  <p className="text-xs text-graphite-500 capitalize">{m.status}</p>
                  <span className="text-graphite-600">·</span>
                  <p className="text-xs text-graphite-500">{m.role}</p>
                </div>
              </div>

              {/* Signal indicator */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {[1, 2, 3].map((bar) => (
                  <div
                    key={bar}
                    className={cn(
                      'w-[2px] rounded-full transition-all duration-300',
                      m.status === 'online' ? 'bg-emerald-400/60' : 'bg-graphite-600',
                    )}
                    style={{
                      height: `${4 + bar * 3}px`,
                      animation: m.status === 'online' ? `pulse-soft 1.5s ${bar * 0.2}s infinite` : 'none',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </DashboardWidget>
  )
}
