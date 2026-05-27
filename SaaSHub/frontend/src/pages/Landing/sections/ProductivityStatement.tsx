import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const floatingWords = [
  { text: 'velocity', x: '10%', y: '15%', delay: 0, duration: 6 },
  { text: 'focus', x: '80%', y: '20%', delay: 0.8, duration: 5 },
  { text: 'flow', x: '85%', y: '70%', delay: 1.6, duration: 7 },
  { text: 'ship', x: '15%', y: '75%', delay: 0.4, duration: 5.5 },
  { text: 'build', x: '50%', y: '10%', delay: 2, duration: 6.5 },
  { text: 'scale', x: '20%', y: '55%', delay: 1.2, duration: 6 },
  { text: 'iterate', x: '75%', y: '50%', delay: 0.6, duration: 5.8 },
  { text: 'launch', x: '45%', y: '85%', delay: 1.8, duration: 6.2 },
]

const metrics = [
  { value: '128K', label: 'Tasks Shipped Today', suffix: '+' },
  { value: '99.9', label: 'Uptime Guaranteed', suffix: '%' },
  { value: '14K', label: 'Teams Onboarded', suffix: '+' },
]

const pills = [
  { text: 'Real-time Sync', x: '5%', y: '40%', delay: 0.3 },
  { text: 'Drag & Drop', x: '75%', y: '25%', delay: 0.8 },
  { text: 'Smart Notifications', x: '10%', y: '65%', delay: 1.5 },
  { text: 'AI-Powered Insights', x: '70%', y: '60%', delay: 2 },
]

export function ProductivityStatement() {
  return (
    <section className="relative py-40 min-h-screen flex items-center overflow-hidden">
      {/* Ambient gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-cyber-500/8 via-transparent to-transparent pointer-events-none" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating ambient keywords */}
      {floatingWords.map((word) => (
        <motion.div
          key={word.text}
          className="absolute pointer-events-none select-none"
          style={{ left: word.x, top: word.y }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: word.delay, duration: 1 }}
        >
          <motion.span
            className="block text-[11px] md:text-sm font-medium text-cyber-500/20 md:text-cyber-500/15 tracking-widest uppercase"
            animate={{
              y: [-4, 4, -4],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{
              duration: word.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: word.delay,
            }}
          >
            {word.text}
          </motion.span>
        </motion.div>
      ))}

      {/* Floating feature pills */}
      {pills.map((pill) => (
        <motion.div
          key={pill.text}
          className="absolute pointer-events-none hidden md:block"
          style={{ left: pill.x, top: pill.y }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: pill.delay, duration: 0.6 }}
        >
          <motion.div
            className="px-4 py-2 rounded-full backdrop-blur-xl border border-white/10 bg-white/[0.04] text-xs text-silver-300/70 whitespace-nowrap"
            animate={{
              y: [-6, 6, -6],
              x: [-3, 3, -3],
            }}
            transition={{
              duration: 5 + Math.random() * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: pill.delay,
            }}
          >
            {pill.text}
          </motion.div>
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 rounded-full border border-cyber-500/20 bg-cyber-500/10 text-cyber-300 text-xs font-medium mb-8"
        >
          Productivity Redefined
        </motion.div>

        {/* Giant heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.85] tracking-tight"
        >
          <span className="text-white">Work at the</span>
          <br />
          <span className="text-white">Speed of </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-400 via-cyber-300 to-emerald-400">
            Ideas
          </span>
        </motion.h2>

        {/* Animated metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-10 md:gap-16"
        >
          {metrics.map((m) => (
            <div key={m.label} className="text-center">
              <motion.p
                className="text-3xl md:text-5xl font-bold font-display text-white"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ textShadow: '0 0 40px rgba(0, 217, 255, 0.15), 0 0 80px rgba(0, 217, 255, 0.05)' }}
              >
                {m.value}
                <span className="text-cyber-400/80">{m.suffix}</span>
              </motion.p>
              <p className="text-xs md:text-sm text-silver-400/50 mt-2 font-medium tracking-wide">{m.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 text-base md:text-lg text-silver-400/60 max-w-3xl mx-auto leading-relaxed"
        >
          SaaSHub gives your team the clarity and velocity to turn complex projects into shipped products — without the chaos.
        </motion.p>
      </div>
    </section>
  )
}
