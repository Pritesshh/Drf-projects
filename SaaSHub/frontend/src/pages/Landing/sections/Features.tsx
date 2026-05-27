import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

const tasks = [
  { title: 'Design system audit', label: 'Design', color: 'bg-cyber-500' },
  { title: 'API rate limiting', label: 'Backend', color: 'bg-emerald-500' },
  { title: 'User onboarding flow', label: 'Frontend', color: 'bg-nebula-400' },
  { title: 'Dashboard analytics', label: 'Feature', color: 'bg-cyber-500' },
  { title: 'Notification service', label: 'Backend', color: 'bg-emerald-500' },
  { title: 'Auth module', label: 'Security', color: 'bg-nebula-400' },
  { title: 'Database migration', label: 'Ops', color: 'bg-cyber-500' },
  { title: 'Email templates', label: 'Design', color: 'bg-emerald-500' },
]

const connections = [
  { from: { x: 0, y: 0 }, to: { x: 60, y: -20 } },
  { from: { x: 0, y: 0 }, to: { x: -40, y: 30 } },
  { from: { x: 0, y: 0 }, to: { x: 40, y: 40 } },
  { from: { x: 0, y: 0 }, to: { x: -60, y: -10 } },
]

const tiers = [
  { name: 'Admin', count: 3, color: 'bg-cyber-500', perms: ['Full access', 'Billing', 'Team management'] },
  { name: 'Editor', count: 12, color: 'bg-emerald-500', perms: ['Create tasks', 'Edit projects', 'Invite members'] },
  { name: 'Viewer', count: 24, color: 'bg-nebula-400', perms: ['View only', 'Comment', 'Export'] },
]

const integrations = [
  { name: 'Slack', color: 'bg-[#4A154B]' },
  { name: 'GitHub', color: 'bg-[#333]' },
  { name: 'Figma', color: 'bg-[#F24E1E]' },
  { name: 'Jira', color: 'bg-[#0052CC]' },
  { name: 'Vercel', color: 'bg-[#000]' },
  { name: 'Notion', color: 'bg-[#000]' },
]

export function Features() {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/3 -left-48 w-[500px] h-[500px] bg-cyber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-36 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nebula-500/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full border border-cyber-500/20 bg-cyber-500/10 text-cyber-300 text-xs font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Everything you need to{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-400 to-emerald-400">ship faster</span>
          </h2>
          <p className="mt-4 text-lg text-silver-400/60 max-w-2xl mx-auto">
            From planning to deployment — every tool your team needs to move at startup speed.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-12 gap-4"
        >
          {/* Card 1: Project Planning — Mini Kanban */}
          <motion.div
            variants={item}
            className="col-span-1 md:col-span-7 row-span-2 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-6 md:p-8 hover:bg-white/[0.05] transition-colors duration-300"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1 h-6 bg-cyber-500 rounded-full" />
              <h3 className="text-lg font-semibold text-white">Project Planning</h3>
            </div>
            <p className="text-sm text-silver-400/60 mb-6">
              Drag-and-drop Kanban boards that make project status instantly visible.
            </p>
            <div className="grid grid-cols-3 gap-3">
              {['Backlog', 'In Progress', 'Done'].map((col, ci) => (
                <div key={col} className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-medium text-silver-400/80">{col}</span>
                    <span className="text-[10px] text-silver-500/60">
                      {tasks.filter((_, i) => i % 3 === ci).length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {tasks.filter((_, i) => i % 3 === ci).map((task) => (
                      <div
                        key={task.title}
                        className="rounded-lg bg-white/[0.04] border border-white/5 p-2.5"
                      >
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className={cn('w-1.5 h-1.5 rounded-full', task.color)} />
                          <span className="text-[9px] text-silver-500/70">{task.label}</span>
                        </div>
                        <p className="text-[11px] text-silver-300/90 leading-tight">{task.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Real-time Sync */}
          <motion.div
            variants={item}
            className="col-span-1 md:col-span-5 row-span-1 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-6 md:p-8 hover:bg-white/[0.05] transition-colors duration-300"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1 h-6 bg-emerald-500 rounded-full" />
              <h3 className="text-lg font-semibold text-white">Real-time Sync</h3>
            </div>
            <p className="text-sm text-silver-400/60 mb-6">
              Live updates across every device — zero latency.
            </p>
            <div className="relative flex items-center justify-center h-20">
              <div className="absolute w-3 h-3 bg-cyber-500 rounded-full shadow-[0_0_12px_rgba(0,217,255,0.4)]" />
              {connections.map((conn, i) => (
                <div key={i}>
                  <div
                    className="absolute w-2 h-2 bg-emerald-400/60 rounded-full"
                    style={{
                      left: `calc(50% + ${conn.to.x}px)`,
                      top: `calc(50% + ${conn.to.y}px)`,
                      animation: `ambient-float ${2 + i * 0.5}s ease-in-out infinite`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line
                      x1="50%"
                      y1="50%"
                      x2={`calc(50% + ${conn.to.x}px)`}
                      y2={`calc(50% + ${conn.to.y}px)`}
                      stroke="rgba(0,217,255,0.15)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Role Permissions */}
          <motion.div
            variants={item}
            className="col-span-1 md:col-span-5 row-span-1 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-6 md:p-8 hover:bg-white/[0.05] transition-colors duration-300"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1 h-6 bg-nebula-400 rounded-full" />
              <h3 className="text-lg font-semibold text-white">Role Permissions</h3>
            </div>
            <p className="text-sm text-silver-400/60 mb-5">
              Granular access control for every team member.
            </p>
            <div className="space-y-3">
              {tiers.map((tier) => (
                <div key={tier.name} className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={cn('w-2 h-2 rounded-full', tier.color)} />
                      <span className="text-xs font-medium text-white">{tier.name}</span>
                    </div>
                    <span className="text-[10px] text-silver-500/70">{tier.count} users</span>
                  </div>
                  <div className="flex gap-1.5">
                    {tier.perms.map((p) => (
                      <span
                        key={p}
                        className="px-1.5 py-0.5 rounded-md bg-white/[0.04] text-[9px] text-silver-400/70 border border-white/5"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Analytics */}
          <motion.div
            variants={item}
            className="col-span-1 md:col-span-4 row-span-1 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-6 md:p-8 hover:bg-white/[0.05] transition-colors duration-300"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1 h-6 bg-cyber-500 rounded-full" />
              <h3 className="text-lg font-semibold text-white">Analytics</h3>
            </div>
            <p className="text-sm text-silver-400/60 mb-6">
              Data-driven insights at a glance.
            </p>
            <div className="flex items-end gap-2 h-24">
              {[35, 55, 45, 75, 60, 90, 70, 50, 80, 65, 95, 85].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    background: i % 2 === 0
                      ? 'linear-gradient(to top, rgba(0,217,255,0.4), rgba(0,217,255,0.1))'
                      : 'linear-gradient(to top, rgba(34,197,94,0.4), rgba(34,197,94,0.1))',
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Card 5: API Access */}
          <motion.div
            variants={item}
            className="col-span-1 md:col-span-4 row-span-1 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-6 md:p-8 hover:bg-white/[0.05] transition-colors duration-300"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1 h-6 bg-emerald-500 rounded-full" />
              <h3 className="text-lg font-semibold text-white">API Access</h3>
            </div>
            <p className="text-sm text-silver-400/60 mb-4">
              RESTful API with granular webhooks.
            </p>
            <div className="rounded-xl bg-midnight-950/80 border border-white/5 p-4 font-mono text-[11px] leading-relaxed">
              <span className="text-emerald-400">$ curl</span>{' '}
              <span className="text-cyber-400">-X POST</span>{' '}
              <span className="text-silver-400">https://api.saashub.io/v1/tasks</span>
              <br />
              <span className="text-silver-500">  -H</span>{' '}
              <span className="text-emerald-400/80">&quot;Authorization: Bearer ...&quot;</span>
              <br />
              <span className="text-silver-500">  -d</span>{' '}
              <span className="text-cyber-400/80">{`'{"title":"New Task"}'`}</span>
              <br />
              <span className="text-emerald-400">{'=> 201 Created'}</span>
            </div>
          </motion.div>

          {/* Card 6: Integrations */}
          <motion.div
            variants={item}
            className="col-span-1 md:col-span-4 row-span-1 rounded-3xl backdrop-blur-xl border border-white/5 bg-white/[0.03] p-6 md:p-8 hover:bg-white/[0.05] transition-colors duration-300"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1 h-6 bg-nebula-400 rounded-full" />
              <h3 className="text-lg font-semibold text-white">Integrations</h3>
            </div>
            <p className="text-sm text-silver-400/60 mb-6">
              Connect with your favorite tools.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {integrations.map((int, i) => (
                <div key={int.name} className="relative">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center text-[9px] font-bold text-white/80 border border-white/10',
                      int.color
                    )}
                  >
                    {int.name.slice(0, 2).toUpperCase()}
                  </div>
                  {i < integrations.length - 1 && (
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-2 h-px bg-gradient-to-r from-white/20 to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
