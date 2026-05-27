import { motion } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

const pills = [
  { label: '42K+ Tasks Completed Today', x: '10%', y: '15%', delay: 0.6 },
  { label: '99.9% Uptime SLA', x: '55%', y: '35%', delay: 0.9 },
  { label: '14,000+ Teams Ship with SaaSHub', x: '20%', y: '60%', delay: 1.2 },
]

export function Hero() {
  const navigate = useNavigate()

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background layers */}
      <div className="absolute inset-0 bg-midnight-950" />
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-cyber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Glowing orb on right */}
      <div className="absolute top-1/3 right-[15%] w-[400px] h-[400px] bg-cyber-500/10 rounded-full blur-[100px] animate-hero-glow pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
          {/* LEFT SIDE — 60% */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-[60%]"
          >
            {/* Pill badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyber-500/20 bg-cyber-500/10 shadow-[0_0_20px_rgba(0,217,255,0.15)] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-400 animate-pulse-soft" />
              <span className="text-xs font-medium text-cyber-300 tracking-wide">
                v2.0 &mdash; Now in Public Beta
              </span>
            </motion.div>

            {/* Giant heading */}
            <motion.h1
              variants={itemVariants}
              className="text-6xl sm:text-7xl md:text-8xl font-bold leading-[0.9] tracking-tight font-display"
            >
              <span className="text-white">Your Team's</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-400 to-emerald-400">
                Operating
              </span>
              <br />
              <span className="text-white">System.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-silver-300 max-w-xl font-inter leading-relaxed"
            >
              Plan, track, and ship products without chaos. Built for teams that move insanely fast.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => navigate('/auth/register')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-white bg-gradient-to-r from-cyber-500 to-emerald-500 hover:from-cyber-400 hover:to-emerald-400 shadow-lg shadow-cyber-500/20 transition-all duration-300 gap-2"
              >
                Start Free <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/workspace')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-graphite-300 hover:text-white bg-graphite-900/60 backdrop-blur-glass border border-graphite-700/50 hover:border-graphite-600/50 transition-all duration-300 gap-2"
              >
                Explore Workspace <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium text-graphite-400 hover:text-white transition-all duration-300 gap-2"
              >
                <Play className="w-4 h-4 fill-current" /> Watch Demo
              </button>
            </motion.div>

            {/* Footnote */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-sm text-graphite-500 font-inter"
            >
              No credit card required. 14-day free trial.
            </motion.p>
          </motion.div>

          {/* RIGHT SIDE — 40% */}
          <div className="relative w-full lg:w-[40%] h-[500px] lg:h-[600px] hidden lg:block">
            {pills.map((pill) => (
              <motion.div
                key={pill.label}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: pill.delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'absolute px-5 py-3 rounded-2xl backdrop-blur-glass border shadow-glass-sm',
                  'bg-graphite-900/70 border-graphite-700/40 text-sm text-graphite-300 font-inter',
                  'whitespace-nowrap'
                )}
                style={{ left: pill.x, top: pill.y }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
              >
                {pill.label}
              </motion.div>
            ))}

            {/* Decorative smaller floating elements */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="absolute bottom-[10%] right-[5%] w-20 h-20 rounded-full bg-gradient-to-br from-cyber-500/20 to-emerald-500/20 blur-2xl animate-ambient-float-slow"
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.8, duration: 0.8 }}
              className="absolute top-[5%] right-[10%] w-12 h-12 rounded-full bg-nebula-500/15 blur-xl animate-ambient-float"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
