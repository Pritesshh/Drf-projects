import * as React from 'react'
import { cn } from '@/lib/utils'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)

    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-medium text-graphite-300">
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          className={cn(
            'flex min-h-[100px] w-full rounded-2xl border border-graphite-800/60 bg-graphite-900/60 px-4 py-3 text-sm text-white placeholder:text-graphite-500',
            'focus:outline-none focus:ring-1 focus:ring-nebula-500/20 focus:border-nebula-500/40',
            'disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 resize-y',
            error && 'border-magma-500/50 focus:border-magma-500/50 focus:ring-magma-500/20',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="text-xs text-magma-400">{error}</p>}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'

export { Textarea }
