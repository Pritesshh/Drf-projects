import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, User, LogOut, ChevronDown, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_LINKS } from '@/lib/constants'
import { useAuth } from '@/context/AuthContext'
import { slideMenu } from '@/lib/animations'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setProfileOpen(false)
  }, [location])

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-header transition-all duration-700 ease-out-expo',
        scrolled
          ? 'bg-charcoal-950/80 backdrop-blur-2xl border-b border-beige-50/5 shadow-deep'
          : 'bg-gradient-to-b from-charcoal-950/60 to-transparent'
      )}
    >
      <nav className="max-container section-padding flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -3 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-beige-400 to-beige-600 flex items-center justify-center shadow-lg shadow-beige-500/15 group-hover:shadow-beige-500/25 transition-shadow"
          >
            <Building2 size={18} className="text-charcoal-950" />
          </motion.div>
          <span className="text-xl font-bold tracking-tight">
            <span className="text-beige-50">Stay</span>
            <span className="text-beige-400">Nest</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.filter((l) => !l.auth || user).map((link) => {
            const active = isActive(link.path)
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ease-out-quart',
                  active
                    ? 'text-beige-50'
                    : 'text-charcoal-400 hover:text-beige-200'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 bg-beige-50/8 rounded-xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-1">{link.label}</span>
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/hostels')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-charcoal-400 hover:text-beige-200 hover:bg-beige-50/5 transition-all duration-300"
          >
            <Search size={16} />
            <span className="text-sm">Search</span>
          </motion.button>

          {user ? (
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-beige-50/5 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-beige-400/20 to-beige-600/20 border border-beige-500/30 flex items-center justify-center">
                  <User size={14} className="text-beige-300" />
                </div>
                <span className="hidden sm:block text-sm text-beige-200">{user.username}</span>
                <motion.div
                  animate={{ rotate: profileOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={12} className="text-charcoal-400" />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    variants={slideMenu}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute right-0 mt-2 w-56 bg-charcoal-900/90 backdrop-blur-2xl border border-beige-50/8 rounded-2xl p-2 shadow-deep"
                  >
                    <div className="px-3 py-3 border-b border-beige-50/5 mb-1">
                      <p className="text-sm font-medium text-beige-50">{user.username}</p>
                      <p className="text-xs text-charcoal-500">{user.email}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-charcoal-400 hover:text-beige-50 hover:bg-beige-50/5 transition-all"
                    >
                      <User size={15} />
                      Dashboard
                    </Link>
                    <motion.button
                      whileHover={{ x: 2 }}
                      onClick={logout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all mt-1"
                    >
                      <LogOut size={15} />
                      Sign out
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link to="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link to="/register"><Button size="sm">Get started</Button></Link>
            </div>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2.5 rounded-xl text-charcoal-400 hover:text-beige-50 hover:bg-beige-50/5 transition-all"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="md:hidden border-t border-beige-50/5 bg-charcoal-950/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="section-padding py-6 space-y-1">
              {NAV_LINKS.filter((l) => !l.auth || user).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'block px-4 py-3.5 rounded-xl text-sm font-medium transition-all',
                    isActive(link.path)
                      ? 'bg-beige-500/10 text-beige-200'
                      : 'text-charcoal-400 hover:bg-beige-50/5'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="divider pt-4 mt-4">
                {user ? (
                  <>
                    <Link to="/dashboard" className="block px-4 py-3.5 rounded-xl text-sm text-charcoal-400 hover:bg-beige-50/5">
                      Dashboard
                    </Link>
                    <button onClick={logout} className="w-full text-left px-4 py-3.5 rounded-xl text-sm text-red-400 hover:bg-red-500/5">
                      Sign out
                    </button>
                  </>
                ) : (
                  <div className="flex gap-3 px-4">
                    <Link to="/login" className="flex-1"><Button variant="outline" size="sm" className="w-full">Sign in</Button></Link>
                    <Link to="/register" className="flex-1"><Button size="sm" className="w-full">Sign up</Button></Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
