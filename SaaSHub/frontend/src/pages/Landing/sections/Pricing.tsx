import { motion } from 'framer-motion'
import { Check, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const tiers = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for small teams exploring SaaSHub.',
    cta: 'Get Started',
    href: '/auth/register',
    featured: false,
    features: [
      'Up to 5 team members',
      '3 active projects',
      'Kanban board view',
      'Basic analytics',
      '1 GB storage',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For growing teams that need to move fast.',
    cta: 'Start Free Trial',
    href: '/auth/register',
    featured: true,
    features: [
      'Unlimited projects',
      'Advanced analytics',
      'Priority support',
      'Custom workflows',
      'API access',
      'Team roles',
    ],
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/month',
    description: 'For organizations with advanced security needs.',
    cta: 'Contact Sales',
    href: 'mailto:sales@saashub.com',
    featured: false,
    features: [
      'Everything in Pro',
      'Unlimited storage',
      'SSO & SAML',
      'Audit logs',
      'Dedicated support',
      'Custom integrations',
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-emerald-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyber-500/20 bg-cyber-500/10 text-cyber-300 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Pricing
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.1]">
            Simple,{' '}
            <span className="text-gradient-cyber">transparent pricing</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-400 max-w-2xl mx-auto">
            Start free, upgrade when you grow. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'relative flex flex-col rounded-3xl border p-8 transition-all duration-500',
                tier.featured
                  ? [
                      'border-cyber-500/30 bg-graphite-900/80 shadow-glow-cyber shadow-lg',
                      'hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(0,217,255,0.15)] hover:border-cyber-500/40',
                    ]
                  : [
                      'border-white/5 bg-graphite-900/50 backdrop-blur-glass shadow-glass-sm',
                      'hover:-translate-y-1 hover:bg-graphite-900/70 hover:border-white/10',
                    ]
              )}
            >
              {/* Most Popular badge */}
              {tier.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyber-600 to-emerald-600 text-[11px] font-semibold text-white shadow-lg whitespace-nowrap">
                  Most Popular
                </span>
              )}

              {/* Glow ring for featured */}
              {tier.featured && (
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-cyber-500/30 via-emerald-500/20 to-transparent opacity-40 pointer-events-none" />
              )}

              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
                  <div className="mt-3 flex items-baseline gap-0.5">
                    <span className="text-5xl font-bold text-white tracking-tight">{tier.price}</span>
                    {tier.period && <span className="text-sm text-graphite-400 ml-1">{tier.period}</span>}
                  </div>
                  <p className="text-sm text-graphite-400 mt-3">{tier.description}</p>
                </div>

                <div className="flex-1 space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5 text-sm text-graphite-300">
                      <span className={cn(
                        'w-5 h-5 rounded-lg flex items-center justify-center shrink-0',
                        tier.featured ? 'bg-cyber-500/15 text-cyber-400' : 'bg-graphite-800/60 text-graphite-400'
                      )}>
                        <Check className="w-3 h-3" />
                      </span>
                      {f}
                    </div>
                  ))}
                </div>

                <a href={tier.href} className="mt-auto">
                  <Button
                    variant={tier.featured ? 'primary' : 'secondary'}
                    className={cn(
                      'w-full gap-2',
                      tier.featured && 'bg-gradient-to-r from-cyber-600 to-emerald-600 hover:from-cyber-500 hover:to-emerald-500 border-0 shadow-lg shadow-cyber-500/20'
                    )}
                  >
                    {tier.cta} <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
