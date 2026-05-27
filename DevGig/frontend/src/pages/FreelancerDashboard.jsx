import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { freelancerService } from '../api/freelancers'
import { useAuth } from '../context/AuthContext'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } }
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }

export default function FreelancerDashboard() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [proposals, setProposals] = useState([])
  const [stats, setStats] = useState({})
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ bio: '', skills: '', hourly_rate: '', portfolio_links: '', is_visible: true })

  useEffect(() => {
    freelancerService.me().then((res) => {
      const p = res.data.profile
      setProfile(p)
      setProposals(res.data.my_proposals || [])
      setStats(res.data.stats || {})
      setForm({
        bio: p.bio || '',
        skills: (p.skills || []).join(', '),
        hourly_rate: p.hourly_rate || '',
        portfolio_links: (p.portfolio_links || []).join(', '),
        is_visible: p.is_visible !== false,
      })
    })
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const data = {
        bio: form.bio,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        hourly_rate: form.hourly_rate ? parseFloat(form.hourly_rate) : null,
        portfolio_links: form.portfolio_links.split(',').map((s) => s.trim()).filter(Boolean),
        is_visible: form.is_visible,
      }
      const res = await freelancerService.updateProfile(data)
      setProfile(res.data)
    } catch {}
    setSaving(false)
  }

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-mono text-xl font-bold text-zinc-100">Freelancer Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">Manage your profile and proposals</p>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="mb-8 grid gap-4 sm:grid-cols-3">
        <motion.div variants={item} className="card">
          <p className="font-mono text-xl font-bold text-zinc-100">{stats.proposals_sent || 0}</p>
          <p className="mt-1 text-xs text-zinc-600">Proposals Sent</p>
        </motion.div>
        <motion.div variants={item} className="card">
          <p className="font-mono text-xl font-bold text-zinc-100">{stats.active_gigs || 0}</p>
          <p className="mt-1 text-xs text-zinc-600">Active Gigs</p>
        </motion.div>
        <motion.div variants={item} className="card">
          <p className="font-mono text-xl font-bold text-zinc-100">{stats.completed || 0}</p>
          <p className="mt-1 text-xs text-zinc-600">Completed</p>
        </motion.div>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-3"
        >
          <div className="card">
            <h2 className="font-mono text-sm font-semibold text-zinc-100">Edit Profile</h2>
            <form onSubmit={handleSave} className="mt-6 space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-500">Bio</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="input-field min-h-[100px] resize-y"
                  placeholder="Tell clients about yourself..."
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-500">Skills (comma-separated)</label>
                <input
                  type="text"
                  value={form.skills}
                  onChange={(e) => setForm({ ...form, skills: e.target.value })}
                  className="input-field"
                  placeholder="React, Python, Django"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-500">Hourly Rate ($)</label>
                  <input
                    type="number"
                    value={form.hourly_rate}
                    onChange={(e) => setForm({ ...form, hourly_rate: e.target.value })}
                    className="input-field"
                    min={0}
                    step={0.5}
                  />
                </div>
                <div className="flex items-end pb-2.5">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={form.is_visible}
                      onChange={(e) => setForm({ ...form, is_visible: e.target.checked })}
                      className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-zinc-100 focus:ring-zinc-600"
                    />
                    <span className="text-xs text-zinc-400">Profile visible</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-500">Portfolio Links (comma-separated)</label>
                <input
                  type="text"
                  value={form.portfolio_links}
                  onChange={(e) => setForm({ ...form, portfolio_links: e.target.value })}
                  className="input-field"
                  placeholder="github.com/username, yoursite.com"
                />
              </div>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </motion.button>
            </form>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Proposals Sent
          </h2>
          <div className="space-y-2">
            {proposals.length === 0 && (
              <p className="rounded-lg border border-zinc-800/50 px-4 py-6 text-center text-xs text-zinc-600">
                No proposals yet. <Link to="/gigs" className="text-zinc-400 underline underline-offset-2">Browse gigs</Link>
              </p>
            )}
            {proposals.map((p, i) => (
              <motion.div key={p.id} variants={item}>
                <Link
                  to={`/gigs/${p.gig_id}`}
                  className="flex items-center justify-between rounded-lg border border-zinc-800/50 px-4 py-3 transition-all hover:border-zinc-700/50 hover:bg-zinc-900/30"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-zinc-200">{p.gig_title}</p>
                    <p className="mt-0.5 text-xs text-zinc-600">by {p.client}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-zinc-400">${p.bid_amount}</span>
                    <span className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                      p.status === 'open' ? 'bg-emerald-500/10 text-emerald-400' :
                      p.status === 'in_progress' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-zinc-800/50 text-zinc-500'
                    }`}>{p.status.replace('_', ' ')}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
