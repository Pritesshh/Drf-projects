import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useProjectStore } from '@/store/projectStore'
import { toast } from '@/components/common/Toast'

interface ProjectDeleteDialogProps {
  open: boolean
  onClose: () => void
  projectId: number
  projectName: string
}

export function ProjectDeleteDialog({ open, onClose, projectId, projectName }: ProjectDeleteDialogProps) {
  const { deleteProject } = useProjectStore()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await deleteProject(projectId)
      toast.success('Project deleted successfully')
      onClose()
    } catch {
      toast.error('Failed to delete project')
    } finally {
      setIsDeleting(false)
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-midnight-950/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-midnight-900 to-midnight-950 shadow-2xl p-6"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-magma-500/10 border border-magma-500/20 mx-auto mb-4">
              <AlertTriangle className="w-5 h-5 text-magma-400" />
            </div>

            <h2 className="text-lg font-semibold text-white text-center">Delete Project</h2>
            <p className="text-sm text-graphite-400 text-center mt-2">
              Are you sure you want to delete <span className="font-medium text-white">{projectName}</span>? This action cannot be undone. All tasks and data will be permanently removed.
            </p>

            <div className="flex items-center justify-center gap-3 mt-6 pt-4 border-t border-white/[0.06]">
              <Button
                variant="ghost"
                onClick={onClose}
                className="text-graphite-400 hover:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-magma-500/20 border border-magma-500/30 text-magma-300 hover:bg-magma-500/30 disabled:opacity-40"
              >
                {isDeleting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-magma-300/30 border-t-magma-300 rounded-full animate-spin" />
                    Deleting...
                  </span>
                ) : (
                  'Delete Project'
                )}
              </Button>
            </div>

            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-xl text-graphite-500 hover:text-white hover:bg-white/[0.06] transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
