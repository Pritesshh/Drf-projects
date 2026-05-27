import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [focused, setFocused] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await login(form)
      navigate('/dashboard')
    } catch {
      setError('Invalid credentials')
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
            Sign in
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mt-2 text-sm text-zinc-500"
          >
            to continue to DevGig
          </motion.p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-lg border border-red-900/50 bg-red-950/20 px-4 py-3 text-xs text-red-400"
            >
              {error}
            </motion.div>
          )}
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
              placeholder="Enter your username"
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
              placeholder="Enter your password"
              required
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="btn-primary w-full"
          >
            Sign In
          </motion.button>
        </form>
        <p className="mt-8 text-center text-xs text-zinc-600">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-medium text-zinc-400 underline underline-offset-2 transition-colors hover:text-zinc-200"
          >
            Create one
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
