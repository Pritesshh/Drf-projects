import api from './api'
import type { Task, TaskComment, TaskActivity, PaginatedResponse } from '@/types'

export const taskService = {
  list(params?: Record<string, string | number>): Promise<PaginatedResponse<Task>> {
    return api.get('/tasks/', { params })
  },
  retrieve(id: number): Promise<Task> {
    return api.get(`/tasks/${id}/`)
  },
  create(data: { title: string; description?: string; project: number; assignee?: number; priority?: string; type?: string; status?: string; due_date?: string; labels?: string[] }): Promise<Task> {
    return api.post('/tasks/', data)
  },
  update(id: number, data: Partial<Task>): Promise<Task> {
    return api.patch(`/tasks/${id}/`, data)
  },
  delete(id: number): Promise<void> {
    return api.delete(`/tasks/${id}/`)
  },
  bulkUpdateStatus(data: { task_ids: number[]; status: string }): Promise<void> {
    return api.post('/tasks/bulk_update_status/', data)
  },
  bulkAssign(data: { task_ids: number[]; assignee_id: number }): Promise<void> {
    return api.post('/tasks/bulk_assign/', data)
  },
  reorder(data: { task_id: number; order: number; status?: string }): Promise<void> {
    return api.post('/tasks/reorder/', data)
  },
  getComments(taskId: number): Promise<TaskComment[]> {
    return api.get(`/tasks/${taskId}/comments/`)
  },
  addComment(taskId: number, data: { content: string; parent?: number }): Promise<TaskComment> {
    return api.post(`/tasks/${taskId}/comments/`, data)
  },
  updateComment(taskId: number, commentId: number, data: { content: string }): Promise<TaskComment> {
    return api.patch(`/tasks/${taskId}/comments/${commentId}/`, data)
  },
  deleteComment(taskId: number, commentId: number): Promise<void> {
    return api.delete(`/tasks/${taskId}/comments/${commentId}/`)
  },
  getActivities(taskId: number): Promise<TaskActivity[]> {
    return api.get(`/tasks/${taskId}/activities/`)
  },
}
