import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '@/store/authStore'
import { toast } from '@/components/common/Toast'

export default function Register() {
  const navigate = useNavigate()
  const { register, isLoading, error, clearError } = useAuthStore()
  const [showPw, setShowPw] = useState(false)
  const [form, setForm] = useState({ display_name: '', username: '', email: '', password: '', password_confirm: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.display_name) e.display_name = 'Required'
    if (!form.username) e.username = 'Required'
    else if (!/^[a-zA-Z0-9_]+$/.test(form.username)) e.username = 'Only letters, numbers, _'
    if (!form.email) e.email = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.password) e.password = 'Required'
    else if (form.password.length < 8) e.password = 'Min 8 characters'
    if (form.password !== form.password_confirm) e.password_confirm = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearError()
    if (!validate()) return
    try {
      await register(form)
      toast.success('Account Created Successfully')
      navigate('/dashboard')
    } catch {}
  }

  return (
    <div className="min-h-screen flex bg-midnight-950">
      <div className="hidden lg:flex flex-1 flex-col justify-center px-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-cyber-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-cyber-500/5 rounded-full blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-nebula-200 to-cyber-300 bg-clip-text text-transparent">
            SaaSHub
          </h1>
          <p className="mt-4 text-xl text-graphite-400 max-w-md">Join the future of project management</p>
        </motion.div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="w-full max-w-md">
          <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-8 space-y-8 shadow-glass-lg">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-white">Create account</h2>
              <p className="text-sm text-graphite-400">Get started with your free workspace</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Full Name" placeholder="John Doe" value={form.display_name} onChange={(e) => setForm({ ...form, display_name: e.target.value })} error={errors.display_name} />
                <Input label="Username" placeholder="johndoe" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} error={errors.username} />
              </div>
              <Input label="Email" type="email" placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
              <div className="relative">
                <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Create a password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={errors.password} />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-[42px] text-graphite-400 hover:text-graphite-200">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
              </div>
              <Input label="Confirm Password" type="password" placeholder="Repeat your password" value={form.password_confirm} onChange={(e) => setForm({ ...form, password_confirm: e.target.value })} error={errors.password_confirm} />
              {error && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-magma-400 bg-magma-500/10 border border-magma-500/20 rounded-2xl px-4 py-2">{error}</motion.p>
              )}
              <Button type="submit" className="w-full h-12 text-base gap-2" loading={isLoading}>Create account <ArrowRight className="w-4 h-4" /></Button>
            </form>
            <p className="text-center text-sm text-graphite-400">Already have an account? <Link to="/auth/login" className="text-nebula-400 hover:text-nebula-300 transition-colors font-medium">Sign in</Link></p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
