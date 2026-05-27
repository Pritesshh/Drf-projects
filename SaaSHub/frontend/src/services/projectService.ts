import api from './api'
import type { Project, ProjectMember, PaginatedResponse } from '@/types'

export const projectService = {
  list(params?: Record<string, string>): Promise<PaginatedResponse<Project>> {
    return api.get('/projects/', { params })
  },
  retrieve(id: number): Promise<Project> {
    return api.get(`/projects/${id}/`)
  },
  create(data: { name: string; description?: string; key: string; priority?: string }): Promise<Project> {
    return api.post('/projects/', data)
  },
  update(id: number, data: Partial<Project>): Promise<Project> {
    return api.patch(`/projects/${id}/`, data)
  },
  delete(id: number): Promise<void> {
    return api.delete(`/projects/${id}/`)
  },
  archive(id: number): Promise<Project> {
    return api.post(`/projects/${id}/archive/`)
  },
  restore(id: number): Promise<Project> {
    return api.post(`/projects/${id}/restore/`)
  },
  getMembers(projectId: number): Promise<ProjectMember[]> {
    return api.get(`/projects/${projectId}/members/`)
  },
  addMember(projectId: number, data: { user_id: number; role: string }): Promise<ProjectMember> {
    return api.post(`/projects/${projectId}/add_member/`, data)
  },
  removeMember(projectId: number, userId: number): Promise<void> {
    return api.post(`/projects/${projectId}/remove_member/`, { user_id: userId })
  },
}
