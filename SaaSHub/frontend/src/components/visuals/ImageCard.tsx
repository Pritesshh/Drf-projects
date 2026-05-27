import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ImageCardProps {
  children: React.ReactNode
  label?: string
  subtitle?: string
  aspectRatio?: 'square' | 'video' | 'portrait' | 'wide'
  variant?: 'glass' | 'gradient' | 'bordered'
  onClick?: () => void
  className?: string
}

const aspectMap = {
  square: 'aspect-square',
  video: 'aspect-video',
  portrait: 'aspect-[3/4]',
  wide: 'aspect-[2/1]',
}

export function ImageCard({
  children,
  label,
  subtitle,
  aspectRatio = 'video',
  variant = 'glass',
  onClick,
  className,
}: ImageCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      onClick={onClick}
      className={cn(
        'group relative cursor-pointer overflow-hidden rounded-2xl',
        aspectMap[aspectRatio],
        variant === 'glass' && 'border border-white/[0.06] bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-[12px]',
        variant === 'gradient' && 'border border-white/[0.06] bg-gradient-to-br from-nebula-500/10 via-transparent to-aurora-500/10',
        variant === 'bordered' && 'border border-white/[0.08] bg-white/[0.02]',
        className,
      )}
    >
      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        {children}
      </div>

      {/* Hover overlay */}
      <motion.div
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-gradient-to-t from-midnight-950/80 via-midnight-950/20 to-transparent"
      />

      {/* Border glow on hover */}
      <motion.div
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute -inset-px rounded-2xl ring-1 ring-inset ring-nebula-500/30"
      />

      {/* Ambient glow */}
      <motion.div
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-nebula-500/[0.06] to-transparent"
      />

      {/* Label */}
      {(label || subtitle) && (
        <motion.div
          initial={false}
          animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute bottom-0 left-0 right-0 z-10 p-4"
        >
          {label && <p className="text-sm font-semibold text-white">{label}</p>}
          {subtitle && <p className="text-xs text-graphite-400 mt-0.5">{subtitle}</p>}
        </motion.div>
      )}

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-nebula-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.div>
  )
}
