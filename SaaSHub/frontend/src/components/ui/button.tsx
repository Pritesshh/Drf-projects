import * as React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon'
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-nebula-500/30'

    const variants = {
      primary: 'rounded-2xl bg-nebula-600 text-white hover:bg-nebula-500 shadow-lg shadow-nebula-500/20',
      secondary: 'rounded-2xl bg-graphite-800/60 text-graphite-200 hover:bg-graphite-700/60 hover:text-white border border-graphite-700/50',
      ghost: 'rounded-2xl text-graphite-400 hover:text-white hover:bg-graphite-800/40',
      danger: 'rounded-2xl bg-magma-600/90 text-magma-100 hover:bg-magma-500 shadow-lg shadow-magma-500/20',
      outline: 'rounded-2xl bg-transparent text-graphite-300 hover:text-white border border-graphite-700/50 hover:border-graphite-600/50',
    }

    const sizes = {
      sm: 'h-8 px-3 text-xs gap-1.5',
      md: 'h-10 px-4 text-sm gap-2',
      lg: 'h-12 px-6 text-base gap-2',
      xl: 'h-14 px-8 text-lg gap-3',
      icon: 'h-10 w-10 rounded-2xl',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button }
