import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { modalBackdrop, modalContent } from '@/lib/animations'

interface GalleryItem {
  id: string
  content: React.ReactNode
  label?: string
  subtitle?: string
}

interface PreviewModalProps {
  open: boolean
  onClose: () => void
  items: GalleryItem[]
  currentIndex: number
  onNavigate: (index: number) => void
}

export function PreviewModal({ open, onClose, items, currentIndex, onNavigate }: PreviewModalProps) {
  const current = items[currentIndex]

  if (!current) return null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-midnight-950/80 backdrop-blur-2xl"
            onClick={onClose}
          />

          {/* Ambient glow */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nebula-500/8 rounded-full blur-[120px]" />

          {/* Modal */}
          <motion.div
            variants={modalContent}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-4xl"
          >
            {/* Image area */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-midnight-900 to-midnight-950 shadow-2xl">
              <div className="aspect-video relative flex items-center justify-center p-8">
                {current.content}
              </div>

              {/* Info bar */}
              {(current.label || current.subtitle) && (
                <div className="border-t border-white/[0.06] px-6 py-4">
                  {current.label && (
                    <p className="text-sm font-semibold text-white">{current.label}</p>
                  )}
                  {current.subtitle && (
                    <p className="text-xs text-graphite-400 mt-0.5">{current.subtitle}</p>
                  )}
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={() => onNavigate(currentIndex - 1)}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 px-4 py-2 text-sm text-graphite-400 hover:text-white transition-colors disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <div className="flex items-center gap-2">
                {items.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => onNavigate(i)}
                    className={cn(
                      'w-2 h-2 rounded-full transition-all',
                      i === currentIndex ? 'bg-nebula-400 w-6' : 'bg-graphite-600 hover:bg-graphite-500',
                    )}
                  />
                ))}
              </div>

              <button
                onClick={() => onNavigate(currentIndex + 1)}
                disabled={currentIndex === items.length - 1}
                className="flex items-center gap-2 px-4 py-2 text-sm text-graphite-400 hover:text-white transition-colors disabled:opacity-30"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 p-2 rounded-xl text-graphite-400 hover:text-white hover:bg-white/[0.06] transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
