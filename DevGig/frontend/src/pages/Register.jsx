import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const roles = [
  { value: 'freelancer', label: 'I\'m a freelancer', desc: 'Looking for work' },
  { value: 'client', label: 'I\'m a client', desc: 'Hiring talent' },
]

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'freelancer' })
  const [error, setError] = useState('')
  const [focused, setFocused] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      const msg = err.response?.data
      setError(msg?.username?.[0] || msg?.email?.[0] || msg?.password?.[0] || msg?.detail || 'Registration failed')
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-sm items-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full"
      >
        <div className="mb-10">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="font-mono text-2xl font-bold tracking-tight text-zinc-100"
          >
            Create account
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mt-2 text-sm text-zinc-500"
          >
            to get started with DevGig
          </motion.p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border border-red-900/50 bg-red-950/20 px-4 py-3 text-xs text-red-400"
            >
              {error}
            </motion.div>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            {roles.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setForm({ ...form, role: r.value })}
                className={`rounded-lg border px-4 py-3 text-left transition-all ${
                  form.role === r.value
                    ? 'border-zinc-600 bg-zinc-800/40'
                    : 'border-zinc-800 bg-transparent hover:border-zinc-700'
                }`}
              >
                <span className="block text-xs font-medium text-zinc-200">{r.label}</span>
                <span className="mt-0.5 block text-[10px] text-zinc-500">{r.desc}</span>
              </button>
            ))}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">
              Username
            </label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              onFocus={() => setFocused('username')}
              onBlur={() => setFocused(null)}
              className={`input-field ${focused === 'username' ? 'border-zinc-600 ring-1 ring-zinc-600' : ''}`}
              placeholder="Choose a username"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused(null)}
              className={`input-field ${focused === 'email' ? 'border-zinc-600 ring-1 ring-zinc-600' : ''}`}
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              onFocus={() => setFocused('password')}
              onBlur={() => setFocused(null)}
              className={`input-field ${focused === 'password' ? 'border-zinc-600 ring-1 ring-zinc-600' : ''}`}
              placeholder="Create a password"
              required
              minLength={8}
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="btn-primary w-full"
          >
            Create Account
          </motion.button>
        </form>
        <p className="mt-8 text-center text-xs text-zinc-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-zinc-400 underline underline-offset-2 transition-colors hover:text-zinc-200"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
