import { motion } from 'framer-motion'
import { DashboardWidget } from './DashboardWidget'
import { cn } from '@/lib/utils'

const categories = [
  { label: 'Completed', value: 45, color: '#22C55E', count: 28 },
  { label: 'In Progress', value: 25, color: '#00D9FF', count: 16 },
  { label: 'Review', value: 15, color: '#F59E0B', count: 10 },
  { label: 'Blocked', value: 10, color: '#F43F5E', count: 6 },
  { label: 'Backlog', value: 5, color: '#7C5CBF', count: 3 },
]

function TickGauge() {
  const size = 140
  const strokeWidth = 8
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const center = size / 2

  const tickCount = 40
  const ticks = Array.from({ length: tickCount }, (_, i) => {
    const angle = (i / tickCount) * 360 - 90
    const rad = (angle * Math.PI) / 180
    const inner = radius - 6
    const outer = radius + 2
    const x1 = center + inner * Math.cos(rad)
    const y1 = center + inner * Math.sin(rad)
    const x2 = center + outer * Math.cos(rad)
    const y2 = center + outer * Math.sin(rad)
    const isMain = i % 5 === 0
    return { x1, y1, x2, y2, isMain, angle: angle + 90 }
  })

  let offset = 0

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 shrink-0">
      {/* Background ring */}
      <circle cx={center} cy={center} r={radius} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth={strokeWidth} />

      {/* Tick marks */}
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={t.isMain ? 1.5 : 0.5}
        />
      ))}

      {/* Data arcs */}
      {categories.map((cat, i) => {
        const segment = (cat.value / 100) * circumference
        const dashOffset = -offset
        offset += segment
        return (
          <motion.circle
            key={cat.label}
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={cat.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${segment} ${circumference - segment}`}
            strokeDashoffset={circumference}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.2, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            style={{ filter: `drop-shadow(0 0 6px ${cat.color}40)` }}
          />
        )
      })}

      {/* Center content */}
      <g className="rotate-90" transform={`translate(${center},${center})`}>
        <text
          x="0" y="-6"
          textAnchor="middle"
          fill="white"
          fontSize="28"
          fontWeight="700"
          fontFamily="Spline Sans, sans-serif"
        >
          63
        </text>
        <text
          x="0" y="14"
          textAnchor="middle"
          fill="#7d82a0"
          fontSize="12"
          fontWeight="500"
          fontFamily="Inter, sans-serif"
        >
          Total Tasks
        </text>
      </g>
    </svg>
  )
}

export function TaskProgressWidget() {
  return (
    <DashboardWidget
      title="Task Distribution"
      subtitle="Overall task completion status"
      accent="emerald"
      variant="terminal"
    >
      <div className="flex items-center gap-6">
        <TickGauge />
        <div className="flex-1 space-y-2.5">
          {categories.map((cat, i) => (
            <div key={cat.label}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: cat.color, boxShadow: `0 0 6px ${cat.color}40` }}
                  />
                  <span className="text-sm text-graphite-300">{cat.label}</span>
                </div>
                <span className="text-xs text-graphite-500">{cat.count} tasks</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/[0.03] overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    backgroundColor: cat.color,
                    boxShadow: `0 0 8px ${cat.color}30`,
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.value}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardWidget>
  )
}
