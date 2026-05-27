import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from '@/components/common/Toast'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
    toast.success('Reset link sent to your email')
  }

  return (
    <div className="min-h-screen flex bg-midnight-950">
      {/* Ambient Left */}
      <div className="hidden lg:flex flex-1 flex-col justify-center px-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-nebula-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-nebula-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-solar-500/5 rounded-full blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-nebula-200 to-cyber-300 bg-clip-text text-transparent">
            SaaSHub
          </h1>
          <p className="mt-4 text-xl text-graphite-400 max-w-md">Reset your password securely</p>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-8 space-y-8 shadow-glass-lg">
            {!sent ? (
              <>
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-white">Forgot password?</h2>
                  <p className="text-sm text-graphite-400">No worries. Enter your email and we'll send you a reset link.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <Input
                    label="Email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={!email ? undefined : undefined}
                  />
                  <Button type="submit" className="w-full h-12 text-base gap-2" loading={loading}>
                    <Send className="w-4 h-4" />
                    Send reset link
                  </Button>
                </form>
              </>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4 py-4">
                <div className="w-16 h-16 rounded-2xl bg-aurora-500/20 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-aurora-400" />
                </div>
                <h2 className="text-2xl font-semibold text-white">Check your inbox</h2>
                <p className="text-sm text-graphite-400">
                  We've sent a password reset link to <span className="text-white font-medium">{email}</span>
                </p>
              </motion.div>
            )}

            <div className="text-center">
              <Link
                to="/auth/login"
                className="inline-flex items-center gap-2 text-sm text-graphite-400 hover:text-nebula-300 transition-colors font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to sign in
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
