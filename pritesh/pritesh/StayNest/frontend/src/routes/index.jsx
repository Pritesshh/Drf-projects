import RootLayout from '@/layouts/RootLayout'
import MainLayout from '@/components/layout/MainLayout'
import AdminLayout from '@/components/layout/AdminLayout'
import AuthLayout from '@/layouts/AuthLayout'
import ProtectedRoute from './ProtectedRoute'

import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import HostelListing from '@/pages/hostels/HostelListing'
import HostelDetail from '@/pages/hostels/HostelDetail'
import Dashboard from '@/pages/Dashboard'
import AdminLogin from '@/pages/admin/AdminLogin'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import AdminHostels from '@/pages/admin/AdminHostels'
import AdminUsers from '@/pages/admin/AdminUsers'
import AdminBookings from '@/pages/admin/AdminBookings'

export const routes = [
  {
    element: <RootLayout />,
    children: [
      { path: '/admin/login', element: <AdminLogin /> },
      {
        element: <MainLayout />,
        children: [
          { path: '/', element: <Home /> },
          { path: '/login', element: <Login /> },
          { path: '/register', element: <Register /> },
          { path: '/hostels', element: <HostelListing /> },
          { path: '/hostels/:slug', element: <HostelDetail /> },
          {
            element: <AuthLayout />,
            children: [
              { path: '/dashboard', element: <Dashboard /> },
            ],
          },
        ],
      },
      {
        path: '/admin',
        element: (
          <ProtectedRoute adminOnly>
            <AdminLayout />
          </ProtectedRoute>
        ),
        children: [
          { path: 'dashboard', element: <AdminDashboard /> },
          { path: 'hostels', element: <AdminHostels /> },
          { path: 'users', element: <AdminUsers /> },
          { path: 'bookings', element: <AdminBookings /> },
        ],
      },
    ],
  },
]
