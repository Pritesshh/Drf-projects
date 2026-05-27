import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TimelineEvent {
  id: number
  type: 'registration' | 'login' | 'logout' | 'project' | 'task'
  user: string
  initials: string
  action: string
  target?: string
  timestamp: string
  color: string
}

interface ActivityTimelineProps {
  events: TimelineEvent[]
  compact?: boolean
}

const typeIcons: Record<string, string> = {
  registration: '●',
  login: '→',
  logout: '←',
  project: '◆',
  task: '■',
}

export function ActivityTimeline({ events, compact }: ActivityTimelineProps) {
  return (
    <div className={cn('space-y-0', compact && 'max-h-[400px] overflow-y-auto scrollbar-thin -mx-2')}>
      {events.map((event, i) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: i * 0.02 }}
          className="relative flex items-start gap-3 pb-5 last:pb-0 pl-8"
        >
          {/* Timeline line */}
          {i < events.length - 1 && (
            <div className="absolute left-3.5 top-6 bottom-0 w-px bg-white/[0.06]" />
          )}
          {/* Dot */}
          <div
            className="absolute left-2 top-1 w-3 h-3 rounded-full border-2 flex items-center justify-center"
            style={{ borderColor: `${event.color}40`, backgroundColor: `${event.color}15` }}
          >
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: event.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-white">{event.user}</span>
              <span className="text-xs text-graphite-400">{event.action}</span>
              {event.target && <span className="text-xs font-medium text-nebula-300">{event.target}</span>}
            </div>
            <span className="text-[11px] text-graphite-600 mt-0.5 block">{event.timestamp}</span>
          </div>
          <span
            className="text-[10px] font-medium px-1.5 py-0.5 rounded-full border shrink-0 capitalize"
            style={{
              borderColor: `${event.color}30`,
              backgroundColor: `${event.color}10`,
              color: event.color,
            }}
          >
            {event.type}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
