import { Search, Plus, Bell } from 'lucide-react'
import { useUiStore } from '@/store/uiStore'
import { Button } from '@/components/ui/button'

export function TopHeader() {
  const { sidebarMode } = useUiStore()
  const isExpanded = sidebarMode === 'expanded'

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 border-b border-graphite-800/30 bg-midnight-950/60 backdrop-blur-heavy"
      style={{ marginLeft: isExpanded ? 280 : 72 }}
    >
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite-500" />
        <input
          type="search"
          placeholder="Search tasks, projects..."
          className="w-full h-10 pl-10 pr-4 rounded-2xl bg-graphite-900/60 border border-graphite-800/50 text-sm text-white placeholder:text-graphite-500 focus:outline-none focus:border-nebula-500/40 focus:ring-1 focus:ring-nebula-500/20 transition-all"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-graphite-800/80 text-[10px] text-graphite-500 font-sans border border-graphite-700/50">
          ⌘K
        </kbd>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative w-9 h-9 flex items-center justify-center rounded-2xl text-graphite-400 hover:text-white hover:bg-graphite-800/40 transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-aurora-400 shadow-[0_0_6px_rgba(52,211,153,0.4)]" />
        </button>
        <Button size="sm" className="gap-1.5">
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </Button>
      </div>
    </header>
  )
}
