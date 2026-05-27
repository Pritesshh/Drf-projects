import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Trash2, Archive, MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { toast } from '@/components/common/Toast'

interface AdminProject {
  id: number
  name: string
  key: string
  lead: string
  status: 'active' | 'archived' | 'completed'
  tasks: number
  members: number
  created: string
  color: string
}

const mockProjects: AdminProject[] = [
  { id: 1, name: 'Backend Core API', key: 'BEC', lead: 'Alex Chen', status: 'active', tasks: 42, members: 4, created: 'Jan 15, 2026', color: '#7c5cbf' },
  { id: 2, name: 'Frontend Revamp', key: 'FR', lead: 'Sarah Kim', status: 'active', tasks: 28, members: 3, created: 'Feb 1, 2026', color: '#06d6a0' },
  { id: 3, name: 'Mobile App v2', key: 'MAV', lead: 'Emily Zhao', status: 'active', tasks: 15, members: 2, created: 'Mar 1, 2026', color: '#ffd166' },
  { id: 4, name: 'QA Automation', key: 'QA', lead: 'Marcus Lee', status: 'active', tasks: 22, members: 3, created: 'Apr 1, 2026', color: '#ef476f' },
  { id: 5, name: 'Infra Migration', key: 'INF', lead: 'James Park', status: 'active', tasks: 35, members: 2, created: 'May 1, 2026', color: '#06b6d4' },
  { id: 6, name: 'Legacy Dashboard', key: 'LD', lead: 'Priya Patel', status: 'completed', tasks: 8, members: 1, created: 'Jan 1, 2026', color: '#7c5cbf' },
  { id: 7, name: 'Data Pipeline', key: 'DP', lead: 'David Kim', status: 'archived', tasks: 12, members: 2, created: 'Dec 1, 2025', color: '#06d6a0' },
  { id: 8, name: 'Design System', key: 'DS', lead: 'Olivia Martinez', status: 'archived', tasks: 6, members: 1, created: 'Nov 15, 2025', color: '#ffd166' },
]

const statusBadge: Record<string, string> = {
  active: 'text-aurora-400 bg-aurora-500/10 border-aurora-500/20',
  completed: 'text-nebula-400 bg-nebula-500/10 border-nebula-500/20',
  archived: 'text-graphite-500 bg-graphite-800/30 border-graphite-700/30',
}

export function ProjectTable() {
  const [search, setSearch] = useState('')
  const [projects, setProjects] = useState(mockProjects)

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.key.toLowerCase().includes(search.toLowerCase()) ||
    p.lead.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = (id: number) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
    toast.success('Project deleted successfully')
  }

  const handleArchive = (id: number) => {
    setProjects((prev) => prev.map((p) =>
      p.id === id ? { ...p, status: (p.status === 'archived' ? 'active' : 'archived') as any } : p
    ))
    const p = projects.find((x) => x.id === id)
    toast.success(p?.status === 'archived' ? 'Project restored successfully' : 'Project archived successfully')
  }

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite-500" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects by name, key, or lead..."
          className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-graphite-600"
        />
      </div>

      <div className="overflow-x-auto rounded-3xl border border-white/[0.04] bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-[12px]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.04]">
              {['Project', 'Lead', 'Status', 'Tasks', 'Members', 'Created', 'Actions'].map((h) => (
                <th key={h} className="text-left text-xs font-medium text-graphite-500 px-4 py-3.5 first:pl-6 last:pr-6">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((project, i) => (
              <motion.tr
                key={project.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="border-b border-white/[0.02] last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-4 py-3.5 first:pl-6">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-xl border border-white/[0.06] bg-white/[0.03] shrink-0">
                      <span className="text-xs font-bold" style={{ color: project.color }}>{project.key}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{project.name}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-sm text-graphite-400">{project.lead}</td>
                <td className="px-4 py-3.5">
                  <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full border capitalize', statusBadge[project.status])}>
                    {project.status}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-sm text-graphite-300">{project.tasks}</td>
                <td className="px-4 py-3.5 text-sm text-graphite-300">{project.members}</td>
                <td className="px-4 py-3.5 text-sm text-graphite-400">{project.created}</td>
                <td className="px-4 py-3.5 last:pr-6">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleArchive(project.id)}
                      className="p-1.5 rounded-xl text-graphite-500 hover:text-solar-400 hover:bg-solar-500/10 transition-all"
                      title={project.status === 'archived' ? 'Restore project' : 'Archive project'}
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="p-1.5 rounded-xl text-graphite-500 hover:text-magma-400 hover:bg-magma-500/10 transition-all"
                      title="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-sm text-graphite-500">No projects found</div>
        )}
      </div>

      <p className="text-xs text-graphite-600">{filtered.length} of {projects.length} projects</p>
    </div>
  )
}
