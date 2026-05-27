import { useState } from 'react'
import { motion } from 'framer-motion'
import { authService } from '../api/auth'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()
  const [form, setForm] = useState({
    bio: user?.bio || '',
    skills: user?.skills?.join(', ') || '',
    hourly_rate: user?.hourly_rate || '',
    is_freelancer: user?.is_freelancer || false,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = {
      ...form,
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      hourly_rate: form.hourly_rate ? parseFloat(form.hourly_rate) : null,
    }
    await authService.updateMe(data)
  }

  if (!user) return null

  return (
    <div className="mx-auto max-w-2xl px-6 py-22">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <h1 className="font-mono text-xl font-bold text-zinc-100">Profile</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800 text-lg font-medium text-zinc-200">
              {user.username[0].toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-200">{user.username}</p>
              <p className="text-xs text-zinc-500">{user.email}</p>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">Bio</label>
            <textarea
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="input-field min-h-[100px] resize-y"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">Skills (comma-separated)</label>
            <input
              type="text"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              className="input-field"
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
              />
            </div>
            <div className="flex items-end pb-2.5">
              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={form.is_freelancer}
                  onChange={(e) => setForm({ ...form, is_freelancer: e.target.checked })}
                  className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-zinc-100 focus:ring-zinc-600"
                />
                <span className="text-xs text-zinc-400">Available as freelancer</span>
              </label>
            </div>
          </div>
          <button type="submit" className="btn-primary">Save Changes</button>
        </form>
      </motion.div>
    </div>
  )
}
