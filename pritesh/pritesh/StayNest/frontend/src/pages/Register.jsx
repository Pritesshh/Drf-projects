import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, Building2 } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [form, setForm] = useState({
    username: '', email: '', password: '', first_name: '', last_name: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form)
      navigate('/login')
    } catch (err) {
      const data = err.response?.data
      const msg = data ? Object.values(data).flat().filter(Boolean).join(', ') : 'Registration failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition>
    <div className="min-h-screen flex items-center justify-center py-24 px-4">
      <div className="absolute inset-0 bg-gradient-radial from-beige-500/5 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-noise-soft" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-night-900/70 border border-cream-50/5 rounded-3xl p-8 md:p-10 shadow-premium-lg backdrop-blur-2xl">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cream-400 to-cream-600 flex items-center justify-center shadow-lg shadow-cream-500/20">
                <Building2 size={18} className="text-night-950" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-cream-50">Stay</span>
                <span className="text-cream-400">Nest</span>
              </span>
            </Link>
            <h1 className="text-3xl font-bold text-cream-50 mb-2">Create account</h1>
            <p className="text-cream-400">Start your journey with StayNest</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
              >
                {error}
              </motion.div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-cream-400 mb-2 font-medium">First name</label>
                <input
                  name="first_name"
                  value={form.first_name}
                  onChange={handleChange}
                  className="w-full bg-night-800 border border-cream-50/10 rounded-xl px-4 py-3.5 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/40 focus:ring-1 focus:ring-cream-500/20 transition-all"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm text-cream-400 mb-2 font-medium">Last name</label>
                <input
                  name="last_name"
                  value={form.last_name}
                  onChange={handleChange}
                  className="w-full bg-night-800 border border-cream-50/10 rounded-xl px-4 py-3.5 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/40 focus:ring-1 focus:ring-cream-500/20 transition-all"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-cream-400 mb-2 font-medium">Username *</label>
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                className="w-full bg-night-800 border border-cream-50/10 rounded-xl px-4 py-3.5 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/40 focus:ring-1 focus:ring-cream-500/20 transition-all"
                placeholder="johndoe"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-cream-400 mb-2 font-medium">Email *</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full bg-night-800 border border-cream-50/10 rounded-xl px-4 py-3.5 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/40 focus:ring-1 focus:ring-cream-500/20 transition-all"
                placeholder="john@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-cream-400 mb-2 font-medium">Password *</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  className="w-full bg-night-800 border border-cream-50/10 rounded-xl px-4 py-3.5 pr-12 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/40 focus:ring-1 focus:ring-cream-500/20 transition-all"
                  placeholder="Min 6 characters"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-cream-500 hover:text-cream-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full" size="lg">
              {loading ? 'Creating account...' : 'Create account'}
              {!loading && <ArrowRight size={18} />}
            </Button>
          </form>

          <p className="text-center text-cream-500 text-sm mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-cream-300 hover:text-cream-50 font-semibold transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
     </div>
    </PageTransition>
  )
}
