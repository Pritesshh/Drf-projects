import { create } from 'zustand'
import type { Task, TaskComment, TaskActivity } from '@/types'
import { taskService } from '@/services/taskService'

interface TaskState {
  tasks: Task[]
  currentTask: Task | null
  comments: TaskComment[]
  activities: TaskActivity[]
  isLoading: boolean
  error: string | null
  fetchTasks: (params?: Record<string, string | number>) => Promise<void>
  fetchTask: (id: number) => Promise<void>
  createTask: (data: { title: string; description?: string; project: number; assignee?: number; priority?: string; type?: string }) => Promise<Task>
  updateTask: (id: number, data: Partial<Task>) => Promise<void>
  deleteTask: (id: number) => Promise<void>
  bulkUpdateStatus: (taskIds: number[], status: string) => Promise<void>
  bulkAssign: (taskIds: number[], assigneeId: number) => Promise<void>
  reorderTask: (taskId: number, order: number, status?: string) => Promise<void>
  fetchComments: (taskId: number) => Promise<void>
  addComment: (taskId: number, content: string, parent?: number) => Promise<void>
  updateComment: (taskId: number, commentId: number, content: string) => Promise<void>
  deleteComment: (taskId: number, commentId: number) => Promise<void>
  fetchActivities: (taskId: number) => Promise<void>
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  currentTask: null,
  comments: [],
  activities: [],
  isLoading: false,
  error: null,

  fetchTasks: async (params) => {
    try {
      set({ isLoading: true, error: null })
      const response = await taskService.list(params)
      set({ tasks: response.results, isLoading: false })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to fetch tasks', isLoading: false })
    }
  },

  fetchTask: async (id) => {
    try {
      set({ isLoading: true, error: null })
      const task = await taskService.retrieve(id)
      set({ currentTask: task, isLoading: false })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to fetch task', isLoading: false })
    }
  },

  createTask: async (data) => {
    try {
      const task = await taskService.create(data)
      set((state) => ({ tasks: [task, ...state.tasks] }))
      return task
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to create task' })
      throw error
    }
  },

  updateTask: async (id, data) => {
    try {
      const task = await taskService.update(id, data)
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? task : t)),
        currentTask: state.currentTask?.id === id ? task : state.currentTask,
      }))
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to update task' })
    }
  },

  deleteTask: async (id) => {
    try {
      await taskService.delete(id)
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
        currentTask: state.currentTask?.id === id ? null : state.currentTask,
      }))
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to delete task' })
    }
  },

  bulkUpdateStatus: async (taskIds, status) => {
    try {
      await taskService.bulkUpdateStatus({ task_ids: taskIds, status })
      await get().fetchTasks()
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to update tasks' })
    }
  },

  bulkAssign: async (taskIds, assigneeId) => {
    try {
      await taskService.bulkAssign({ task_ids: taskIds, assignee_id: assigneeId })
      await get().fetchTasks()
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to assign tasks' })
    }
  },

  reorderTask: async (taskId, order, status) => {
    try {
      await taskService.reorder({ task_id: taskId, order, status })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to reorder task' })
    }
  },

  fetchComments: async (taskId) => {
    try {
      const comments = await taskService.getComments(taskId)
      set({ comments })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to fetch comments' })
    }
  },

  addComment: async (taskId, content, parent) => {
    try {
      await taskService.addComment(taskId, { content, parent })
      await get().fetchComments(taskId)
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to add comment' })
    }
  },

  updateComment: async (taskId, commentId, content) => {
    try {
      await taskService.updateComment(taskId, commentId, { content })
      await get().fetchComments(taskId)
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to update comment' })
    }
  },

  deleteComment: async (taskId, commentId) => {
    try {
      await taskService.deleteComment(taskId, commentId)
      await get().fetchComments(taskId)
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to delete comment' })
    }
  },

  fetchActivities: async (taskId) => {
    try {
      const activities = await taskService.getActivities(taskId)
      set({ activities })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to fetch activities' })
    }
  },
}))
