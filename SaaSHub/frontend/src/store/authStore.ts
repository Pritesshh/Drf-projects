import { create } from 'zustand'
import type { User } from '@/types'
import { authService } from '@/services/authService'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (data: { email: string; username: string; display_name: string; password: string; password_confirm: string }) => Promise<void>
  logout: () => Promise<void>
  loadUser: () => Promise<void>
  clearError: () => void
  updateProfile: (data: Partial<User>) => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  login: async (email, password) => {
    try {
      set({ error: null, isLoading: true })
      const response = await authService.login({ email, password })
      localStorage.setItem('saashub_access_token', response.access)
      localStorage.setItem('saashub_refresh_token', response.refresh)
      set({ user: response.user, isAuthenticated: true, isLoading: false })
    } catch (error: any) {
      set({ error: error?.error?.message || error?.message || 'Login failed', isLoading: false })
      throw error
    }
  },

  register: async (data) => {
    try {
      set({ error: null, isLoading: true })
      const response = await authService.register(data)
      localStorage.setItem('saashub_access_token', response.access)
      localStorage.setItem('saashub_refresh_token', response.refresh)
      set({ user: response.user, isAuthenticated: true, isLoading: false })
    } catch (error: any) {
      set({ error: error?.error?.message || error?.message || 'Registration failed', isLoading: false })
      throw error
    }
  },

  logout: async () => {
    try {
      const refreshToken = localStorage.getItem('saashub_refresh_token')
      if (refreshToken) await authService.logout(refreshToken).catch(() => {})
    } finally {
      localStorage.removeItem('saashub_access_token')
      localStorage.removeItem('saashub_refresh_token')
      set({ user: null, isAuthenticated: false, isLoading: false, error: null })
    }
  },

  loadUser: async () => {
    const token = localStorage.getItem('saashub_access_token')
    if (!token) {
      set({ isLoading: false })
      return
    }
    try {
      set({ isLoading: true })
      const user = await authService.getMe()
      set({ user, isAuthenticated: true, isLoading: false })
    } catch {
      localStorage.removeItem('saashub_access_token')
      localStorage.removeItem('saashub_refresh_token')
      set({ isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
  updateProfile: async (data) => {
    try {
      const user = await authService.updateMe(data)
      set({ user })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Update failed' })
      throw error
    }
  },
}))
