import api from './api'
import type { AuthResponse, User } from '@/types'

export const authService = {
  register(data: { email: string; username: string; display_name: string; password: string; password_confirm: string }): Promise<AuthResponse> {
    return api.post('/auth/register/', data)
  },
  login(data: { email: string; password: string }): Promise<AuthResponse> {
    return api.post('/auth/login/', data)
  },
  refresh(refreshToken: string): Promise<{ access: string }> {
    return api.post('/auth/refresh/', { refresh: refreshToken })
  },
  logout(refreshToken: string): Promise<void> {
    return api.post('/auth/logout/', { refresh: refreshToken })
  },
  getMe(): Promise<User> {
    return api.get('/auth/me/')
  },
  updateMe(data: Partial<User>): Promise<User> {
    return api.patch('/auth/me/', data)
  },
}
