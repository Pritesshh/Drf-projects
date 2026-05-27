import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { adminService } from '../api/admin'

export default function AdminFreelancers() {
  const [freelancers, setFreelancers] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchFreelancers = () => {
    setLoading(true)
    adminService.freelancers().then((res) => setFreelancers(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { fetchFreelancers() }, [])

  const handleVerify = async (id, verified) => {
    await adminService.verifyFreelancer(id, verified)
    fetchFreelancers()
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <h1 className="font-mono text-xl font-bold text-zinc-100">Verify Freelancers</h1>
        <p className="mt-1.5 text-sm text-zinc-500">{freelancers.length} freelancer profiles</p>
      </motion.div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="h-14 animate-pulse rounded-lg bg-zinc-900/50" />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-800/50">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800/50 text-xs text-zinc-500">
                <th className="px-4 py-3 font-medium">Freelancer</th>
                <th className="px-4 py-3 font-medium">Skills</th>
                <th className="px-4 py-3 font-medium">Rate</th>
                <th className="px-4 py-3 font-medium">Rating</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/30">
              {freelancers.map((f) => (
                <tr key={f.id} className="transition-colors hover:bg-zinc-900/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-xs font-medium text-zinc-200">
                        {(f.full_name || f.username || '?')[0].toUpperCase()}
                      </div>
                      <div>
                        <span className="font-medium text-zinc-200">{f.full_name || f.username}</span>
                        <p className="text-xs text-zinc-600">@{f.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {(f.skills || []).slice(0, 2).map((s) => (
                        <span key={s} className="rounded bg-zinc-800/30 px-1.5 py-0.5 text-[10px] text-zinc-500">{s}</span>
                      ))}
                      {(f.skills || []).length > 2 && <span className="text-[10px] text-zinc-700">+{f.skills.length - 2}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-400">
                    {f.hourly_rate ? `$${parseFloat(f.hourly_rate).toFixed(0)}/hr` : '—'}
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-500">{f.rating ? parseFloat(f.rating).toFixed(1) : '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-medium ${f.is_verified ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                      {f.is_verified ? 'Verified' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleVerify(f.id, !f.is_verified)}
                      className={`rounded px-2.5 py-1 text-[10px] font-medium transition-all ${
                        f.is_verified
                          ? 'text-amber-500 hover:bg-amber-950/20'
                          : 'text-emerald-500 hover:bg-emerald-950/20'
                      }`}
                    >
                      {f.is_verified ? 'Revoke' : 'Approve'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {freelancers.length === 0 && <p className="px-4 py-12 text-center text-xs text-zinc-600">No freelancers found</p>}
        </div>
      )}
    </div>
  )
}
