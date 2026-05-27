import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { gigService } from '../api/gigs'

export default function GigForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    description: '',
    budget: '',
    skills_required: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = {
      ...form,
      budget: parseFloat(form.budget),
      skills_required: form.skills_required.split(',').map((s) => s.trim()).filter(Boolean),
    }
    const res = await gigService.create(data)
    navigate(`/gigs/${res.data.id}`)
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-22">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <h1 className="font-mono text-xl font-bold text-zinc-100">Post a Gig</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field min-h-[140px] resize-y"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">Budget ($)</label>
            <input
              type="number"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className="input-field"
              required
              min={1}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">Skills (comma-separated)</label>
            <input
              type="text"
              value={form.skills_required}
              onChange={(e) => setForm({ ...form, skills_required: e.target.value })}
              className="input-field"
              placeholder="React, Django, Python"
            />
          </div>
          <button type="submit" className="btn-primary">Post Gig</button>
        </form>
      </motion.div>
    </div>
  )
}
