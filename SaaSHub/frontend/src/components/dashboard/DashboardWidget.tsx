import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface DashboardWidgetProps {
  children: React.ReactNode
  className?: string
  title?: string
  subtitle?: string
  action?: React.ReactNode
  variant?: 'default' | 'glow' | 'compact' | 'terminal' | 'featured'
  accent?: 'cyber' | 'emerald' | 'amber' | 'magma' | 'nebula'
  colSpan?: string
}

const accentBorder = {
  cyber: 'shadow-[inset_0_0_0_1px_rgba(0,217,255,0.08)] hover:shadow-[inset_0_0_0_1px_rgba(0,217,255,0.18),0_0_24px_-8px_rgba(0,217,255,0.12)]',
  emerald: 'shadow-[inset_0_0_0_1px_rgba(34,197,94,0.08)] hover:shadow-[inset_0_0_0_1px_rgba(34,197,94,0.18),0_0_24px_-8px_rgba(34,197,94,0.12)]',
  amber: 'shadow-[inset_0_0_0_1px_rgba(245,158,11,0.08)] hover:shadow-[inset_0_0_0_1px_rgba(245,158,11,0.18),0_0_24px_-8px_rgba(245,158,11,0.12)]',
  magma: 'shadow-[inset_0_0_0_1px_rgba(244,63,94,0.08)] hover:shadow-[inset_0_0_0_1px_rgba(244,63,94,0.18),0_0_24px_-8px_rgba(244,63,94,0.12)]',
  nebula: 'shadow-[inset_0_0_0_1px_rgba(109,94,247,0.08)] hover:shadow-[inset_0_0_0_1px_rgba(109,94,247,0.18),0_0_24px_-8px_rgba(109,94,247,0.12)]',
}

const accentTopLine = {
  cyber: 'from-cyber-500/30 to-transparent',
  emerald: 'from-emerald-500/30 to-transparent',
  amber: 'from-solar-500/30 to-transparent',
  magma: 'from-magma-500/30 to-transparent',
  nebula: 'from-nebula-500/30 to-transparent',
}

const accentGlow = {
  cyber: 'bg-cyber-500/[0.03]',
  emerald: 'bg-emerald-500/[0.03]',
  amber: 'bg-solar-500/[0.03]',
  magma: 'bg-magma-500/[0.03]',
  nebula: 'bg-nebula-500/[0.03]',
}

export function DashboardWidget({
  children,
  className,
  title,
  subtitle,
  action,
  variant = 'default',
  accent = 'cyber',
  colSpan,
}: DashboardWidgetProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/[0.04]',
        'bg-gradient-to-br from-white/[0.04] to-white/[0.01]',
        'backdrop-blur-[24px]',
        'transition-all duration-500 ease-out-quart',
        accentBorder[accent],
        variant === 'compact' && 'p-4',
        variant === 'default' && 'p-5',
        variant === 'featured' && 'p-6',
        variant === 'terminal' && 'p-5',
        colSpan,
        className,
      )}
    >
      {/* Top accent line */}
      <div className={cn(
        'absolute top-0 left-6 right-6 h-px bg-gradient-to-r',
        'opacity-0 transition-opacity duration-500 group-hover:opacity-100',
        accentTopLine[accent],
      )} />

      {/* Hover glow fill */}
      <div className={cn(
        'pointer-events-none absolute inset-0 rounded-2xl',
        'opacity-0 transition-opacity duration-500 group-hover:opacity-100',
        accentGlow[accent],
      )} />

      {/* Ambient corner ornament — top-right */}
      {variant !== 'compact' && (
        <div className="pointer-events-none absolute -top-6 -right-6 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className={cn(
            'w-full h-full rounded-full blur-[40px]',
            accent === 'cyber' && 'bg-cyber-500/8',
            accent === 'emerald' && 'bg-emerald-500/8',
            accent === 'amber' && 'bg-solar-500/8',
            accent === 'magma' && 'bg-magma-500/8',
            accent === 'nebula' && 'bg-nebula-500/8',
          )} />
        </div>
      )}

      {/* Grid dot pattern overlay — terminal variant */}
      {variant === 'terminal' && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />
      )}

      {/* Header */}
      {(title || action) && (
        <div className="relative z-10 mb-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            {title && (
              <h3 className="text-sm font-semibold text-white tracking-tight">{title}</h3>
            )}
            {subtitle && (
              <p className="mt-0.5 text-[11px] text-graphite-400 tracking-wide">{subtitle}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      {/* Ambient scan line — subtle */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
