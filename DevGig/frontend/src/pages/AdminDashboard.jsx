import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { adminService } from '../api/admin'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }

function StatCard({ label, value }) {
  return (
    <motion.div variants={item} className="card">
      <p className="font-mono text-xl font-bold text-zinc-100">{value}</p>
      <p className="mt-1 text-xs text-zinc-600">{label}</p>
    </motion.div>
  )
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({})

  useEffect(() => {
    adminService.dashboard().then((res) => setStats(res.data))
  }, [])

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-mono text-xl font-bold text-zinc-100">Admin</h1>
        <p className="mt-1 text-sm text-zinc-500">Platform overview</p>
      </motion.div>
      <motion.div variants={container} initial="hidden" animate="show" className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Users" value={stats.total_users || 0} />
        <StatCard label="Freelancers" value={stats.freelancers || 0} />
        <StatCard label="Clients" value={stats.clients || 0} />
        <StatCard label="Banned Users" value={stats.banned_users || 0} />
        <StatCard label="Verified Freelancers" value={stats.verified_freelancers || 0} />
        <StatCard label="Pending Verification" value={stats.pending_verification || 0} />
      </motion.div>
      <div className="flex gap-4">
        <Link to="/admin/users" className="btn-primary text-xs">Manage Users</Link>
        <Link to="/admin/freelancers" className="btn-outline text-xs">Verify Freelancers</Link>
      </div>
    </div>
  )
}
