import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useScrollReveal } from "@/hooks/useScrollReveal"

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  divider?: boolean
}

export function Section({ children, className, id, divider = true }: SectionProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 })

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "relative py-28 md:py-36 lg:py-44",
        divider && "section-divider",
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
      >
        {children}
      </motion.div>
    </section>
  )
}
