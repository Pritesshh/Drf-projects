import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import Layout from '../layouts/Layout'
import AuthLayout from '../layouts/AuthLayout'
import ProtectedRoute from '../layouts/ProtectedRoute'
import AdminRoute from '../layouts/AdminRoute'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import GigList from '../pages/GigList'
import GigDetail from '../pages/GigDetail'
import GigForm from '../pages/GigForm'
import Freelancers from '../pages/Freelancers'
import FreelancerProfile from '../pages/FreelancerProfile'
import Dashboard from '../pages/Dashboard'
import FreelancerDashboard from '../pages/FreelancerDashboard'
import Profile from '../pages/Profile'
import AdminDashboard from '../pages/AdminDashboard'
import AdminUsers from '../pages/AdminUsers'

export default function AppRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
          <Route path="/gigs" element={<GigList />} />
          <Route path="/gigs/:id" element={<GigDetail />} />
          <Route path="/freelancers" element={<Freelancers />} />
          <Route path="/freelancers/:id" element={<FreelancerProfile />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/gigs/new" element={<GigForm />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/freelancers" element={<AdminUsers />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  )
}
