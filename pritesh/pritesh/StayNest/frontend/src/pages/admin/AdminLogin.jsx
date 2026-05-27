import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'

export default function AdminLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(username, password)
      navigate('/admin/dashboard')
    } catch {
      setError('Invalid admin credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-night-950 px-4">
      <div className="absolute inset-0 bg-gradient-radial from-cream-500/5 via-transparent to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-sm"
      >
        <div className="bg-night-900/80 border border-cream-50/5 rounded-3xl p-8 shadow-premium-lg backdrop-blur-2xl">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cream-400 to-cream-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cream-500/20">
              <Shield size={24} className="text-night-950" />
            </div>
            <h1 className="text-2xl font-bold text-cream-50 mb-1">Admin Login</h1>
            <p className="text-cream-500 text-sm">StayNest management portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center">
                {error}
              </div>
            )}
            <div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-night-800 border border-cream-50/5 rounded-xl px-4 py-3 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/30 transition-all"
                placeholder="Username"
                required
              />
            </div>
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-night-800 border border-cream-50/5 rounded-xl px-4 py-3 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-cream-500/30 transition-all"
                placeholder="Password"
                required
              />
            </div>
            <Button type="submit" disabled={loading} className="w-full" size="lg">
              {loading ? 'Authenticating...' : 'Sign in to admin'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-cream-50/5 text-center">
            <a href="/" className="text-cream-500 hover:text-cream-300 text-sm transition-colors">
              Back to main site
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
