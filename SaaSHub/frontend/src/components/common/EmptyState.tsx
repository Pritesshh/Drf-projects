import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
  variant?: 'default' | 'compact'
}

export function EmptyState({ icon, title, description, action, variant = 'default' }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        'flex flex-col items-center justify-center text-center',
        variant === 'default' ? 'py-20' : 'py-10',
      )}
    >
      {icon ? (
        <div className="w-16 h-16 rounded-3xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4">
          <div className="text-graphite-500 [&>svg]:w-7 [&>svg]:h-7">
            {icon}
          </div>
        </div>
      ) : (
        <div className="w-16 h-16 rounded-3xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-graphite-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>
      )}
      <h3 className={cn(
        'font-semibold text-graphite-300',
        variant === 'default' ? 'text-lg mb-1' : 'text-base mb-0.5',
      )}>
        {title}
      </h3>
      {description && (
        <p className={cn(
          'text-graphite-500 max-w-sm',
          variant === 'default' ? 'text-sm mb-6' : 'text-xs mb-4',
        )}>
          {description}
        </p>
      )}
      {action && <div>{action}</div>}
    </motion.div>
  )
}
