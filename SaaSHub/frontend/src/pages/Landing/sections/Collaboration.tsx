import { motion } from 'framer-motion'
import { MessageSquare, AtSign, Bell, MousePointer2, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const collabFeatures = [
  { icon: MousePointer2, title: 'Live Cursors', description: 'See where your team members are working in real-time' },
  { icon: MessageSquare, title: 'Threaded Comments', description: 'Contextual discussions that keep conversations organized' },
  { icon: AtSign, title: '@Mentions', description: 'Tag team members and notify them instantly' },
  { icon: Bell, title: 'Smart Notifications', description: 'Get notified about what matters, when it matters' },
]

const activities = [
  { name: 'Alex Kim', action: 'completed task', target: 'API Integration', time: '2m ago', color: 'bg-nebula-500' },
  { name: 'Sarah Chen', action: 'commented on', target: 'Dashboard Design', time: '5m ago', color: 'bg-cyber-500' },
  { name: 'James Wilson', action: 'moved task to', target: 'In Review', time: '12m ago', color: 'bg-solar-500' },
  { name: 'Emma Davis', action: 'created sprint', target: 'Sprint 24', time: '1h ago', color: 'bg-aurora-500' },
]

export function Collaboration() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Team collaboration{' '}
            <span className="text-gradient-brand">reimagined</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-400 max-w-2xl mx-auto">
            Real-time collaboration features that bring your team closer, wherever they are.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Feature List */}
          <div className="space-y-6 stagger-children">
            {collabFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-graphite-900/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-nebula-500/15 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-nebula-400" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">{f.title}</h4>
                  <p className="text-sm text-graphite-400 mt-1">{f.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Activity Feed Mock */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-graphite-800/40 bg-graphite-900/60 backdrop-blur-glass p-6 shadow-glass-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-sm font-semibold text-white">Live Activity</h4>
              <span className="flex items-center gap-1.5 text-xs text-aurora-400">
                <span className="w-1.5 h-1.5 rounded-full bg-aurora-400 animate-pulse-soft" />
                12 online
              </span>
            </div>
            <div className="space-y-4">
              {activities.map((a, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-medium text-white', a.color)}>
                    {a.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-graphite-300">
                      <span className="font-medium text-white">{a.name}</span>{' '}
                      {a.action}{' '}
                      <span className="text-nebula-400">{a.target}</span>
                    </p>
                    <p className="text-xs text-graphite-500 mt-0.5">{a.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
