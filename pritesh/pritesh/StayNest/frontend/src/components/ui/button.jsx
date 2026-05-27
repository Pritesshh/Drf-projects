import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { magneticHover } from '@/lib/animations'

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  cyan: 'btn-cyan',
  outline: 'border border-beige-50/10 text-beige-100 hover:bg-beige-50/5 hover:border-beige-50/20',
  dark: 'bg-charcoal-800 hover:bg-charcoal-700 text-beige-100 border border-beige-50/5',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-8 py-3.5 text-base rounded-xl',
  xl: 'px-10 py-4 text-lg rounded-2xl',
}

const Button = forwardRef(({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
  return (
    <motion.button
      ref={ref}
      variants={magneticHover}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-300',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
})

Button.displayName = 'Button'
export { Button }
