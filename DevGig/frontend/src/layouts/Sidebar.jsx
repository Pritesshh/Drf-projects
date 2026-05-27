import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/freelancer/dashboard', label: 'Freelancer Hub' },
  { to: '/freelancers', label: 'Find Freelancers' },
  { to: '/gigs', label: 'Browse Gigs' },
  { to: '/gigs/new', label: 'Post a Gig' },
  { to: '/profile', label: 'Settings' },
]

const adminLinks = [
  { to: '/admin', label: 'Admin Overview' },
  { to: '/admin/users', label: 'Manage Users' },
  { to: '/admin/freelancers', label: 'Verify Freelancers' },
]

export default function Sidebar() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  if (!user) return null

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-0 top-14 hidden h-[calc(100vh-3.5rem)] w-56 border-r border-zinc-800/50 bg-zinc-950/50 p-4 lg:block"
    >
      <nav className="space-y-1">
        {links.map((link) => {
          const active = link.to === '/gigs'
            ? pathname === '/gigs'
            : pathname.startsWith(link.to)
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                active
                  ? 'bg-zinc-800/60 text-zinc-100'
                  : 'text-zinc-500 hover:bg-zinc-800/30 hover:text-zinc-300'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
        {user.role === 'admin' && (
          <>
            <div className="my-2 border-t border-zinc-800/30" />
            {adminLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                  pathname.startsWith(link.to)
                    ? 'bg-zinc-800/60 text-zinc-100'
                    : 'text-zinc-500 hover:bg-zinc-800/30 hover:text-zinc-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </>
        )}
      </nav>
    </motion.aside>
  )
}
