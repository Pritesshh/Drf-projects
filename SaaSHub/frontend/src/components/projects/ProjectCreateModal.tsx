import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useProjectStore } from '@/store/projectStore'
import { toast } from '@/components/common/Toast'

interface ProjectCreateModalProps {
  open: boolean
  onClose: () => void
  editProject?: { id: number; name: string; description?: string; key: string } | null
}

export function ProjectCreateModal({ open, onClose, editProject }: ProjectCreateModalProps) {
  const { createProject, updateProject } = useProjectStore()
  const [name, setName] = useState(editProject?.name ?? '')
  const [key, setKey] = useState(editProject?.key ?? '')
  const [description, setDescription] = useState(editProject?.description ?? '')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isEditing = !!editProject

  const generateKey = (val: string) => {
    return val.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)
  }

  const handleNameChange = (val: string) => {
    setName(val)
    if (!isEditing && !editProject) {
      setKey(generateKey(val))
    }
  }

  const handleSubmit = async () => {
    if (!name.trim()) return
    setIsSubmitting(true)
    try {
      if (isEditing && editProject) {
        await updateProject(editProject.id, { name: name.trim(), description: description.trim() || undefined })
        toast.success('Project updated successfully')
      } else {
        await createProject({ name: name.trim(), key: key || generateKey(name), description: description.trim() || undefined })
        toast.success('Project created successfully')
      }
      onClose()
      setName('')
      setKey('')
      setDescription('')
    } catch {
      toast.error(isEditing ? 'Failed to update project' : 'Failed to create project')
    } finally {
      setIsSubmitting(false)
    }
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-midnight-950/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-midnight-900 to-midnight-950 shadow-2xl"
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-nebula-500/10 rounded-full blur-[80px]" />

            <div className="relative z-10 p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {isEditing ? 'Edit Project' : 'Create Project'}
                  </h2>
                  <p className="text-sm text-graphite-400 mt-1">
                    {isEditing ? 'Update your project details' : 'Start a new project for your team'}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-graphite-500 hover:text-white hover:bg-white/[0.06] transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-graphite-300 mb-1.5">Project Name</label>
                  <Input
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g. Frontend Revamp"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-graphite-600"
                  />
                </div>

                {!isEditing && (
                  <div>
                    <label className="block text-sm font-medium text-graphite-300 mb-1.5">Project Key</label>
                    <Input
                      value={key}
                      onChange={(e) => setKey(generateKey(e.target.value))}
                      placeholder="e.g. FR"
                      maxLength={5}
                      className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-graphite-600 font-mono uppercase"
                    />
                    <p className="text-xs text-graphite-500 mt-1">Used in task IDs (e.g. FR-42)</p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-graphite-300 mb-1.5">Description</label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your project..."
                    rows={4}
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-graphite-600 resize-none"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-white/[0.06]">
                <Button
                  variant="ghost"
                  onClick={onClose}
                  className="text-graphite-400 hover:text-white"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!name.trim() || isSubmitting}
                  className="bg-nebula-500/20 border border-nebula-500/30 text-nebula-300 hover:bg-nebula-500/30 disabled:opacity-40"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-nebula-300/30 border-t-nebula-300 rounded-full animate-spin" />
                      {isEditing ? 'Updating...' : 'Creating...'}
                    </span>
                  ) : (
                    isEditing ? 'Update Project' : 'Create Project'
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
