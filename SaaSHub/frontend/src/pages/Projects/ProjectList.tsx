import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, FolderKanban, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectCreateModal } from '@/components/projects/ProjectCreateModal'
import type { Project } from '@/types'

const mockProjects: Project[] = [
  {
    id: 1, name: 'Backend Core API', key: 'BEC', description: 'Building the core REST API infrastructure with authentication, rate limiting, and comprehensive error handling.',
    owner: { id: 1 } as any, lead: null, status: 'active', priority: 'high',
    start_date: '2026-01-15', due_date: '2026-06-30',
    member_count: 4, task_count: 42,
    created_at: '2026-01-15T00:00:00Z', updated_at: '2026-05-23T00:00:00Z',
  },
  {
    id: 2, name: 'Frontend Revamp', key: 'FR', description: 'Complete redesign of the user interface with the new design system and improved UX.',
    owner: { id: 1 } as any, lead: null, status: 'active', priority: 'urgent',
    start_date: '2026-02-01', due_date: '2026-07-15',
    member_count: 3, task_count: 28,
    created_at: '2026-02-01T00:00:00Z', updated_at: '2026-05-23T00:00:00Z',
  },
  {
    id: 3, name: 'Mobile App v2', key: 'MAV', description: 'Second iteration of the mobile application with offline support and push notifications.',
    owner: { id: 1 } as any, lead: null, status: 'planning', priority: 'medium',
    start_date: '2026-03-01', due_date: '2026-09-30',
    member_count: 2, task_count: 15,
    created_at: '2026-03-01T00:00:00Z', updated_at: '2026-05-22T00:00:00Z',
  },
  {
    id: 4, name: 'QA Automation Suite', key: 'QA', description: 'Automated testing pipeline with unit, integration, and E2E tests.',
    owner: { id: 1 } as any, lead: null, status: 'active', priority: 'medium',
    start_date: '2026-04-01', due_date: '2026-08-01',
    member_count: 3, task_count: 22,
    created_at: '2026-04-01T00:00:00Z', updated_at: '2026-05-23T00:00:00Z',
  },
  {
    id: 5, name: 'Infrastructure Migration', key: 'INF', description: 'Migrating cloud infrastructure from AWS to GCP with zero downtime.',
    owner: { id: 1 } as any, lead: null, status: 'active', priority: 'high',
    start_date: '2026-05-01', due_date: '2026-10-01',
    member_count: 2, task_count: 35,
    created_at: '2026-05-01T00:00:00Z', updated_at: '2026-05-23T00:00:00Z',
  },
  {
    id: 6, name: 'Legacy Dashboard', key: 'LD', description: 'Maintenance and bug fixes for the legacy dashboard.',
    owner: { id: 1 } as any, lead: null, status: 'completed', priority: 'low',
    start_date: '2026-01-01', due_date: '2026-03-31',
    member_count: 1, task_count: 8,
    created_at: '2026-01-01T00:00:00Z', updated_at: '2026-04-01T00:00:00Z',
  },
]

export default function ProjectList() {
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)

  const filtered = mockProjects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.key.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="relative min-h-full">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 left-1/3 w-[500px] h-[350px] bg-nebula-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-aurora-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-8 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">Projects</h1>
            <p className="mt-1 text-sm text-graphite-400">{mockProjects.length} total projects</p>
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-nebula-500/20 border border-nebula-500/30 rounded-2xl hover:bg-nebula-500/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </motion.div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite-500" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-graphite-600"
          />
        </div>

        {/* Project grid */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-16 h-16 rounded-3xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4">
              <FolderKanban className="w-7 h-7 text-graphite-500" />
            </div>
            <h3 className="text-lg font-semibold text-graphite-300 mb-1">No projects found</h3>
            <p className="text-sm text-graphite-500 mb-6">
              {search ? 'Try a different search term' : 'Create your first project to get started'}
            </p>
            {!search && (
              <button
                onClick={() => setShowCreate(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-nebula-300 bg-nebula-500/10 border border-nebula-500/20 rounded-2xl hover:bg-nebula-500/20 transition-all"
              >
                <Plus className="w-4 h-4" />
                Create Project
              </button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project as any} index={i} />
            ))}
          </div>
        )}
      </div>

      <ProjectCreateModal open={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  )
}
