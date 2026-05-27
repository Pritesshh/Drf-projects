import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef(({ className, icon: Icon, ...props }, ref) => {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-night-400 pointer-events-none">
          <Icon size={18} />
        </div>
      )}
      <input
        ref={ref}
        className={cn(
          'w-full bg-night-800/80 border border-cream-50/10 rounded-xl px-4 py-3 text-cream-50 placeholder:text-night-400 focus:outline-none focus:border-cream-500/50 focus:ring-1 focus:ring-cream-500/20 transition-all duration-300',
          Icon && 'pl-12',
          className
        )}
        {...props}
      />
    </div>
  )
})

Input.displayName = 'Input'
export { Input }
