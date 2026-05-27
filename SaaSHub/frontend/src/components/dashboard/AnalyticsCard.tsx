import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AnalyticsCardProps {
  label: string
  value: string | number
  trend: number
  subtitle?: string
  icon: React.ReactNode
  sparklineData?: number[]
  accent?: 'cyber' | 'emerald' | 'amber' | 'magma' | 'nebula'
  delay?: number
  featured?: boolean
}

const accentConfig = {
  cyber: {
    text: 'text-cyber-400',
    glow: 'bg-cyber-500/15',
    border: 'border-cyber-500/20',
    stroke: '#00D9FF',
    gradientFrom: 'from-cyber-500/20',
    gradientTo: 'to-cyber-500/5',
    bar: 'bg-cyber-500',
  },
  emerald: {
    text: 'text-emerald-400',
    glow: 'bg-emerald-500/15',
    border: 'border-emerald-500/20',
    stroke: '#22C55E',
    gradientFrom: 'from-emerald-500/20',
    gradientTo: 'to-emerald-500/5',
    bar: 'bg-emerald-500',
  },
  amber: {
    text: 'text-solar-400',
    glow: 'bg-solar-500/15',
    border: 'border-solar-500/20',
    stroke: '#F59E0B',
    gradientFrom: 'from-solar-500/20',
    gradientTo: 'to-solar-500/5',
    bar: 'bg-solar-500',
  },
  magma: {
    text: 'text-magma-400',
    glow: 'bg-magma-500/15',
    border: 'border-magma-500/20',
    stroke: '#F43F5E',
    gradientFrom: 'from-magma-500/20',
    gradientTo: 'to-magma-500/5',
    bar: 'bg-magma-500',
  },
  nebula: {
    text: 'text-nebula-400',
    glow: 'bg-nebula-500/15',
    border: 'border-nebula-500/20',
    stroke: '#7C5CBF',
    gradientFrom: 'from-nebula-500/20',
    gradientTo: 'to-nebula-500/5',
    bar: 'bg-nebula-500',
  },
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const width = 72
  const height = 28
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const points = data.map((v, i) => `${((i) / (data.length - 1)) * width},${height - ((v - min) / range) * height}`).join(' ')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="shrink-0">
      <defs>
        <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <filter id={`glow-${color.replace('#', '')}`}>
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        className="analytics-sparkline"
        filter={`url(#glow-${color.replace('#', '')})`}
      />
      <polygon
        fill={`url(#spark-${color.replace('#', '')})`}
        points={`0,${height} ${points} ${width},${height}`}
      />
    </svg>
  )
}

function MiniBar({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const n = data.length
  return (
    <div className="flex items-end gap-[3px] h-8">
      {data.map((v, i) => (
        <div
          key={i}
          className="w-full rounded-sm transition-all duration-700 ease-out-quart"
          style={{
            height: `${(v / max) * 100}%`,
            backgroundColor: color,
            opacity: 0.2 + (v / max) * 0.6,
          }}
        />
      ))}
    </div>
  )
}

export function AnalyticsCard({
  label,
  value,
  trend,
  subtitle,
  icon,
  sparklineData,
  accent = 'cyber',
  delay = 0,
  featured,
}: AnalyticsCardProps) {
  const c = accentConfig[accent]
  const isUp = trend >= 0

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: delay * 0.08, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'relative overflow-hidden rounded-2xl border p-6',
          'border-white/[0.06] bg-gradient-to-br from-white/[0.06] to-white/[0.01]',
          'backdrop-blur-[24px]',
          'shadow-[inset_0_0_0_1px_rgba(0,217,255,0.1)]',
          'hover:shadow-[inset_0_0_0_1px_rgba(0,217,255,0.2),0_0_40px_-12px_rgba(0,217,255,0.15)]',
          'transition-all duration-500 ease-out-quart',
        )}
      >
        {/* Featured glow orbs */}
        <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 bg-cyber-500/[0.06] rounded-full blur-[60px]" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 w-32 h-32 bg-emerald-500/[0.04] rounded-full blur-[50px]" />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-5">
            <div className={cn(
              'flex items-center justify-center w-11 h-11 rounded-xl',
              'border border-white/[0.06] bg-white/[0.04] backdrop-blur-sm',
              c.glow,
            )}>
              <span className={cn('w-5 h-5', c.text)}>{icon}</span>
            </div>
            {sparklineData && <Sparkline data={sparklineData} color={c.stroke} />}
          </div>

          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-3xl font-bold text-white tracking-tight font-display">{value}</span>
            <span className={cn(
              'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full',
              isUp ? 'text-emerald-400 bg-emerald-500/10' : 'text-magma-400 bg-magma-500/10',
            )}>
              <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                <path d={isUp ? 'M6 1.5L11 9.5H1L6 1.5Z' : 'M6 10.5L1 2.5H11L6 10.5Z'} fill="currentColor" />
              </svg>
              {Math.abs(trend)}%
            </span>
          </div>

          <p className="text-sm font-medium text-graphite-300">{label}</p>
          {subtitle && <p className="text-xs text-graphite-500 mt-1">{subtitle}</p>}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/[0.04] p-5',
        'bg-gradient-to-br from-white/[0.04] to-white/[0.01]',
        'backdrop-blur-[24px]',
        'transition-all duration-500 ease-out-quart',
        'hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]',
      )}
    >
      {/* Hover top accent */}
      <div className={cn(
        'absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent',
        'opacity-0 transition-opacity duration-500 group-hover:opacity-100',
      )} />

      <div className="relative z-10">
        {/* Icon + sparkline row */}
        <div className="flex items-start justify-between mb-4">
          <div className={cn(
            'flex items-center justify-center w-9 h-9 rounded-xl',
            'border border-white/[0.06] bg-white/[0.04] backdrop-blur-sm',
          )}>
            <span className={cn('w-[18px] h-[18px]', c.text)}>{icon}</span>
          </div>
          {sparklineData ? (
            <Sparkline data={sparklineData} color={c.stroke} />
          ) : (
            sparklineData === undefined && (
              <div className="w-[72px]">
                <MiniBar data={[40, 55, 48, 62, 58, 70, 65]} color={c.stroke} />
              </div>
            )
          )}
        </div>

        {/* Value + trend */}
        <div className="flex items-baseline gap-2 mb-1.5">
          <span className="text-2xl font-bold text-white tracking-tight font-display">{value}</span>
          <span className={cn(
            'inline-flex items-center gap-0.5 text-[11px] font-medium px-1.5 py-0.5 rounded-md',
            isUp ? 'text-emerald-400 bg-emerald-500/10' : 'text-magma-400 bg-magma-500/10',
          )}>
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
              <path d={isUp ? 'M6 2L10 8H2L6 2Z' : 'M6 10L2 4H10L6 10Z'} fill="currentColor" />
            </svg>
            {Math.abs(trend)}%
          </span>
        </div>

        <p className="text-sm text-graphite-400">{label}</p>
        {subtitle && <p className="text-xs text-graphite-500 mt-0.5">{subtitle}</p>}
      </div>
    </motion.div>
  )
}
