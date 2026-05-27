export interface User {
  id: number
  email: string
  username: string
  display_name: string
  avatar: string | null
  bio: string
  role: 'admin' | 'manager' | 'member' | 'viewer'
  is_online: boolean
  last_seen: string
  created_at: string
  updated_at: string
}

export interface AuthResponse {
  user: User
  access: string
  refresh: string
}

export interface Project {
  id: number
  name: string
  description: string
  key: string
  owner: User
  lead: User | null
  status: 'active' | 'planning' | 'on-hold' | 'archived' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  start_date: string | null
  due_date: string | null
  member_count: number
  task_count: number
  created_at: string
  updated_at: string
}

export interface ProjectMember {
  id: number
  project: number
  user: User
  role: 'admin' | 'manager' | 'member' | 'viewer'
  added_by: number
  created_at: string
}

export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done' | 'cancelled'
export type TaskPriority = 'none' | 'low' | 'medium' | 'high' | 'urgent'
export type TaskType = 'feature' | 'bug' | 'improvement' | 'task' | 'epic'

export interface Task {
  id: number
  title: string
  description: string
  project: number
  project_name?: string
  project_key?: string
  assignee: User | null
  reporter: User
  status: TaskStatus
  priority: TaskPriority
  type: TaskType
  parent: number | null
  order: number
  due_date: string | null
  estimated_hours: number | null
  actual_hours: number | null
  labels: string[]
  is_blocked: boolean
  start_date: string | null
  completed_at: string | null
  created_at: string
  updated_at: string
  comment_count?: number
  subtask_count?: number
}

export interface TaskComment {
  id: number
  task: number
  author: User
  content: string
  parent: number | null
  replies?: TaskComment[]
  created_at: string
  updated_at: string
}

export interface TaskActivity {
  id: number
  task: number
  user: User
  action: string
  field_name: string | null
  old_value: string | null
  new_value: string | null
  created_at: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface ApiError {
  success: boolean
  error: {
    code: string
    message: string
    details: Record<string, string[]>
  }
}
