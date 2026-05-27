import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface VisualPatternProps {
  variant?: 'dots' | 'grid' | 'mesh' | 'waves'
  className?: string
}

export function VisualPattern({ variant = 'dots', className }: VisualPatternProps) {
  if (variant === 'dots') {
    return (
      <svg className={cn('w-full h-full', className)} viewBox="0 0 400 400" preserveAspectRatio="none">
        <defs>
          <pattern id="dots-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="rgba(124,92,191,0.08)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots-pattern)" />
      </svg>
    )
  }

  if (variant === 'grid') {
    return (
      <svg className={cn('w-full h-full', className)} viewBox="0 0 400 400" preserveAspectRatio="none">
        <defs>
          <pattern id="grid-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="none" stroke="rgba(124,92,191,0.04)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>
    )
  }

  if (variant === 'mesh') {
    return (
      <svg className={cn('w-full h-full', className)} viewBox="0 0 400 400" preserveAspectRatio="none">
        <defs>
          <radialGradient id="mesh-1">
            <stop offset="0%" stopColor="#7c5cbf" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#7c5cbf" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mesh-2">
            <stop offset="0%" stopColor="#06d6a0" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#06d6a0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="150" fill="url(#mesh-1)" />
        <circle cx="300" cy="300" r="150" fill="url(#mesh-2)" />
        <circle cx="300" cy="100" r="120" fill="url(#mesh-1)" opacity="0.5" />
      </svg>
    )
  }

  return (
    <svg className={cn('w-full h-full', className)} viewBox="0 0 400 400" preserveAspectRatio="none">
      <defs>
        <linearGradient id="wave-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c5cbf" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <path d="M0 200 Q50 180 100 200 Q150 220 200 200 Q250 180 300 200 Q350 220 400 200 V400 H0 Z" fill="url(#wave-grad)" />
      <path d="M0 230 Q50 210 100 230 Q150 250 200 230 Q250 210 300 230 Q350 250 400 230 V400 H0 Z" fill="url(#wave-grad)" opacity="0.5" />
    </svg>
  )
}
