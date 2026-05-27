import { motion } from 'framer-motion'
import { Users } from 'lucide-react'
import { UserTable } from '@/components/admin/UserTable'

export default function AdminUsers() {
  return (
    <div className="relative min-h-full">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-magma-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-magma-500/10 border border-magma-500/20">
              <Users className="w-5 h-5 text-magma-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">User Management</h1>
              <p className="text-sm text-graphite-400">View, manage, and control all platform users</p>
            </div>
          </div>
        </motion.div>

        <UserTable />
      </div>
    </div>
  )
}
