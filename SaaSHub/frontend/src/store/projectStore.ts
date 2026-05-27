import { create } from 'zustand'
import type { Project, ProjectMember } from '@/types'
import { projectService } from '@/services/projectService'

interface ProjectState {
  projects: Project[]
  currentProject: Project | null
  members: ProjectMember[]
  isLoading: boolean
  error: string | null
  fetchProjects: (params?: Record<string, string>) => Promise<void>
  fetchProject: (id: number) => Promise<void>
  createProject: (data: { name: string; description?: string; key: string }) => Promise<Project>
  updateProject: (id: number, data: Partial<Project>) => Promise<void>
  deleteProject: (id: number) => Promise<void>
  archiveProject: (id: number) => Promise<void>
  restoreProject: (id: number) => Promise<void>
  fetchMembers: (projectId: number) => Promise<void>
  addMember: (projectId: number, data: { user_id: number; role: string }) => Promise<void>
  removeMember: (projectId: number, userId: number) => Promise<void>
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  currentProject: null,
  members: [],
  isLoading: false,
  error: null,

  fetchProjects: async (params) => {
    try {
      set({ isLoading: true, error: null })
      const response = await projectService.list(params)
      set({ projects: response.results, isLoading: false })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to fetch projects', isLoading: false })
    }
  },

  fetchProject: async (id) => {
    try {
      set({ isLoading: true, error: null })
      const project = await projectService.retrieve(id)
      set({ currentProject: project, isLoading: false })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to fetch project', isLoading: false })
    }
  },

  createProject: async (data) => {
    try {
      const project = await projectService.create(data)
      set((state) => ({ projects: [project, ...state.projects] }))
      return project
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to create project' })
      throw error
    }
  },

  updateProject: async (id, data) => {
    try {
      const project = await projectService.update(id, data)
      set((state) => ({
        projects: state.projects.map((p) => (p.id === id ? project : p)),
        currentProject: state.currentProject?.id === id ? project : state.currentProject,
      }))
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to update project' })
    }
  },

  deleteProject: async (id) => {
    try {
      await projectService.delete(id)
      set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
        currentProject: state.currentProject?.id === id ? null : state.currentProject,
      }))
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to delete project' })
    }
  },

  archiveProject: async (id) => {
    try {
      const project = await projectService.archive(id)
      set((state) => ({
        projects: state.projects.map((p) => (p.id === id ? project : p)),
        currentProject: state.currentProject?.id === id ? project : state.currentProject,
      }))
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to archive project' })
    }
  },

  restoreProject: async (id) => {
    try {
      const project = await projectService.restore(id)
      set((state) => ({
        projects: state.projects.map((p) => (p.id === id ? project : p)),
        currentProject: state.currentProject?.id === id ? project : state.currentProject,
      }))
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to restore project' })
    }
  },

  fetchMembers: async (projectId) => {
    try {
      const members = await projectService.getMembers(projectId)
      set({ members })
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to fetch members' })
    }
  },

  addMember: async (projectId, data) => {
    try {
      await projectService.addMember(projectId, data)
      await get().fetchMembers(projectId)
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to add member' })
    }
  },

  removeMember: async (projectId, userId) => {
    try {
      await projectService.removeMember(projectId, userId)
      await get().fetchMembers(projectId)
    } catch (error: any) {
      set({ error: error?.error?.message || 'Failed to remove member' })
    }
  },
}))
