import * as React from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)

    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-graphite-300">
            {label}
          </label>
        )}
        <input
          id={inputId}
          className={cn(
            'flex h-11 w-full rounded-2xl border bg-graphite-900/60 px-4 py-2.5',
            'text-sm text-white placeholder:text-graphite-500',
            'focus:outline-none focus:ring-1 focus:ring-nebula-500/20 focus:border-nebula-500/40',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'transition-all duration-200',
            error ? 'border-magma-500/50 focus:border-magma-500/50 focus:ring-magma-500/20' : 'border-graphite-800/60',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="text-xs text-magma-400">{error}</p>}
        {hint && !error && <p className="text-xs text-graphite-500">{hint}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
