import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, UserPlus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/common/Toast'

interface InviteMemberModalProps {
  open: boolean
  onClose: () => void
  projectId: number
}

const roleOptions = [
  { value: 'member', label: 'Member', desc: 'Can view and edit tasks' },
  { value: 'manager', label: 'Manager', desc: 'Can manage project settings' },
  { value: 'viewer', label: 'Viewer', desc: 'Read-only access' },
]

export function InviteMemberModal({ open, onClose, projectId }: InviteMemberModalProps) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('member')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInvite = async () => {
    if (!email.trim()) return
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800))
    toast.success(`Invitation sent to ${email}`)
    setIsSubmitting(false)
    setEmail('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-midnight-950/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-midnight-900 to-midnight-950 shadow-2xl p-6"
          >
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-80 h-24 bg-aurora-500/8 rounded-full blur-[80px]" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-aurora-500/10 border border-aurora-500/20">
                    <UserPlus className="w-5 h-5 text-aurora-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">Invite Members</h2>
                    <p className="text-sm text-graphite-400">Add people to your project</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl text-graphite-500 hover:text-white hover:bg-white/[0.06] transition-all">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-graphite-300 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite-500" />
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="colleague@company.com"
                      className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-graphite-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-graphite-300 mb-2">Role</label>
                  <div className="space-y-2">
                    {roleOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setRole(opt.value)}
                        className={`w-full flex items-center gap-3 p-3 rounded-2xl border transition-all duration-200 text-left ${
                          role === opt.value
                            ? 'border-aurora-500/30 bg-aurora-500/10'
                            : 'border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          role === opt.value ? 'border-aurora-400' : 'border-graphite-600'
                        }`}>
                          {role === opt.value && <div className="w-2 h-2 rounded-full bg-aurora-400" />}
                        </div>
                        <div>
                          <span className="text-sm font-medium text-white">{opt.label}</span>
                          <p className="text-xs text-graphite-500">{opt.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-white/[0.06]">
                <Button variant="ghost" onClick={onClose} className="text-graphite-400 hover:text-white">Cancel</Button>
                <Button
                  onClick={handleInvite}
                  disabled={!email.trim() || isSubmitting}
                  className="bg-aurora-500/20 border border-aurora-500/30 text-aurora-300 hover:bg-aurora-500/30 disabled:opacity-40"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-aurora-300/30 border-t-aurora-300 rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    'Send Invitation'
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
