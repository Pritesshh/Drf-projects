import { useEffect, useState, useCallback } from 'react'
import { create } from 'zustand'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

interface ToastState {
  toasts: Toast[]
  addToast: (message: string, type?: ToastType, duration?: number) => void
  removeToast: (id: string) => void
}

const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  addToast: (message, type = 'info', duration = 2000) => {
    const id = Math.random().toString(36).substring(2, 9)
    set((state) => ({ toasts: [...state.toasts, { id, message, type, duration }] }))
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
    }, duration)
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}))

export const toast = {
  success: (message: string) => useToastStore.getState().addToast(message, 'success'),
  error: (message: string) => useToastStore.getState().addToast(message, 'error'),
  info: (message: string) => useToastStore.getState().addToast(message, 'info'),
  warning: (message: string) => useToastStore.getState().addToast(message, 'warning'),
}

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
}

const borderMap = {
  success: 'border-aurora-500/30',
  error: 'border-magma-500/30',
  info: 'border-nebula-500/30',
  warning: 'border-solar-500/30',
}

const glowMap = {
  success: 'shadow-[0_0_20px_rgba(52,211,153,0.15)]',
  error: 'shadow-[0_0_20px_rgba(244,63,94,0.15)]',
  info: 'shadow-[0_0_20px_rgba(109,94,247,0.15)]',
  warning: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]',
}

const bgMap = {
  success: 'bg-aurora-500/10',
  error: 'bg-magma-500/10',
  info: 'bg-nebula-500/10',
  warning: 'bg-solar-500/10',
}

const textMap = {
  success: 'text-aurora-300',
  error: 'text-magma-300',
  info: 'text-nebula-300',
  warning: 'text-solar-300',
}

function ToastItem({ toast: t, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  const Icon = iconMap[t.type]
  const [progress, setProgress] = useState(100)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => Math.max(0, prev - 100 / (t.duration || 2000) * 16))
    }, 16)
    return () => clearInterval(interval)
  }, [t.duration])

  return (
    <motion.div
      initial={{ opacity: 0, x: 80, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 80, scale: 0.94 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-2xl border ${borderMap[t.type]} ${glowMap[t.type]} bg-graphite-900/95 backdrop-blur-heavy p-4 min-w-[320px] max-w-[420px] shadow-glass-lg`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-1 rounded-xl ${bgMap[t.type]}`}>
          <Icon className={`w-5 h-5 ${textMap[t.type]}`} />
        </div>
        <p className="flex-1 text-sm text-graphite-200 pt-0.5">{t.message}</p>
        <button
          onClick={() => onRemove(t.id)}
          className="p-0.5 rounded-lg text-graphite-500 hover:text-white hover:bg-graphite-800/60 transition-all"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-graphite-800/40">
        <div
          className={`h-full rounded-full transition-all duration-100 ease-linear ${t.type === 'success' ? 'bg-aurora-400' : t.type === 'error' ? 'bg-magma-400' : t.type === 'info' ? 'bg-nebula-400' : 'bg-solar-400'}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  )
}

export function ToastContainer() {
  const { toasts, removeToast } = useToastStore()

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <ToastItem toast={t} onRemove={removeToast} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}
