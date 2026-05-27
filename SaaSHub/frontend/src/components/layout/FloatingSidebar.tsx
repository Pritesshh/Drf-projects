import { motion } from 'framer-motion'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, FolderKanban, Users, Bell,
  Settings, LogOut, ChevronLeft, ChevronRight, Shield,
} from 'lucide-react'
import { useUiStore } from '@/store/uiStore'
import { useAuthStore } from '@/store/authStore'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { toast } from '@/components/common/Toast'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Projects', icon: FolderKanban, path: '/projects' },
  { label: 'Team', icon: Users, path: '/team' },
  { label: 'Notifications', icon: Bell, path: '/notifications' },
  { label: 'Settings', icon: Settings, path: '/settings' },
]

const adminItem = { label: 'Admin Panel', icon: Shield, path: '/admin' }

export function FloatingSidebar() {
  const { sidebarMode, toggleSidebar } = useUiStore()
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const isExpanded = sidebarMode === 'expanded'

  return (
    <motion.aside
      initial={false}
      animate={{ width: isExpanded ? 280 : 72 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed left-0 top-0 z-40 h-full flex flex-col border-r border-graphite-800/40 bg-midnight-950/80 backdrop-blur-heavy shadow-glass"
    >
      {/* Brand */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-graphite-800/30">
        <motion.div
          animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -8 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2 overflow-hidden"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-nebula-500 to-cyber-500 flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">S</span>
          </div>
          {isExpanded && (
            <span className="text-base font-semibold bg-gradient-to-r from-nebula-200 to-cyber-300 bg-clip-text text-transparent">
              SaaSHub
            </span>
          )}
        </motion.div>
        <button
          onClick={toggleSidebar}
          className="flex items-center justify-center w-8 h-8 rounded-xl text-graphite-400 hover:text-white hover:bg-graphite-800/40 transition-all"
        >
          {isExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              cn(
                'relative flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'text-nebula-300 bg-nebula-500/10'
                  : 'text-graphite-400 hover:text-white hover:bg-graphite-800/30'
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn('w-5 h-5 shrink-0', isActive && 'text-nebula-400')} />
                <motion.span
                  animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -10 }}
                  transition={{ duration: 0.2 }}
                  className="whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-2xl border border-nebula-500/20"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
        {user?.role === 'admin' && (
          <>
            <div className="divider my-2 mx-3" />
            <NavLink
              key={adminItem.path}
              to={adminItem.path}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'text-solar-300 bg-solar-500/10'
                    : 'text-graphite-400 hover:text-white hover:bg-graphite-800/30'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <adminItem.icon className={cn('w-5 h-5 shrink-0', isActive && 'text-solar-400')} />
                  <motion.span
                    animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -10 }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-nowrap"
                  >
                    {adminItem.label}
                  </motion.span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator-admin"
                      className="absolute inset-0 rounded-2xl border border-solar-500/20"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          </>
        )}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-graphite-800/30">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className={cn(
              'flex items-center gap-3 w-full rounded-2xl p-2 hover:bg-graphite-800/30 transition-all',
              !isExpanded && 'justify-center'
            )}>
              <Avatar className="w-8 h-8 rounded-xl shrink-0">
                <AvatarFallback className="text-xs">
                  {user?.display_name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
                </AvatarFallback>
              </Avatar>
              {isExpanded && (
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium text-graphite-200 truncate">
                    {user?.display_name || 'User'}
                  </p>
                  <p className="text-xs text-graphite-500 truncate">
                    {user?.email || ''}
                  </p>
                </div>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 ml-2">
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={async () => { await logout(); toast.success('Logout Successful') }}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.aside>
  )
}
