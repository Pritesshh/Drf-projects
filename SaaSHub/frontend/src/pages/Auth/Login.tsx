import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/store/authStore'
import { toast } from '@/components/common/Toast'

export default function Login() {
  const navigate = useNavigate()
  const { login, isLoading, error, clearError } = useAuthStore()
  const [showPw, setShowPw] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.email) e.email = 'Required'
    if (!form.password) e.password = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearError()
    if (!validate()) return
    try {
      await login(form.email, form.password)
      toast.success('Login Successful')
      navigate('/dashboard')
    } catch {}
  }

  return (
    <div className="min-h-screen flex bg-midnight-950">
      {/* Left */}
      <div className="hidden lg:flex flex-1 flex-col justify-center px-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-nebula-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-nebula-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyber-500/5 rounded-full blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-nebula-200 to-cyber-300 bg-clip-text text-transparent">
            SaaSHub
          </h1>
          <p className="mt-4 text-xl text-graphite-400 max-w-md">
            Enterprise project management for modern teams
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-12 flex gap-3">
          {['Glass Design', 'Cinematic UI', 'Premium SaaS'].map((t) => (
            <span key={t} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-graphite-900/60 border border-graphite-800/50 text-graphite-300">
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Right */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-8 space-y-8 shadow-glass-lg">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-white">Welcome back</h2>
              <p className="text-sm text-graphite-400">Sign in to your workspace</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input label="Email" type="email" placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
              <div className="relative">
                <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Enter your password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={errors.password} />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-[42px] text-graphite-400 hover:text-graphite-200 transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end -mt-3">
                <Link to="/auth/forgot-password" className="text-xs text-graphite-500 hover:text-nebula-400 transition-colors">
                  Forgot password?
                </Link>
              </div>
              {error && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-magma-400 bg-magma-500/10 border border-magma-500/20 rounded-2xl px-4 py-2">
                  {error}
                </motion.p>
              )}
              <Button type="submit" className="w-full h-12 text-base gap-2" loading={isLoading}>
                Sign in <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
            <p className="text-center text-sm text-graphite-400">
              Don't have an account?{' '}
              <Link to="/auth/register" className="text-nebula-400 hover:text-nebula-300 transition-colors font-medium">Create one</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
