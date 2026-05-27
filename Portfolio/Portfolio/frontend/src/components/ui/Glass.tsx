import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassProps {
  children: React.ReactNode
  className?: string
  intensity?: "light" | "medium" | "strong"
  border?: boolean
  glow?: boolean
}

export function Glass({
  children,
  className,
  intensity = "medium",
  border = true,
  glow = false,
}: GlassProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
      className={cn(
        "rounded-xl",
        intensity === "light" && "bg-background/40 backdrop-blur-[12px] saturate-[1.2]",
        intensity === "medium" && "bg-[#0f0f14]/60 backdrop-blur-[20px] saturate-[1.2]",
        intensity === "strong" && "bg-[#0f0f14]/85 backdrop-blur-[32px] saturate-[1.4]",
        border && "border border-[#26262e]/50",
        glow && "shadow-[0_0_30px_rgba(156,163,184,0.08)]",
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
