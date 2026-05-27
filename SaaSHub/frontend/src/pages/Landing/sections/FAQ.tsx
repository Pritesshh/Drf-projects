import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'What makes SaaSHub different from other project management tools?',
    a: 'SaaSHub is built from the ground up for modern engineering teams. Unlike traditional tools that bolt on collaboration features, we provide real-time sync, cinematic UI, AI-powered workflows, and deep integration with your existing dev toolchain — all in one platform designed for speed and clarity.',
  },
  {
    q: 'Can I migrate my existing projects from other tools?',
    a: 'Yes. SaaSHub offers a one-click import from popular tools like Jira, Trello, Asana, and Monday.com. Our migration wizard preserves your project structure, task history, comments, and assignees. Most teams complete their migration in under 30 minutes.',
  },
  {
    q: 'Is there a free plan or trial available?',
    a: 'Absolutely. The Starter plan is free forever for up to 5 team members. We also offer a 14-day free trial of our Pro plan with no credit card required — full access to unlimited projects, analytics, and priority support.',
  },
  {
    q: 'How does your pricing work for larger teams?',
    a: 'Our Pro plan is $19/month per team with unlimited members — not per seat. Enterprise pricing is $49/month and includes SSO, audit logs, dedicated support, and custom SLAs. Volume discounts are available for teams of 50+.',
  },
  {
    q: 'What kind of support do you offer?',
    a: 'Starter plans get community support and documentation. Pro plans include priority email and chat support with a 4-hour response time. Enterprise customers receive a dedicated account manager, 1-hour response SLA, and 24/7 phone support.',
  },
]

function FaqItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'rounded-2xl border transition-all duration-300 overflow-hidden',
        open
          ? 'border-cyber-500/20 bg-cyber-500/5'
          : 'border-graphite-800/40 bg-graphite-900/50 hover:border-graphite-700/50'
      )}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-6 py-5 text-left"
      >
        <span className="text-sm font-medium text-graphite-200 pr-4">{faq.q}</span>
        <span className={cn(
          'w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors',
          open ? 'bg-cyber-500/15 text-cyber-400' : 'bg-graphite-800/60 text-graphite-500'
        )}>
          {open ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm text-graphite-400 leading-relaxed">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQ() {
  return (
    <section id="faq" className="relative py-32">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-nebula-500/20 bg-nebula-500/10 text-nebula-300 text-xs font-medium mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.1]">
            Got{' '}
            <span className="text-gradient-brand">questions?</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-400 max-w-2xl mx-auto">
            Everything you need to know about SaaSHub.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
