import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'outline'
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-nebula-500/15 text-nebula-300 border-nebula-500/20',
    secondary: 'bg-graphite-800/40 text-graphite-300 border-graphite-700/40',
    success: 'bg-aurora-500/15 text-aurora-300 border-aurora-500/20',
    warning: 'bg-solar-500/15 text-solar-300 border-solar-500/20',
    danger: 'bg-magma-500/15 text-magma-300 border-magma-500/20',
    info: 'bg-cyber-500/15 text-cyber-300 border-cyber-500/20',
    purple: 'bg-nebula-500/15 text-nebula-300 border-nebula-500/20',
    outline: 'bg-transparent text-graphite-400 border-graphite-700/50',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-medium',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
