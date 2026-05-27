import { motion } from 'framer-motion'
import { Users, Activity, FolderKanban, UserCheck, UserPlus, Layers } from 'lucide-react'
import { AdminStatCard } from '@/components/admin/AdminStatCard'
import { ActivityTimeline } from '@/components/admin/ActivityTimeline'

const recentEvents = [
  { id: 1, type: 'registration' as const, user: 'Sophia Wilson', initials: 'SW', action: 'registered a new account', timestamp: '12 min ago', color: '#06d6a0' },
  { id: 2, type: 'login' as const, user: 'Alex Chen', initials: 'AC', action: 'logged in', timestamp: '15 min ago', color: '#7c5cbf' },
  { id: 3, type: 'project' as const, user: 'Sarah Kim', initials: 'SK', action: 'created project', target: 'Mobile App v2', timestamp: '32 min ago', color: '#06b6d4' },
  { id: 4, type: 'task' as const, user: 'Marcus Lee', initials: 'ML', action: 'completed task', target: 'API Rate Limiting', timestamp: '1 hr ago', color: '#ffd166' },
  { id: 5, type: 'logout' as const, user: 'Emily Zhao', initials: 'EZ', action: 'logged out', timestamp: '2 hr ago', color: '#ef476f' },
  { id: 6, type: 'registration' as const, user: 'Lucas Brown', initials: 'LB', action: 'registered a new account', timestamp: '3 hr ago', color: '#06d6a0' },
]

export default function AdminDashboard() {
  return (
    <div className="relative min-h-full">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 left-1/3 w-[500px] h-[350px] bg-solar-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-nebula-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-8 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
            Admin{' '}
            <span className="bg-gradient-to-r from-solar-400 to-magma-400 bg-clip-text text-transparent">
              Dashboard
            </span>
          </h1>
          <p className="mt-1 text-sm text-graphite-400">Full platform oversight and analytics</p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <AdminStatCard label="Total Users" value="1,284" icon={<Users className="w-5 h-5" />} trend={{ value: 12, isUp: true }} color="nebula" delay={0} />
          <AdminStatCard label="Active Users" value="847" icon={<UserCheck className="w-5 h-5" />} trend={{ value: 8, isUp: true }} color="aurora" delay={1} />
          <AdminStatCard label="Total Projects" value="156" icon={<FolderKanban className="w-5 h-5" />} trend={{ value: 5, isUp: true }} color="cyber" delay={2} />
          <AdminStatCard label="Online Now" value="43" icon={<Activity className="w-5 h-5" />} subtitle="active sessions" color="solar" delay={3} />
          <AdminStatCard label="New Registrations" value="28" icon={<UserPlus className="w-5 h-5" />} trend={{ value: 18, isUp: true }} subtitle="this week" color="magma" delay={4} />
          <AdminStatCard label="Total Tasks" value="3,847" icon={<Layers className="w-5 h-5" />} trend={{ value: 22, isUp: true }} color="nebula" delay={5} />
        </div>

        {/* Recent activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl border border-white/[0.04] bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-[24px] p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-semibold text-white">Recent Platform Activity</h3>
              <p className="text-sm text-graphite-400 mt-1">Track registrations, logins, projects, and tasks</p>
            </div>
            <span className="text-xs text-graphite-500 bg-white/[0.04] px-2 py-1 rounded-full border border-white/[0.06]">
              Live
            </span>
          </div>
          <ActivityTimeline events={recentEvents} />
        </motion.div>
      </div>
    </div>
  )
}
