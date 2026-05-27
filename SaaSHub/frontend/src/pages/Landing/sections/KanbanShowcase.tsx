import { motion } from 'framer-motion'
import { Plus, Circle, CheckCircle2, Clock, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const columns = [
  {
    title: 'Todo', color: 'bg-cyber-400', count: 4,
    cards: [
      { title: 'Design system audit', priority: 'High', assignee: 'AK' },
      { title: 'API rate limiting', priority: 'Medium', assignee: 'BJ' },
      { title: 'User onboarding flow', priority: 'Low', assignee: 'CM' },
    ],
  },
  {
    title: 'In Progress', color: 'bg-solar-400', count: 3,
    cards: [
      { title: 'Dashboard analytics', priority: 'High', assignee: 'AK' },
      { title: 'Notification service', priority: 'Medium', assignee: 'BJ' },
    ],
  },
  {
    title: 'Done', color: 'bg-aurora-400', count: 5,
    cards: [
      { title: 'Auth module', priority: 'High', assignee: 'AK' },
      { title: 'Database migration', priority: 'Medium', assignee: 'CM' },
      { title: 'Email templates', priority: 'Low', assignee: 'BJ' },
    ],
  },
]

const priorityStyles: Record<string, string> = {
  High: 'text-magma-300 bg-magma-500/15',
  Medium: 'text-solar-300 bg-solar-500/15',
  Low: 'text-cyber-300 bg-cyber-500/15',
}

export function KanbanShowcase() {
  return (
    <section className="relative py-24 md:py-32 bg-graphite-900/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Visual workflow{' '}
            <span className="text-gradient-cyber">management</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-400 max-w-2xl mx-auto">
            Drag-and-drop Kanban boards that make project status instantly visible.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-graphite-800/40 bg-graphite-900/70 backdrop-blur-glass p-6 shadow-glass-lg"
        >
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {columns.map((col) => (
              <div key={col.title} className="flex-shrink-0 w-72">
                <div className="flex items-center gap-2 mb-4">
                  <span className={cn('w-2 h-2 rounded-full', col.color)} />
                  <h3 className="text-sm font-medium text-graphite-200">{col.title}</h3>
                  <span className="text-xs text-graphite-500 ml-auto">{col.count}</span>
                </div>
                <div className="space-y-3">
                  {col.cards.map((card, i) => (
                    <motion.div
                      key={card.title}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="rounded-2xl border border-graphite-800/40 bg-graphite-800/40 p-4 space-y-3 hover:bg-graphite-800/60 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-lg', priorityStyles[card.priority])}>
                          {card.priority}
                        </span>
                        <div className="w-6 h-6 rounded-lg bg-nebula-500/30 flex items-center justify-center text-[9px] font-medium text-nebula-300">
                          {card.assignee}
                        </div>
                      </div>
                      <p className="text-sm text-graphite-200">{card.title}</p>
                    </motion.div>
                  ))}
                  <button className="w-full py-3 rounded-2xl border border-dashed border-graphite-700/50 text-xs text-graphite-500 hover:text-graphite-300 hover:border-graphite-600/50 transition-all flex items-center justify-center gap-1.5">
                    <Plus className="w-3.5 h-3.5" /> Add Task
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
