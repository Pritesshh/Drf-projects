import { motion } from 'framer-motion'
import { DashboardWidget } from './DashboardWidget'
import { cn } from '@/lib/utils'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const data = [65, 45, 80, 55, 90, 35, 70]
const maxVal = 100

const barColors = ['#00D9FF', '#22C55E', '#F59E0B', '#F43F5E', '#7C5CBF', '#00D9FF', '#22C55E']

export function ProductivityChart() {
  return (
    <DashboardWidget
      title="Productivity Radar"
      subtitle="Daily task completion rate — this week"
      accent="cyber"
      variant="terminal"
    >
      {/* Grid background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={`h-${i}`}
              x1="0" y1={i * 50}
              x2="400" y2={i * 50}
              stroke="white"
              strokeWidth="0.5"
              opacity="0.3"
            />
          ))}
        </svg>
      </div>

      <div className="relative">
        {/* Chart area */}
        <div className="flex items-end justify-between gap-3 pt-6 px-1" style={{ height: 180 }}>
          {data.map((v, i) => {
            const h = (v / maxVal) * 150
            return (
              <div key={days[i]} className="relative flex flex-col items-center gap-2 flex-1 h-full justify-end">
                {/* Value label */}
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="text-[11px] font-semibold text-graphite-300 font-mono"
                >
                  {v}%
                </motion.span>

                {/* Bar container */}
                <div className="relative w-full max-w-[32px] rounded-full bg-white/[0.02] overflow-hidden" style={{ height: 150 }}>
                  <motion.div
                    className="absolute bottom-0 w-full rounded-full transition-all duration-1000 ease-out-quart"
                    style={{
                      height: `${h}px`,
                      background: `linear-gradient(to top, ${barColors[i]}60, ${barColors[i]})`,
                      boxShadow: `0 0 12px ${barColors[i]}30`,
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}px` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* Bar top glow */}
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[3px] blur-[3px] rounded-full"
                      style={{ backgroundColor: barColors[i] }}
                    />
                  </motion.div>
                </div>

                {/* Day label */}
                <span className="text-[11px] font-medium text-graphite-500">{days[i]}</span>
              </div>
            )
          })}
        </div>

        {/* Baseline */}
        <div className="absolute bottom-[22px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

        {/* Score badge */}
        <div className="absolute -top-1 right-0 flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-400 shadow-[0_0_6px_#00D9FF]" />
            <span className="text-[11px] font-medium text-cyber-400">Avg 63%</span>
          </div>
        </div>
      </div>
    </DashboardWidget>
  )
}
