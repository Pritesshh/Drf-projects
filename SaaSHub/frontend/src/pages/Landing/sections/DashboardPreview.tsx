import { motion } from 'framer-motion'
import { BarChart3, Activity, Users, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const metrics = [
  { label: 'Sprint Velocity', value: '47 pts', change: '+12%', up: true },
  { label: 'Bug Resolution', value: '2.4h', change: '-18%', up: false },
  { label: 'Team Capacity', value: '89%', change: '+5%', up: true },
  { label: 'On-time Delivery', value: '94%', change: '+3%', up: true },
]

const barData = [35, 65, 45, 80, 55, 70, 90, 60, 75, 50, 85, 40]

export function DashboardPreview() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Analytics at your{' '}
            <span className="text-gradient-brand">fingertips</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-400 max-w-2xl mx-auto">
            Real-time dashboards with actionable insights to keep your projects on track.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-graphite-800/40 bg-graphite-900/70 backdrop-blur-glass overflow-hidden shadow-glass-lg"
        >
          {/* Mock Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-graphite-800/40">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-nebula-400" />
              <span className="text-sm font-medium text-white">Project Overview</span>
            </div>
            <div className="flex gap-1.5">
              {['Week', 'Month', 'Quarter'].map((t) => (
                <span key={t} className={cn('px-3 py-1 rounded-lg text-xs', t === 'Month' ? 'bg-nebula-500/20 text-nebula-300' : 'text-graphite-500 hover:text-graphite-300 cursor-pointer')}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* Metric Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl border border-graphite-800/40 bg-graphite-800/40 p-4"
                >
                  <p className="text-xs text-graphite-500">{m.label}</p>
                  <p className="text-2xl font-semibold text-white mt-1">{m.value}</p>
                  <span className={cn('text-xs font-medium', m.up ? 'text-aurora-400' : 'text-magma-400')}>
                    {m.change}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Chart Area */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-medium text-graphite-300">Sprint Progress</h4>
                <TrendingUp className="w-4 h-4 text-aurora-400" />
              </div>
              <div className="flex items-end gap-2 h-40">
                {barData.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ transform: 'scaleY(0.02)', opacity: 0 }}
                    whileInView={{ transform: 'scaleY(1)', opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 rounded-lg bg-gradient-to-t from-nebula-500/60 to-nebula-400/30 origin-bottom"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-graphite-500">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
