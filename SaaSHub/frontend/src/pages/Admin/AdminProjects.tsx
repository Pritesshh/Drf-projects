import { motion } from 'framer-motion'
import { FolderKanban } from 'lucide-react'
import { ProjectTable } from '@/components/admin/ProjectTable'

export default function AdminProjects() {
  return (
    <div className="relative min-h-full">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 left-1/3 w-[400px] h-[300px] bg-cyber-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-cyber-500/10 border border-cyber-500/20">
              <FolderKanban className="w-5 h-5 text-cyber-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Project Oversight</h1>
              <p className="text-sm text-graphite-400">Monitor and manage all platform projects</p>
            </div>
          </div>
        </motion.div>

        <ProjectTable />
      </div>
    </div>
  )
}
