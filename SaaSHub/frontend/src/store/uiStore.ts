import { create } from 'zustand'

type SidebarMode = 'expanded' | 'collapsed'

interface UiState {
  sidebarMode: SidebarMode
  toggleSidebar: () => void
  setSidebarMode: (mode: SidebarMode) => void
}

export const useUiStore = create<UiState>((set) => ({
  sidebarMode: 'expanded',
  toggleSidebar: () => set((state) => ({ sidebarMode: state.sidebarMode === 'expanded' ? 'collapsed' : 'expanded' })),
  setSidebarMode: (mode) => set({ sidebarMode: mode }),
}))
