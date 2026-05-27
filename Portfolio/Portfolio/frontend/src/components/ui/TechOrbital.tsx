import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TechItem {
  name: string
  color?: string
  icon?: string
}

interface TechOrbitalProps {
  items: TechItem[]
  className?: string
  label?: string
}

const techColors: Record<string, string> = {
  ReactJS: "from-sky-400/20 to-blue-500/20 border-sky-500/30",
  Django: "from-emerald-400/20 to-green-500/20 border-emerald-500/30",
  DRF: "from-teal-400/20 to-cyan-500/20 border-teal-500/30",
  PostgreSQL: "from-indigo-400/20 to-blue-500/20 border-indigo-500/30",
  Python: "from-yellow-400/20 to-amber-500/20 border-yellow-500/30",
  TensorFlow: "from-orange-400/20 to-red-500/20 border-orange-500/30",
  "Scikit Learn": "from-cyan-400/20 to-sky-500/20 border-cyan-500/30",
  Docker: "from-blue-400/20 to-indigo-500/20 border-blue-500/30",
}

function getTechColor(name: string) {
  return techColors[name] || "from-accent/20 to-accent/10 border-accent/20"
}

export function TechOrbital({ items, className, label }: TechOrbitalProps) {
  return (
    <div className={cn("relative", className)}>
      {label && (
        <div className="mb-8 text-center">
          <span className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            {label}
          </span>
        </div>
      )}
      <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px]">
        <div className="absolute inset-0 rounded-full border border-[#26262e]/30" />
        <div className="absolute inset-[15%] rounded-full border border-[#26262e]/20" />
        <div className="absolute inset-[30%] rounded-full border border-[#26262e]/10" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Tech
            </div>
            <div className="text-sm text-muted-foreground">Stack</div>
          </div>
        </div>

        {items.map((item, i) => {
          const angle = (i / items.length) * Math.PI * 2
          const radius = 140
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius

          return (
            <motion.div
              key={item.name}
              className="absolute left-1/2 top-1/2"
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x,
                y,
                opacity: 1,
              }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.33, 1, 0.68, 1],
              }}
              style={{ marginLeft: -60, marginTop: -24 }}
            >
              <motion.div
                whileHover={{ scale: 1.1, y: -4 }}
                className={cn(
                  "flex h-12 w-[120px] items-center justify-center rounded-lg border bg-gradient-to-b text-xs font-medium backdrop-blur-sm transition-colors duration-300",
                  "sm:h-14 sm:w-[130px]",
                  getTechColor(item.name),
                )}
              >
                <span className="text-foreground/90">{item.name}</span>
              </motion.div>
            </motion.div>
          )
        })}

        <motion.div
          className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 sm:h-[360px] sm:w-[360px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent/20" />
          <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent/10" />
          <div className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent/15" />
          <div className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent/10" />
        </motion.div>
      </div>
    </div>
  )
}
