import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const panels = [
  {
    quote: 'SaaSHub transformed how our distributed team ships features. We went from bi-weekly to daily deployments.',
    author: 'Sarah Chen',
    role: 'VP Engineering',
    company: 'Luminara',
    accent: 'emerald',
    featured: true,
  },
  {
    quote: 'The clarity SaaSHub brings to our workflow is unmatched. It\'s become our team\'s central nervous system.',
    author: 'Marcus Webb',
    role: 'CTO',
    company: 'RelaySpace',
    accent: 'nebula',
    featured: false,
  },
  {
    quote: 'We evaluated every project management tool on the market. SaaSHub was the only one that understood how modern engineering teams actually work.',
    author: 'Priya Kapoor',
    role: 'Director of Product',
    company: 'Nextera',
    accent: 'cyber',
    featured: false,
  },
]

const accentMap = {
  emerald: {
    dot: 'bg-emerald-500',
    border: 'before:bg-gradient-to-br from-emerald-500/40 via-emerald-500/20 to-transparent',
    quote: 'text-emerald-400/40',
    glow: 'shadow-emerald-500/10',
  },
  nebula: {
    dot: 'bg-nebula-500',
    border: 'before:bg-gradient-to-br from-nebula-500/40 via-nebula-500/20 to-transparent',
    quote: 'text-nebula-400/40',
    glow: 'shadow-nebula-500/10',
  },
  cyber: {
    dot: 'bg-cyber-500',
    border: 'before:bg-gradient-to-br from-cyber-500/40 via-cyber-500/20 to-transparent',
    quote: 'text-cyber-400/40',
    glow: 'shadow-cyber-500/10',
  },
}

export function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-nebula-500/8 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-300 text-xs font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.1]">
            Trusted by{' '}
            <span className="text-gradient-brand">product teams</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-400 max-w-2xl mx-auto">
            See why engineering leaders choose SaaSHub to power their workflows.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {panels.map((panel, i) => {
            const a = accentMap[panel.accent]
            return (
              <motion.div
                key={panel.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'group relative rounded-3xl border border-graphite-800/40 bg-graphite-900/60 backdrop-blur-glass p-8 shadow-glass-sm',
                  'hover:border-graphite-700/50 transition-all duration-500',
                  panel.featured && 'md:col-span-1 md:row-span-1',
                  a.glow
                )}
              >
                {/* Gradient border ::before */}
                <div className={cn(
                  'absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none',
                  'before:content-[""] before:absolute before:-inset-px before:rounded-[inherit] before:opacity-60',
                  a.border
                )} />

                <div className="relative z-10">
                  {/* Big quote mark */}
                  <span className={cn('text-7xl font-display font-bold leading-none block -mb-6', a.quote)}>
                    &ldquo;
                  </span>

                  <p className="text-silver-200 leading-relaxed text-base mt-2 mb-8">
                    {panel.quote}
                  </p>

                  <div className="flex items-center gap-3">
                    <div className={cn('w-1.5 h-1.5 rounded-full shrink-0', a.dot)} />
                    <div>
                      <p className="text-sm font-semibold text-white">{panel.author}</p>
                      <p className="text-xs text-graphite-400">
                        {panel.role}, {panel.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
