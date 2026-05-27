import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { FloatingSidebar } from './FloatingSidebar'
import { TopHeader } from './TopHeader'
import { CommandPalette } from '@/components/common/CommandPalette'
import { AnimatedPage } from '@/components/common/AnimatedPage'
import { useUiStore } from '@/store/uiStore'

export function WorkspaceLayout() {
  const { sidebarMode } = useUiStore()
  const isExpanded = sidebarMode === 'expanded'
  const location = useLocation()

  return (
    <div className="min-h-screen bg-midnight-950">
      <div className="fixed inset-0 bg-noise pointer-events-none z-0 opacity-30" />
      <FloatingSidebar />
      <CommandPalette />
      <div
        className="relative z-10 transition-all duration-300 ease-out"
        style={{ marginLeft: isExpanded ? 280 : 72 }}
      >
        <TopHeader />
        <main className="min-h-[calc(100vh-4rem)]">
          <AnimatePresence mode="wait">
            <AnimatedPage key={location.pathname}>
              <Outlet />
            </AnimatedPage>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
