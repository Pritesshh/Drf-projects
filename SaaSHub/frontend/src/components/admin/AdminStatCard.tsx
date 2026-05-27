import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AdminStatCardProps {
  label: string
  value: string | number
  icon: React.ReactNode
  trend?: { value: number; isUp: boolean }
  subtitle?: string
  color?: 'nebula' | 'aurora' | 'solar' | 'magma' | 'cyber'
  delay?: number
}

const colorMap = {
  nebula: { icon: 'bg-nebula-500/10 text-nebula-400 border-nebula-500/20', glow: 'from-nebula-500/20 to-transparent' },
  aurora: { icon: 'bg-aurora-500/10 text-aurora-400 border-aurora-500/20', glow: 'from-aurora-500/20 to-transparent' },
  solar: { icon: 'bg-solar-500/10 text-solar-400 border-solar-500/20', glow: 'from-solar-500/20 to-transparent' },
  magma: { icon: 'bg-magma-500/10 text-magma-400 border-magma-500/20', glow: 'from-magma-500/20 to-transparent' },
  cyber: { icon: 'bg-cyber-500/10 text-cyber-400 border-cyber-500/20', glow: 'from-cyber-500/20 to-transparent' },
}

export function AdminStatCard({ label, value, icon, trend, subtitle, color = 'nebula', delay = 0 }: AdminStatCardProps) {
  const c = colorMap[color]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay * 0.07 }}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.04] bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-[24px] p-5"
    >
      <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
      </div>

      <div className="relative z-10 flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-graphite-400">{label}</p>
          <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
          {(trend || subtitle) && (
            <div className="flex items-center gap-2">
              {trend && (
                <span className={cn(
                  'inline-flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full',
                  trend.isUp ? 'text-aurora-400 bg-aurora-500/10' : 'text-magma-400 bg-magma-500/10',
                )}>
                  <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                    <path d={trend.isUp ? 'M6 2L10 8H2L6 2Z' : 'M6 10L2 4H10L6 10Z'} fill="currentColor" />
                  </svg>
                  {trend.value}%
                </span>
              )}
              {subtitle && <span className="text-xs text-graphite-500">{subtitle}</span>}
            </div>
          )}
        </div>
        <div className={cn('flex items-center justify-center w-11 h-11 rounded-2xl border shrink-0', c.icon)}>
          {icon}
        </div>
      </div>
    </motion.div>
  )
}
