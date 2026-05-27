import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const chartData = [35, 55, 42, 78, 61, 92, 74, 48, 83, 67, 95, 88, 52, 71, 59]

const activityFeed = [
  'Sarah completed API Integration',
  'Mike deployed v2.4.1 to production',
  'Alex commented on Dashboard analytics',
  'Emma merged PR #847 — Auth module',
  'John created task "Notification service"',
  'Lisa approved Design system audit',
]

const highlightCards = [
  {
    value: '43%',
    label: 'Faster Ship Cycles',
    trend: '+12%',
    positive: true,
    color: 'from-cyber-500 to-cyber-400',
  },
  {
    value: '2.4x',
    label: 'Team Output',
    trend: '+8%',
    positive: true,
    color: 'from-emerald-500 to-emerald-400',
  },
  {
    value: '86%',
    label: 'Fewer Bottlenecks',
    trend: '+23%',
    positive: true,
    color: 'from-cyber-400 to-emerald-500',
  },
]

const filterPills = ['All', 'Tasks', 'Projects', 'Team']

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
}

export function AnalyticsShowcase() {
  return (
    <section id="analytics" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyber-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full border border-cyber-500/20 bg-cyber-500/10 text-cyber-300 text-xs font-medium mb-4">
            Analytics
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Data-driven{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-400 to-emerald-400">decisions</span>
          </h2>
          <p className="mt-4 text-lg text-silver-400/60 max-w-2xl mx-auto">
            Real-time insights that help your team move faster and ship smarter.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Left — Main Analytics Panel */}
          <motion.div
            variants={item}
            className="lg:col-span-2 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-6 md:p-8 hover:bg-white/[0.05] transition-colors duration-300"
          >
            {/* Filter pills */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              {filterPills.map((pill) => (
                <button
                  key={pill}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
                    pill === 'All'
                      ? 'bg-cyber-500/20 text-cyber-300 border border-cyber-500/30'
                      : 'bg-white/[0.03] text-silver-400/60 border border-white/5 hover:bg-white/[0.06] hover:text-silver-300'
                  )}
                >
                  {pill}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-1.5 text-[10px] text-silver-500/50">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </div>
            </div>

            {/* Mini stat cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: 'Total Tasks', value: '847', color: 'text-cyber-400' },
                { label: 'Completed', value: '623', color: 'text-emerald-400' },
                { label: 'Velocity', value: '+22%', color: 'text-cyber-400' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-white/[0.03] border border-white/5 p-3"
                >
                  <p className="text-[10px] text-silver-500/50 mb-1">{stat.label}</p>
                  <p className={cn('text-lg font-bold font-display', stat.color)}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Simulated bar chart */}
            <div className="h-36 flex items-end gap-1.5 mb-6">
              {chartData.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    background:
                      i % 3 === 0
                        ? 'linear-gradient(to top, rgba(0,217,255,0.5), rgba(0,217,255,0.08))'
                        : i % 3 === 1
                          ? 'linear-gradient(to top, rgba(34,197,94,0.5), rgba(34,197,94,0.08))'
                          : 'linear-gradient(to top, rgba(124,92,191,0.4), rgba(124,92,191,0.06))',
                  }}
                />
              ))}
            </div>

            {/* Activity ticker */}
            <div className="relative overflow-hidden h-6">
              <motion.div
                className="flex flex-col"
                animate={{ y: [0, -24 * activityFeed.length] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                {[...activityFeed, ...activityFeed].map((activity, i) => (
                  <div
                    key={`${activity}-${i}`}
                    className="flex items-center gap-2 h-6 text-[11px] text-silver-400/60"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-500/60" />
                    {activity}
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Stacked stat highlight cards */}
          <motion.div variants={item} className="flex flex-col gap-4">
            {highlightCards.map((card) => (
              <motion.div
                key={card.label}
                whileHover={{ y: -4 }}
                className="flex-1 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-6 md:p-8 hover:bg-white/[0.06] transition-all duration-300 cursor-default group"
              >
                <div className="flex items-start justify-between mb-4">
                  {/* Icon shape */}
                  <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br bg-white/[0.04] border border-white/5 flex items-center justify-center')}>
                    <div className={cn('w-5 h-5 rounded-lg bg-gradient-to-br opacity-80', card.color)} />
                  </div>
                  <span
                    className={cn(
                      'text-[10px] font-medium px-2 py-0.5 rounded-full',
                      card.positive
                        ? 'bg-emerald-500/10 text-emerald-400/80 border border-emerald-500/20'
                        : 'bg-magma-500/10 text-magma-400/80 border border-magma-500/20'
                    )}
                  >
                    {card.trend}
                  </span>
                </div>
                <p className={cn('text-2xl md:text-3xl font-bold font-display bg-clip-text text-transparent bg-gradient-to-r mb-1', card.color)}>
                  {card.value}
                </p>
                <p className="text-sm text-silver-400/60">{card.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
