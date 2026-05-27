import { useState } from 'react'
import { motion } from 'framer-motion'
import { History, Search, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { ActivityTimeline } from '@/components/admin/ActivityTimeline'

const allEvents = [
  { id: 1, type: 'registration' as const, user: 'Sophia Wilson', initials: 'SW', action: 'registered a new account', timestamp: '12 min ago', color: '#06d6a0' },
  { id: 2, type: 'login' as const, user: 'Alex Chen', initials: 'AC', action: 'logged in', timestamp: '15 min ago', color: '#7c5cbf' },
  { id: 3, type: 'login' as const, user: 'Priya Patel', initials: 'PP', action: 'logged in', timestamp: '22 min ago', color: '#7c5cbf' },
  { id: 4, type: 'project' as const, user: 'Sarah Kim', initials: 'SK', action: 'created project', target: 'Mobile App v2', timestamp: '32 min ago', color: '#06b6d4' },
  { id: 5, type: 'task' as const, user: 'Marcus Lee', initials: 'ML', action: 'completed task', target: 'API Rate Limiting', timestamp: '1 hr ago', color: '#ffd166' },
  { id: 6, type: 'logout' as const, user: 'Emily Zhao', initials: 'EZ', action: 'logged out', timestamp: '2 hr ago', color: '#ef476f' },
  { id: 7, type: 'registration' as const, user: 'Lucas Brown', initials: 'LB', action: 'registered a new account', timestamp: '3 hr ago', color: '#06d6a0' },
  { id: 8, type: 'login' as const, user: 'David Kim', initials: 'DK', action: 'logged in', timestamp: '3 hr ago', color: '#7c5cbf' },
  { id: 9, type: 'task' as const, user: 'James Park', initials: 'JP', action: 'updated task', target: 'Database Migration', timestamp: '4 hr ago', color: '#ffd166' },
  { id: 10, type: 'project' as const, user: 'Priya Patel', initials: 'PP', action: 'archived project', target: 'Legacy Dashboard', timestamp: '5 hr ago', color: '#06b6d4' },
  { id: 11, type: 'logout' as const, user: 'Alex Chen', initials: 'AC', action: 'logged out', timestamp: '6 hr ago', color: '#ef476f' },
  { id: 12, type: 'registration' as const, user: 'Olivia Martinez', initials: 'OM', action: 'registered a new account', timestamp: '8 hr ago', color: '#06d6a0' },
  { id: 13, type: 'task' as const, user: 'Emily Zhao', initials: 'EZ', action: 'created task', target: 'WebSocket Integration', timestamp: '1 day ago', color: '#ffd166' },
  { id: 14, type: 'login' as const, user: 'Sarah Kim', initials: 'SK', action: 'logged in', timestamp: '1 day ago', color: '#7c5cbf' },
  { id: 15, type: 'logout' as const, user: 'Priya Patel', initials: 'PP', action: 'logged out', timestamp: '1 day ago', color: '#ef476f' },
  { id: 16, type: 'registration' as const, user: 'David Kim', initials: 'DK', action: 'registered a new account', timestamp: '2 days ago', color: '#06d6a0' },
  { id: 17, type: 'project' as const, user: 'Alex Chen', initials: 'AC', action: 'created project', target: 'QA Pipeline', timestamp: '3 days ago', color: '#06b6d4' },
  { id: 18, type: 'task' as const, user: 'Marcus Lee', initials: 'ML', action: 'commented on task', target: 'Auth Flow Design', timestamp: '3 days ago', color: '#ffd166' },
  { id: 19, type: 'login' as const, user: 'Marcus Lee', initials: 'ML', action: 'logged in', timestamp: '4 days ago', color: '#7c5cbf' },
  { id: 20, type: 'logout' as const, user: 'David Kim', initials: 'DK', action: 'logged out', timestamp: '5 days ago', color: '#ef476f' },
]

const filterOptions = [
  { value: 'all', label: 'All Activity' },
  { value: 'registration', label: 'Registrations' },
  { value: 'login', label: 'Logins' },
  { value: 'logout', label: 'Logouts' },
  { value: 'project', label: 'Projects' },
  { value: 'task', label: 'Tasks' },
]

export default function AdminActivity() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = allEvents.filter((e) => {
    const matchesFilter = filter === 'all' || e.type === filter
    const matchesSearch = !search ||
      e.user.toLowerCase().includes(search.toLowerCase()) ||
      (e.target && e.target.toLowerCase().includes(search.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  return (
    <div className="relative min-h-full">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 left-1/4 w-[450px] h-[300px] bg-solar-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-8 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-solar-500/10 border border-solar-500/20">
            <History className="w-5 h-5 text-solar-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Activity Log</h1>
            <p className="text-sm text-graphite-400">Complete audit trail of all platform activity</p>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-3"
        >
          {/* Type filter */}
          <div className="flex flex-wrap gap-1.5">
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value)}
                className={cn(
                  'text-xs font-medium px-3 py-1.5 rounded-full border transition-all',
                  filter === opt.value
                    ? 'border-solar-500/30 bg-solar-500/10 text-solar-300'
                    : 'border-white/[0.06] text-graphite-500 hover:text-white hover:bg-white/[0.04]'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-xs w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-graphite-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by user or target..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white/[0.04] border border-white/[0.08] rounded-full text-white placeholder:text-graphite-600 outline-none focus:border-solar-500/30 transition-colors"
            />
          </div>
        </motion.div>

        {/* Activity count */}
        <p className="text-xs text-graphite-600 -mb-2">{filtered.length} events</p>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl border border-white/[0.04] bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-[24px] p-6"
        >
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-sm text-graphite-500">No activity matches your filters</div>
          ) : (
            <ActivityTimeline events={filtered} />
          )}
        </motion.div>
      </div>
    </div>
  )
}
