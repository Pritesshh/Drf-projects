import { cn } from '@/lib/utils'

const variants = {
  default: 'bg-beige-500/10 text-beige-300 border-beige-500/20',
  premium: 'bg-beige-500/15 text-beige-200 border-beige-500/30 shadow-glow-beige',
  cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  success: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  danger: 'bg-red-500/10 text-red-300 border-red-500/20',
  info: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  slate: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
}

export function Badge({ className, variant = 'default', children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
