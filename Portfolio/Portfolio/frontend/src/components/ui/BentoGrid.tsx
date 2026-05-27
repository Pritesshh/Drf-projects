import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { staggerContainer, slideUp } from "@/lib/animations"

interface BentoGridProps {
  children: React.ReactNode
  className?: string
}

interface BentoCardProps {
  children: React.ReactNode
  className?: string
  colSpan?: 1 | 2 | 3 | 4
  rowSpan?: 1 | 2
  highlight?: boolean
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={cn(
        "grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6",
        className,
      )}
    >
      {children}
    </motion.div>
  )
}

export function BentoCard({
  children,
  className,
  colSpan = 1,
  rowSpan = 1,
  highlight = false,
}: BentoCardProps) {
  return (
    <motion.div
      variants={slideUp}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-[#26262e]/50 bg-[#0f0f14]/40 p-6 backdrop-blur-[12px] transition-colors duration-300 hover:border-[#26262e]",
        colSpan === 2 && "md:col-span-2",
        colSpan === 3 && "md:col-span-3",
        colSpan === 4 && "md:col-span-4",
        rowSpan === 2 && "md:row-span-2",
        highlight && "border-accent/10 bg-accent/[0.02]",
        className,
      )}
    >
      {highlight && (
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_rgba(156,163,184,0.06)_0%,_transparent_70%)]" />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
