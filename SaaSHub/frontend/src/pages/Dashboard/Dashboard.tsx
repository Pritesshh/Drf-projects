import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AnalyticsCard } from '@/components/dashboard/AnalyticsCard'
import { ProductivityChart } from '@/components/dashboard/ProductivityChart'
import { TaskProgressWidget } from '@/components/dashboard/TaskProgress'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { TeamMembers } from '@/components/dashboard/TeamMembers'
import { UpcomingDeadlines } from '@/components/dashboard/UpcomingDeadlines'
import { ProjectOverview } from '@/components/dashboard/ProjectOverview'
import { cn } from '@/lib/utils'
import {
  Activity, Target, Clock, TrendingUp,
} from 'lucide-react'

const analyticsData = [
  { label: 'Total Tasks', value: '63', trend: 12, subtitle: '8 completed today', icon: <Activity />, accent: 'cyber' as const, sparkline: [30, 45, 35, 50, 48, 62, 58, 63] },
  { label: 'Completion Rate', value: '71%', trend: 8, subtitle: '↑ 5% from last week', icon: <Target />, accent: 'emerald' as const, sparkline: [55, 60, 58, 65, 68, 70, 69, 71] },
  { label: 'Avg Response Time', value: '2.4h', trend: -15, subtitle: '↓ 15% this month', icon: <Clock />, accent: 'amber' as const, sparkline: [4.2, 3.8, 3.5, 3.1, 2.9, 2.7, 2.5, 2.4] },
  { label: 'Team Velocity', value: '+22%', trend: 22, subtitle: '42 pts this sprint', icon: <TrendingUp />, accent: 'magma' as const, sparkline: [5, 12, 8, 15, 18, 20, 21, 22] },
]

function LiveClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 10000)
    return () => clearInterval(id)
  }, [])

  const timeStr = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })

  const dateStr = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(time)

  return (
    <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.04]">
      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#22C55E80] animate-pulse" style={{ animationDuration: '2s' }} />
      <div className="flex items-center gap-2 text-sm">
        <span className="font-mono font-medium text-white tabular-nums tracking-wider">{timeStr}</span>
        <span className="text-graphite-500">·</span>
        <span className="text-graphite-400">{dateStr}</span>
      </div>
    </div>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Dashboard() {
  return (
    <div className="relative min-h-full">
      {/* Ambient glow layer — Observatory */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {/* Large cyan orbital glow */}
        <div className="absolute top-[-10%] left-[20%] w-[800px] h-[800px] bg-cyber-500/[0.04] rounded-full blur-[150px] animate-ambient-float-slow" />
        {/* Emerald secondary glow */}
        <div className="absolute bottom-[-15%] right-[10%] w-[600px] h-[600px] bg-emerald-500/[0.03] rounded-full blur-[120px] animate-ambient-float" style={{ animationDelay: '2s' }} />
        {/* Amber accent spot */}
        <div className="absolute top-[40%] right-[5%] w-[300px] h-[300px] bg-solar-500/[0.02] rounded-full blur-[100px] animate-ambient-drift" style={{ animationDelay: '4s' }} />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 p-6 lg:p-8 space-y-6"
      >
        {/* ===== Cinematic Header ===== */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-4 mb-1">
              <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
                Mission Control
              </h1>
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#22C55E]" />
                <span className="text-[11px] font-medium text-emerald-400">All Systems Nominal</span>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <p className="text-sm text-graphite-400">
                Welcome back,{' '}
                <span className="font-semibold bg-gradient-to-r from-cyber-300 via-emerald-300 to-cyber-400 bg-clip-text text-transparent">
                  Alex
                </span>
              </p>
              <LiveClock />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button className="group relative px-4 py-2 text-sm font-medium text-graphite-300 bg-white/[0.03] border border-white/[0.06] rounded-xl hover:bg-white/[0.06] hover:text-white transition-all duration-300 backdrop-blur-sm overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                New Project
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-500/0 via-cyber-500/5 to-cyber-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
            <button className="group relative px-4 py-2 text-sm font-medium text-white bg-cyber-500/10 border border-cyber-500/20 rounded-xl hover:bg-cyber-500/20 transition-all duration-300 backdrop-blur-sm overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Quick Task
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-500/10 via-cyber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          </div>
        </motion.div>

        {/* ===== Analytics Cards — 2-1-1 Staggered ===== */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* First card — featured / hero metric */}
          <div className="md:col-span-2 lg:col-span-2">
            <AnalyticsCard
              label={analyticsData[0].label}
              value={analyticsData[0].value}
              trend={analyticsData[0].trend}
              subtitle={analyticsData[0].subtitle}
              icon={analyticsData[0].icon}
              sparklineData={analyticsData[0].sparkline}
              accent="cyber"
              delay={0}
              featured
            />
          </div>
          {analyticsData.slice(1).map((card, i) => (
            <AnalyticsCard
              key={card.label}
              label={card.label}
              value={card.value}
              trend={card.trend}
              subtitle={card.subtitle}
              icon={card.icon}
              sparklineData={card.sparkline}
              accent={card.accent}
              delay={i + 1}
            />
          ))}
        </motion.div>

        {/* ===== Charts Row ===== */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <ProductivityChart />
          </div>
          <div className="lg:col-span-5">
            <TaskProgressWidget />
          </div>
        </motion.div>

        {/* ===== Activity + Projects Row ===== */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4">
            <ProjectOverview />
          </div>
          <div className="lg:col-span-8">
            <RecentActivity />
          </div>
        </motion.div>

        {/* ===== Team + Deadlines Row ===== */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <TeamMembers />
          </div>
          <div className="lg:col-span-6">
            <UpcomingDeadlines />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
