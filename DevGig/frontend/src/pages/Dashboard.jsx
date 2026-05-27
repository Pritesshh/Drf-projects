import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { freelancerService } from '../api/freelancers'
import { gigService } from '../api/gigs'
import { useAuth } from '../context/AuthContext'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }

function Stat({ label, value }) {
  return (
    <motion.div variants={item} className="card">
      <p className="font-mono text-xl font-bold text-zinc-100">{value}</p>
      <p className="mt-1 text-xs text-zinc-600">{label}</p>
    </motion.div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const [data, setData] = useState({ saved_freelancers: [], my_gigs: [], recent_proposals: [], stats: {} })

  useEffect(() => {
    freelancerService.dashboard().then((res) => setData(res.data)).catch(() => {
      Promise.all([gigService.myGigs(), gigService.myProposals(), freelancerService.saved()])
        .then(([gigs, proposals, saved]) => setData({
          my_gigs: gigs.data || [],
          recent_proposals: proposals.data || [],
          saved_freelancers: saved.data || [],
          stats: {
            total_gigs: (gigs.data || []).length,
            total_proposals: (proposals.data || []).length,
            saved_count: (saved.data || []).length,
          }
        }))
    })
  }, [])

  const { saved_freelancers, my_gigs, recent_proposals, stats } = data

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-mono text-xl font-bold text-zinc-100">Dashboard</h1>
          <p className="mt-1 text-sm text-zinc-500">Welcome back, {user?.username}</p>
        </div>
        <Link to="/gigs/new" className="btn-primary text-xs">Post a Gig</Link>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="mb-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Active Gigs" value={stats.total_gigs || 0} />
        <Stat label="Proposals Received" value={stats.total_proposals || 0} />
        <Stat label="Saved Freelancers" value={stats.saved_count || 0} />
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div variants={container} initial="hidden" animate="show">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">My Gigs</h2>
            <Link to="/gigs" className="text-xs text-zinc-600 hover:text-zinc-400">View all</Link>
          </div>
          <div className="space-y-2">
            {my_gigs.length === 0 && <p className="py-6 text-center text-xs text-zinc-600">No gigs posted yet</p>}
            {my_gigs.slice(0, 5).map((g) => (
              <motion.div key={g.id} variants={item}>
                <Link to={`/gigs/${g.id}`} className="flex items-center justify-between rounded-lg border border-zinc-800/50 px-4 py-3 transition-all hover:border-zinc-700/50 hover:bg-zinc-900/30">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-zinc-200">{g.title}</p>
                    <p className="mt-0.5 text-xs text-zinc-600">{new Date(g.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-zinc-400">${g.budget}</span>
                    <span className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                      g.status === 'open' ? 'bg-emerald-500/10 text-emerald-400' :
                      g.status === 'in_progress' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-zinc-800/50 text-zinc-500'
                    }`}>{g.status.replace('_', ' ')}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={container} initial="hidden" animate="show">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">Recent Proposals</h2>
          </div>
          <div className="space-y-2">
            {recent_proposals.length === 0 && <p className="py-6 text-center text-xs text-zinc-600">No proposals yet</p>}
            {recent_proposals.slice(0, 5).map((p) => (
              <motion.div key={p.id} variants={item}>
                <Link to={`/gigs/${p.gig_id}`} className="flex items-center justify-between rounded-lg border border-zinc-800/50 px-4 py-3 transition-all hover:border-zinc-700/50 hover:bg-zinc-900/30">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-zinc-200">{p.gig_title || 'Proposal'}</p>
                    <p className="mt-0.5 text-xs text-zinc-600">by {p.freelancer}</p>
                  </div>
                  <span className="font-mono text-sm text-zinc-400">${p.bid_amount}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">Saved Freelancers</h2>
          <Link to="/freelancers" className="text-xs text-zinc-600 hover:text-zinc-400">Browse all</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saved_freelancers.length === 0 && <p className="col-span-full py-6 text-center text-xs text-zinc-600">No saved freelancers yet</p>}
          {saved_freelancers.slice(0, 3).map((s) => (
            <motion.div key={s.id} variants={item}>
              <Link to={`/freelancers/${s.freelancer.id}`} className="card group flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-sm font-medium text-zinc-200">
                  {s.freelancer.username[0].toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-zinc-200 group-hover:text-zinc-100">{s.freelancer.username}</p>
                  {s.freelancer.hourly_rate && (
                    <p className="text-xs text-zinc-600">${s.freelancer.hourly_rate}/hr</p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
