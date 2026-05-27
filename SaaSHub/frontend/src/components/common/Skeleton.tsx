import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
  variant?: 'text' | 'card' | 'avatar' | 'chart' | 'metric' | 'table-row'
  lines?: number
}

export function Skeleton({ className, variant = 'text', lines = 1 }: SkeletonProps) {
  if (variant === 'text') {
    return (
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-3 rounded-full bg-white/[0.03] overflow-hidden relative',
              'before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.06] before:to-transparent before:animate-shimmer before:bg-[length:200%_100%]',
              i === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full',
              className,
            )}
          />
        ))}
      </div>
    )
  }

  if (variant === 'card') {
    return (
      <div
        className={cn(
          'rounded-3xl border border-white/[0.04] bg-white/[0.02] p-5 space-y-4 overflow-hidden relative',
          'before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.04] before:to-transparent before:animate-shimmer before:bg-[length:200%_100%]',
          className,
        )}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/[0.04]" />
          <div className="space-y-2 flex-1">
            <div className="h-4 w-1/3 rounded-full bg-white/[0.04]" />
            <div className="h-3 w-1/4 rounded-full bg-white/[0.03]" />
          </div>
        </div>
        <div className="h-3 w-full rounded-full bg-white/[0.03]" />
        <div className="h-3 w-2/3 rounded-full bg-white/[0.03]" />
      </div>
    )
  }

  if (variant === 'avatar') {
    return (
      <div
        className={cn(
          'rounded-full bg-white/[0.03] overflow-hidden relative',
          'before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.06] before:to-transparent before:animate-shimmer before:bg-[length:200%_100%]',
          className || 'w-10 h-10',
        )}
      />
    )
  }

  if (variant === 'metric') {
    return (
      <div
        className={cn(
          'rounded-3xl border border-white/[0.04] bg-white/[0.02] p-5 space-y-3 overflow-hidden relative',
          'before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.04] before:to-transparent before:animate-shimmer before:bg-[length:200%_100%]',
          className,
        )}
      >
        <div className="h-8 w-16 rounded-lg bg-white/[0.04]" />
        <div className="h-3 w-24 rounded-full bg-white/[0.03]" />
      </div>
    )
  }

  if (variant === 'chart') {
    return (
      <div
        className={cn(
          'rounded-3xl border border-white/[0.04] bg-white/[0.02] p-6 space-y-4 overflow-hidden relative',
          'before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.04] before:to-transparent before:animate-shimmer before:bg-[length:200%_100%]',
          className,
        )}
      >
        <div className="flex items-end justify-between gap-2 h-32">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-full bg-white/[0.04]"
              style={{ height: `${30 + Math.random() * 70}%` }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'table-row') {
    return (
      <div
        className={cn(
          'flex items-center gap-4 py-3.5 px-4 overflow-hidden relative',
          'before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.03] before:to-transparent before:animate-shimmer before:bg-[length:200%_100%]',
          className,
        )}
      >
        <div className="w-8 h-8 rounded-full bg-white/[0.04]" />
        <div className="space-y-2 flex-1">
          <div className="h-3 w-1/4 rounded-full bg-white/[0.04]" />
          <div className="h-2.5 w-1/6 rounded-full bg-white/[0.03]" />
        </div>
        <div className="h-6 w-16 rounded-full bg-white/[0.04]" />
        <div className="h-6 w-16 rounded-full bg-white/[0.04]" />
      </div>
    )
  }

  return null
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 p-6 lg:p-8">
      <div className="h-8 w-64 rounded-lg bg-white/[0.03] overflow-hidden relative before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/[0.06] before:to-transparent before:animate-shimmer before:bg-[length:200%_100%]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} variant="metric" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <Skeleton variant="chart" />
        </div>
        <div className="lg:col-span-5">
          <Skeleton variant="card" />
        </div>
      </div>
    </div>
  )
}
