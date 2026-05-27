import { motion } from 'framer-motion'
import { User, Palette, ShieldAlert, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { useAuthStore } from '@/store/authStore'

export default function Settings() {
  const { user } = useAuthStore()

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-3xl animate-reveal-up">
      <div>
        <h1 className="text-3xl font-semibold text-white">Settings</h1>
        <p className="text-graphite-400 mt-1">Manage your workspace preferences</p>
      </div>

      <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-nebula-500/20 flex items-center justify-center"><User className="w-5 h-5 text-nebula-400" /></div>
          <div><h2 className="text-lg font-semibold text-white">Profile</h2><p className="text-sm text-graphite-400">Your personal information</p></div>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Display Name" defaultValue={user?.display_name || ''} />
          <Input label="Email" defaultValue={user?.email || ''} disabled />
          <Input label="Username" defaultValue={user?.username || ''} className="col-span-2" />
        </div>
        <Textarea label="Bio" defaultValue={user?.bio || ''} placeholder="Tell us about yourself..." />
        <div className="flex justify-end"><Button className="gap-2"><Save className="w-4 h-4" />Save Changes</Button></div>
      </div>

      <div className="rounded-3xl border border-graphite-800/50 bg-graphite-900/70 backdrop-blur-glass p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-nebula-500/20 flex items-center justify-center"><Palette className="w-5 h-5 text-nebula-400" /></div>
          <div><h2 className="text-lg font-semibold text-white">Appearance</h2><p className="text-sm text-graphite-400">Customize your interface</p></div>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div><p className="text-sm font-medium text-graphite-200">Theme</p><p className="text-xs text-graphite-500 mt-0.5">Dark mode is enabled by default</p></div>
          <div className="px-3 py-1.5 rounded-xl bg-nebula-500/20 border border-nebula-500/30 text-sm text-nebula-400">Dark</div>
        </div>
      </div>

      <div className="rounded-3xl border border-magma-500/20 bg-graphite-900/70 backdrop-blur-glass p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-magma-500/20 flex items-center justify-center"><ShieldAlert className="w-5 h-5 text-magma-400" /></div>
          <div><h2 className="text-lg font-semibold text-white">Danger Zone</h2><p className="text-sm text-graphite-400">Irreversible actions</p></div>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div><p className="text-sm font-medium text-graphite-200">Delete Account</p><p className="text-xs text-graphite-500 mt-0.5">Permanently delete your account and all data</p></div>
          <Button variant="danger" size="sm">Delete Account</Button>
        </div>
      </div>
    </motion.div>
  )
}
