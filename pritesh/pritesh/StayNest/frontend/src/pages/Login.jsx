import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, Building2 } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(username, password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid username or password')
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
            <h1 className="text-3xl font-bold text-cream-50 mb-2">Welcome back</h1>
            <p className="text-cream-400">Sign in to manage your bookings</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
              >
                {error}
              </motion.div>
            )}

            <div>
              <label className="block text-sm text-cream-400 mb-2.5 font-medium">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-night-800 border border-cream-50/10 rounded-xl px-4 py-3.5 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/40 focus:ring-1 focus:ring-cream-500/20 transition-all"
                placeholder="Enter your username"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-cream-400 mb-2.5 font-medium">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-night-800 border border-cream-50/10 rounded-xl px-4 py-3.5 pr-12 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/40 focus:ring-1 focus:ring-cream-500/20 transition-all"
                  placeholder="Enter your password"
                  required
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
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight size={18} />}
            </Button>
          </form>

          <p className="text-center text-cream-500 text-sm mt-8">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-cream-300 hover:text-cream-50 font-semibold transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </motion.div>
     </div>
    </PageTransition>
  )
}
