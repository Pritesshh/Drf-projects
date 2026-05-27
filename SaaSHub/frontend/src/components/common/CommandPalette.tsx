import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Search, LayoutDashboard, FolderKanban, Users, Bell,
  Settings, Shield, Activity, Command, ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useGlobalShortcut } from '@/hooks/useKeyboardShortcuts'
import { useUiStore } from '@/store/uiStore'
import { modalBackdrop, modalContent } from '@/lib/animations'

interface CommandItem {
  id: string
  label: string
  description?: string
  path?: string
  icon: React.ReactNode
  shortcut?: string
  group: string
  action?: () => void
}

const defaultCommands: CommandItem[] = [
  { id: 'go-dashboard', label: 'Go to Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" />, shortcut: 'G D', group: 'Navigation' },
  { id: 'go-projects', label: 'Go to Projects', path: '/projects', icon: <FolderKanban className="w-4 h-4" />, shortcut: 'G P', group: 'Navigation' },
  { id: 'go-team', label: 'Go to Team', path: '/team', icon: <Users className="w-4 h-4" />, shortcut: 'G T', group: 'Navigation' },
  { id: 'go-notifications', label: 'Go to Notifications', path: '/notifications', icon: <Bell className="w-4 h-4" />, shortcut: 'G N', group: 'Navigation' },
  { id: 'go-settings', label: 'Go to Settings', path: '/settings', icon: <Settings className="w-4 h-4" />, shortcut: 'G S', group: 'Navigation' },
  { id: 'go-admin', label: 'Go to Admin Panel', path: '/admin', icon: <Shield className="w-4 h-4" />, shortcut: 'G A', group: 'Navigation' },
  { id: 'toggle-sidebar', label: 'Toggle Sidebar', icon: <ArrowRight className="w-4 h-4" />, shortcut: '⌘B', group: 'Actions', action: () => { useUiStore.getState().toggleSidebar() } },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const toggle = useCallback(() => {
    setOpen((prev) => !prev)
    setQuery('')
    setSelectedIndex(0)
  }, [])

  useGlobalShortcut('k', toggle, { meta: true })
  useGlobalShortcut('k', toggle, { ctrl: true })

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus()
    }
  }, [open])

  const filtered = query.trim()
    ? defaultCommands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.group.toLowerCase().includes(query.toLowerCase()) ||
          (c.description && c.description.toLowerCase().includes(query.toLowerCase()))
      )
    : defaultCommands

  const grouped = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = []
    acc[item.group].push(item)
    return acc
  }, {})

  const flatItems = filtered

  const handleSelect = (item: CommandItem) => {
    if (item.action) {
      item.action()
    } else if (item.path) {
      navigate(item.path)
    }
    setOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => Math.min(prev + 1, flatItems.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => Math.max(prev - 1, 0))
    } else if (e.key === 'Enter' && flatItems[selectedIndex]) {
      e.preventDefault()
      handleSelect(flatItems[selectedIndex])
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-midnight-950/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Palette */}
          <motion.div
            variants={modalContent}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-midnight-900/95 to-midnight-950/95 backdrop-blur-2xl shadow-2xl"
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-64 h-16 bg-nebula-500/15 rounded-full blur-[60px]" />

            {/* Search input */}
            <div className="relative z-10 flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.06]">
              <Search className="w-4 h-4 text-graphite-500 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0) }}
                onKeyDown={handleKeyDown}
                placeholder="Search pages, projects, or actions..."
                className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-graphite-600"
              />
              <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-[10px] font-medium text-graphite-500">
                <Command className="w-3 h-3" />K
              </kbd>
            </div>

            {/* Results */}
            <div className="relative z-10 max-h-[360px] overflow-y-auto scrollbar-thin p-2">
              {flatItems.length === 0 ? (
                <div className="text-center py-8 text-sm text-graphite-600">
                  No results for "{query}"
                </div>
              ) : (
                Object.entries(grouped).map(([group, items]) => (
                  <div key={group}>
                    <div className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-graphite-500">
                      {group}
                    </div>
                    {items.map((item) => {
                      const flatIndex = flatItems.indexOf(item)
                      const isSelected = flatIndex === selectedIndex
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSelect(item)}
                          onMouseEnter={() => setSelectedIndex(flatIndex)}
                          className={cn(
                            'w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition-all duration-150 text-left',
                            isSelected
                              ? 'bg-nebula-500/10 text-white'
                              : 'text-graphite-400 hover:text-white hover:bg-white/[0.04]'
                          )}
                        >
                          <span className={cn(
                            'flex items-center justify-center w-7 h-7 rounded-xl shrink-0',
                            isSelected ? 'bg-nebula-500/20 text-nebula-400' : 'bg-white/[0.04] text-graphite-500',
                          )}>
                            {item.icon}
                          </span>
                          <div className="flex-1 min-w-0">
                            <span className="block truncate">{item.label}</span>
                            {item.description && (
                              <span className="text-xs text-graphite-600 truncate">{item.description}</span>
                            )}
                          </div>
                          {item.shortcut && (
                            <kbd className="shrink-0 text-[10px] font-medium text-graphte-600 bg-white/[0.04] px-1.5 py-0.5 rounded-md border border-white/[0.06]">
                              {item.shortcut}
                            </kbd>
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="relative z-10 flex items-center gap-3 px-4 py-2.5 border-t border-white/[0.06] bg-white/[0.02]">
              <div className="flex items-center gap-2 text-[11px] text-graphite-600">
                <kbd className="px-1 py-0.5 rounded bg-white/[0.06] text-graphite-500">↑↓</kbd>
                <span>Navigate</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-graphite-600">
                <kbd className="px-1 py-0.5 rounded bg-white/[0.06] text-graphite-500">↵</kbd>
                <span>Open</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-graphite-600 ml-auto">
                <kbd className="px-1 py-0.5 rounded bg-white/[0.06] text-graphite-500">Esc</kbd>
                <span>Close</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
