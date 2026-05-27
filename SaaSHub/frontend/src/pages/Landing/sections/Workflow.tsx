import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'

const steps = [
  {
    phase: 'Plan',
    title: 'Define & Prioritize',
    description: 'Create sprints, set milestones, and prioritize tasks with your team in real-time.',
    detail: 'Backlog grooming • Sprint planning • Estimation poker • Roadmap view',
    color: 'from-cyber-500 to-cyber-400',
  },
  {
    phase: 'Build',
    title: 'Create & Iterate',
    description: 'Move tasks through your workflow with live Kanban boards and automated statuses.',
    detail: 'Kanban boards • Task automation • Time tracking • File attachments',
    color: 'from-cyber-400 to-emerald-500',
  },
  {
    phase: 'Review',
    title: 'Review & Approve',
    description: 'Keep quality high with threaded reviews, approval gates, and feedback loops.',
    detail: 'Code reviews • Approval workflows • Comments • Change requests',
    color: 'from-emerald-500 to-emerald-400',
  },
  {
    phase: 'Deploy',
    title: 'Ship & Monitor',
    description: 'Deploy with confidence. Track releases, monitor performance, and celebrate wins.',
    detail: 'Release notes • Deployment tracking • Status pages • Rollback support',
    color: 'from-emerald-400 to-cyber-500',
  },
]

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
}

const stepItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

export function Workflow() {
  const navigate = useNavigate()
  return (
    <section id="workflow" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-500/3 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-300 text-xs font-medium mb-4">
            Workflow
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            From idea to{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-400 to-emerald-400">production</span>
          </h2>
          <p className="mt-4 text-lg text-silver-400/60 max-w-2xl mx-auto">
            A seamless pipeline that takes your team from concept to deployment.
          </p>
        </motion.div>

        {/* Desktop horizontal timeline */}
        <div className="hidden md:block">
          {/* Gradient track line */}
          <div className="relative mb-16">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-cyber-500/50 via-emerald-500/50 to-cyber-500/50" />
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-cyber-500/20 to-transparent blur-sm" />
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-4 gap-6"
          >
            {steps.map((step, i) => (
              <motion.div key={step.phase} variants={stepItem} className="relative flex flex-col items-center">
                {/* Glowing node */}
                <div className="relative z-10 -mt-12 mb-6">
                  <div className="w-6 h-6 rounded-full bg-midnight-950 border-2 border-cyber-500/60 shadow-[0_0_16px_rgba(0,217,255,0.25)] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-cyber-400 shadow-[0_0_8px_rgba(0,217,255,0.5)]" />
                  </div>
                  <div className="absolute inset-0 w-6 h-6 rounded-full bg-cyber-500/10 animate-pulse" />
                </div>

                {/* Step number */}
                <span className="text-[10px] font-mono text-cyber-500/60 mb-2">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Glass card */}
                <div className="w-full rounded-2xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-5 text-center hover:bg-white/[0.06] transition-colors duration-300">
                  <span
                    className={cn(
                      'inline-block text-xs font-semibold bg-clip-text text-transparent bg-gradient-to-r mb-2',
                      step.color
                    )}
                  >
                    {step.phase}
                  </span>
                  <h3 className="text-base font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-silver-400/70 leading-relaxed">{step.description}</p>
                  <div className="mt-3 pt-3 border-t border-white/5">
                    <p className="text-[10px] text-silver-500/50">{step.detail}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden">
          <div className="relative">
            {/* Vertical gradient line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-500/50 via-emerald-500/50 to-cyber-500/50" />

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-12"
            >
              {steps.map((step, i) => (
                <motion.div key={step.phase} variants={stepItem} className="relative flex items-start gap-6 pl-12">
                  {/* Glowing node */}
                  <div className="absolute left-2.5 top-1 -translate-x-1/2 z-10">
                    <div className="w-5 h-5 rounded-full bg-midnight-950 border-2 border-cyber-500/60 shadow-[0_0_12px_rgba(0,217,255,0.2)] flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyber-400" />
                    </div>
                  </div>

                  {/* Step label */}
                  <span className="absolute left-12 -top-5 text-[10px] font-mono text-cyber-500/50">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Glass card */}
                  <div className="flex-1 rounded-2xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-5">
                    <span
                      className={cn(
                        'text-xs font-semibold bg-clip-text text-transparent bg-gradient-to-r',
                        step.color
                      )}
                    >
                      {step.phase}
                    </span>
                    <h3 className="text-base font-semibold text-white mt-1 mb-2">{step.title}</h3>
                    <p className="text-xs text-silver-400/70 leading-relaxed">{step.description}</p>
                    <div className="mt-3 pt-3 border-t border-white/5">
                      <p className="text-[10px] text-silver-500/50">{step.detail}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 text-center"
        >
          <p className="text-lg text-silver-300/80 mb-6">
            Ready to streamline your workflow?
          </p>
          <button
            onClick={() => navigate('/auth/register')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-cyber-500/20 to-emerald-500/20 border border-cyber-500/30 text-cyber-300 text-sm font-medium hover:from-cyber-500/30 hover:to-emerald-500/30 hover:border-cyber-500/50 transition-all duration-300 shadow-[0_0_24px_rgba(0,217,255,0.08)]"
          >
            Get Started Free
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
