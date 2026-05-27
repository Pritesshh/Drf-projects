import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useAuthStore } from '@/store/authStore'
import { WorkspaceLayout } from '@/components/layout/WorkspaceLayout'
import { ToastContainer } from '@/components/common/Toast'

const Landing = lazy(() => import('@/pages/Landing/Landing'))
const Login = lazy(() => import('@/pages/Auth/Login'))
const Register = lazy(() => import('@/pages/Auth/Register'))
const ForgotPassword = lazy(() => import('@/pages/Auth/ForgotPassword'))
const Dashboard = lazy(() => import('@/pages/Dashboard/Dashboard'))
const ProjectList = lazy(() => import('@/pages/Projects/ProjectList'))
const ProjectDetail = lazy(() => import('@/pages/Projects/ProjectDetail'))
const AdminDashboard = lazy(() => import('@/pages/Admin/AdminDashboard'))
const AdminUsers = lazy(() => import('@/pages/Admin/AdminUsers'))
const AdminProjects = lazy(() => import('@/pages/Admin/AdminProjects'))
const AdminActivity = lazy(() => import('@/pages/Admin/AdminActivity'))
const TaskBoard = lazy(() => import('@/pages/Tasks/TaskBoard'))
const TaskDetail = lazy(() => import('@/pages/Tasks/TaskDetail'))
const Settings = lazy(() => import('@/pages/Settings/Settings'))

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-midnight-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-nebula-500/30 border-t-nebula-500 rounded-full animate-spin" />
        <p className="text-sm text-graphite-400">Loading...</p>
      </div>
    </div>
  )
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuthStore()
  if (isLoading) return <LoadingScreen />
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />
  return <>{children}</>
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuthStore()
  if (isLoading) return <LoadingScreen />
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, user } = useAuthStore()
  if (isLoading) return <LoadingScreen />
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />
  if (user?.role !== 'admin') return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

export default function App() {
  const { loadUser } = useAuthStore()

  useEffect(() => {
    loadUser()
  }, [])

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-midnight-950">
        <ToastContainer />
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            {/* Public Landing */}
            <Route path="/" element={<Landing />} />

            {/* Public Auth */}
            <Route path="/auth/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/auth/register" element={<PublicRoute><Register /></PublicRoute>} />
            <Route path="/auth/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />

            {/* Protected Workspace */}
            <Route element={<ProtectedRoute><WorkspaceLayout /></ProtectedRoute>}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/projects" element={<ProjectList />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/tasks" element={<TaskBoard />} />
              <Route path="/tasks/:id" element={<TaskDetail />} />
              <Route path="/team" element={<Dashboard />} />
              <Route path="/notifications" element={<Dashboard />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/calendar" element={<Dashboard />} />
            </Route>

            {/* Admin */}
            <Route path="/admin" element={<AdminRoute><WorkspaceLayout /></AdminRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="activity" element={<AdminActivity />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </TooltipProvider>
  )
}
