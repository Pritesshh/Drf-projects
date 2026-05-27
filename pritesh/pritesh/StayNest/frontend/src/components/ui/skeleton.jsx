import { cn } from '@/lib/utils'

export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-xl bg-charcoal-800/50',
        className
      )}
      {...props}
    />
  )
}
