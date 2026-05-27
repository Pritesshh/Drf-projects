import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import {
  Building2, LayoutDashboard, Home, Users, CalendarCheck,
  LogOut, ChevronLeft, ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'

const sidebarLinks = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Hostels', path: '/admin/hostels', icon: Home },
  { label: 'Users', path: '/admin/users', icon: Users },
  { label: 'Bookings', path: '/admin/bookings', icon: CalendarCheck },
]

export default function AdminSidebar() {
  const location = useLocation()
  const { logout } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'bg-charcoal-900/80 border-r border-beige-50/5 flex flex-col transition-all duration-300 relative',
        collapsed ? 'w-[72px]' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="p-5 border-b border-beige-50/5 flex items-center justify-between min-h-[65px]">
        <Link to="/admin/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-beige-400 to-beige-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-beige-500/15">
            <Building2 size={16} className="text-charcoal-950" />
          </div>
          <motion.span
            animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -10 : 0 }}
            className="text-base font-bold whitespace-nowrap"
          >
            <span className="text-beige-50">Stay</span>
            <span className="text-beige-400">Nest</span>
          </motion.span>
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-charcoal-500 hover:text-beige-300 hover:bg-beige-50/5 transition-all hidden lg:block"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-hidden">
        {sidebarLinks.map((link) => {
          const isActive = location.pathname === link.path
          const Icon = link.icon
          return (
            <Link
              key={link.path}
              to={link.path}
              className="relative block"
            >
              {isActive && (
                <motion.div
                  layoutId="admin-active-pill"
                  className="absolute inset-0 rounded-xl bg-beige-500/8 border border-beige-500/15"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <div
                className={cn(
                  'relative flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 z-1',
                  isActive
                    ? 'text-beige-200'
                    : 'text-charcoal-400 hover:text-beige-300 hover:bg-beige-50/5'
                )}
              >
                <Icon size={18} className="flex-shrink-0" />
                <motion.span
                  animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : 'auto' }}
                  className="overflow-hidden whitespace-nowrap"
                >
                  {link.label}
                </motion.span>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-beige-50/5">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all w-full"
        >
          <LogOut size={18} className="flex-shrink-0" />
          <motion.span
            animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : 'auto' }}
            className="overflow-hidden whitespace-nowrap"
          >
            Sign out
          </motion.span>
        </button>
      </div>
    </aside>
  )
}
