import { motion } from "framer-motion"
import { Container } from "@/components/layout"
import { AIVisualization } from "@/components/ui/AIVisualization"
import { staggerContainer, fadeIn, slideUp, clipReveal } from "@/lib/animations"
import { ArrowRight, FileText } from "lucide-react"

const roles = ["Python Full Stack Developer", "ML Engineer"]

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(156,163,184,0.08)_0%,transparent_60%)]" />
        <div className="absolute top-1/4 left-1/4 h-[600px] w-[600px] rounded-full bg-[#9ca3b8]/[0.02] blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 h-[400px] w-[400px] rounded-full bg-[#9ca3b8]/[0.015] blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[500px] rounded-full bg-[#9ca3b8]/[0.015] blur-[80px]" />
        <div className="bg-noise absolute inset-0" />
      </div>

      <Container size="lg" className="relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="pt-24 lg:pt-0"
          >
            <motion.p
              variants={fadeIn}
              className="mb-5 text-xs font-medium tracking-[0.3em] text-muted-foreground sm:text-sm"
            >
              HELLO, I'M
            </motion.p>

            <motion.h1
              variants={clipReveal}
              className="text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl md:text-7xl lg:text-8xl"
            >
              Pritesh
              <br />
              <span className="text-accent">Sahare</span>
            </motion.h1>

            <motion.div
              variants={staggerContainer}
              className="mt-8 space-y-3"
            >
              {roles.map((role) => (
                <motion.div
                  key={role}
                  variants={slideUp}
                  className="flex items-center gap-3"
                >
                  <span className="h-px w-8 bg-accent/40" />
                  <span className="text-sm text-muted-foreground sm:text-base">
                    {role}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="mt-12 flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="group relative inline-flex h-12 items-center gap-2 rounded-lg bg-foreground px-7 text-sm font-medium text-primary-foreground transition-all duration-400 hover:bg-foreground/90"
                style={{ transitionTimingFunction: "var(--ease-out-expo, cubic-bezier(0.19, 1, 0.22, 1))" }}
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="group relative inline-flex h-12 items-center gap-2 rounded-lg border border-border px-7 text-sm font-medium text-muted-foreground transition-all duration-400 hover:border-accent/30 hover:text-foreground"
                style={{ transitionTimingFunction: "var(--ease-out-expo, cubic-bezier(0.19, 1, 0.22, 1))" }}
              >
                Contact Me
              </a>
              <a
                href="#"
                className="group relative inline-flex h-12 items-center gap-2 rounded-lg border border-border px-7 text-sm font-medium text-muted-foreground transition-all duration-400 hover:border-accent/30 hover:text-foreground"
                style={{ transitionTimingFunction: "var(--ease-out-expo, cubic-bezier(0.19, 1, 0.22, 1))" }}
              >
                <FileText className="h-4 w-4" />
                Resume
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="relative h-[350px] sm:h-[450px] lg:h-[550px]"
          >
            <div className="glow-border absolute inset-0 rounded-2xl">
              <div className="h-full w-full rounded-2xl border border-[#26262e]/20 bg-[#0f0f14]/40 backdrop-blur-sm">
                <AIVisualization className="h-full w-full rounded-2xl" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.4, ease: [0.19, 1, 0.22, 1] }}
              className="absolute -top-4 -right-4 h-24 w-24 rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/70 backdrop-blur-sm flex items-center justify-center"
            >
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-center"
              >
                <div className="text-lg font-semibold text-accent">AI</div>
                <div className="text-[10px] text-muted-foreground">Powered</div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.7, ease: [0.19, 1, 0.22, 1] }}
              className="absolute -bottom-3 -left-3 h-16 w-36 rounded-xl border border-[#26262e]/30 bg-[#0f0f14]/70 backdrop-blur-sm flex items-center justify-center"
            >
              <motion.div
                className="flex items-center gap-2.5 text-xs text-muted-foreground"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Active
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-muted-foreground tracking-[0.25em] uppercase">
            Scroll
          </span>
          <div className="h-10 w-px bg-gradient-to-b from-[#26262e] to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
