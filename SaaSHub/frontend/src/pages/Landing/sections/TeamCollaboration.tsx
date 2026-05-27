import { motion } from 'framer-motion'
import { Users, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const activityItems = [
  { user: 'Alex', action: 'created task', target: 'API Design', time: '2m ago', color: 'bg-cyber-500', status: 'bg-aurora-400' },
  { user: 'Sarah', action: 'moved to', target: 'In Progress', time: '5m ago', color: 'bg-emerald-500', status: 'bg-aurora-400' },
  { user: 'Marcus', action: 'commented on', target: 'Auth Flow', time: '12m ago', color: 'bg-nebula-500', status: 'bg-solar-400' },
  { user: 'Emily', action: 'completed', target: 'Database Migration', time: '18m ago', color: 'bg-cyber-500', status: 'bg-aurora-400' },
  { user: 'James', action: 'joined', target: 'Projects Team', time: '32m ago', color: 'bg-emerald-500', status: 'bg-aurora-400' },
  { user: 'Priya', action: 'updated', target: 'Dashboard UI', time: '1h ago', color: 'bg-nebula-500', status: 'bg-graphite-600' },
]

const teamAvatars = [
  { initials: 'AK', gradient: 'from-cyber-500 to-cyber-400', online: true },
  { initials: 'SC', gradient: 'from-emerald-500 to-emerald-400', online: true },
  { initials: 'MW', gradient: 'from-nebula-500 to-nebula-400', online: false },
  { initials: 'EJ', gradient: 'from-cyber-500 to-nebula-500', online: true },
  { initials: 'JL', gradient: 'from-emerald-500 to-cyber-500', online: false },
  { initials: 'PK', gradient: 'from-nebula-500 to-emerald-500', online: true },
  { initials: 'RT', gradient: 'from-cyber-400 to-emerald-400', online: true },
  { initials: 'DM', gradient: 'from-emerald-400 to-nebula-400', online: false },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
}

const avatarVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
}

export function TeamCollaboration() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-cyber-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyber-500/20 bg-cyber-500/10 text-cyber-300 text-xs font-medium mb-4">
            <Users className="w-3.5 h-3.5" />
            Collaboration
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.1]">
            Your team, connected{' '}
            <span className="text-gradient-cyber">in real-time</span>
          </h2>
          <p className="mt-4 text-lg text-graphite-400 max-w-2xl mx-auto">
            Watch your team move in sync. Every update, comment, and status change — instantly visible.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Left: Activity Feed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-graphite-800/40 bg-graphite-900/70 backdrop-blur-glass p-6 md:p-8 shadow-glass-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold text-white">Live Activity Feed</h3>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aurora-500/15 border border-aurora-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-aurora-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]" />
                <span className="text-[11px] font-medium text-aurora-300">12 active now</span>
              </span>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-1"
            >
              {activityItems.map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex items-center gap-3 p-3 rounded-2xl hover:bg-graphite-800/40 transition-colors group"
                >
                  <span className={cn('w-2 h-2 rounded-full shrink-0', item.status)} />
                  <div className={cn(
                    'w-8 h-8 rounded-xl flex items-center justify-center text-[11px] font-bold text-white shrink-0',
                    item.color
                  )}>
                    {item.user[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-graphite-300 truncate">
                      <span className="font-semibold text-white">{item.user}</span>{' '}
                      {item.action}{' '}
                      <span className="text-cyber-400">{item.target}</span>
                    </p>
                  </div>
                  <span className="text-[11px] text-graphite-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">{item.time}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Avatars + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-graphite-800/40 bg-graphite-900/60 backdrop-blur-glass p-6 md:p-8 shadow-glass-lg"
          >
            {/* Avatar grid */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-6">Team online now</h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-4 gap-4"
              >
                {teamAvatars.map((avatar, i) => (
                  <motion.div
                    key={i}
                    variants={avatarVariants}
                    className="relative flex flex-col items-center gap-2"
                  >
                    <div className={cn(
                      'relative w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-sm font-bold text-white shadow-lg',
                      avatar.gradient
                    )}>
                      {avatar.initials}
                      {avatar.online && (
                        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-aurora-400 border-2 border-midnight-950 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                      )}
                    </div>
                    <span className={cn(
                      'text-[10px] font-medium',
                      avatar.online ? 'text-aurora-400' : 'text-graphite-600'
                    )}>
                      {avatar.online ? 'Online' : 'Away'}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="mt-8 pt-6 border-t border-graphite-800/40">
              <p className="text-2xl font-bold text-white">
                Join <span className="text-cyber-400">14,000+</span> teams
              </p>
              <p className="text-sm text-graphite-400 mt-1">
                Live collaboration across 4 time zones
              </p>
              <a href="/auth/register">
                <Button size="lg" className="mt-4 w-full gap-2 bg-cyber-600 hover:bg-cyber-500 text-white shadow-lg shadow-cyber-500/20">
                  Start Collaborating <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
