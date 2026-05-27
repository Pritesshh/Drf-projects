import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed top-0 z-50 w-full border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="font-mono text-base font-semibold tracking-tight text-zinc-100">
          DevGig
        </Link>
        <div className="flex items-center gap-2">
          <Link to="/gigs" className="btn-ghost text-xs">
            Gigs
          </Link>
          <Link to="/freelancers" className="btn-ghost text-xs">
            Freelancers
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className="btn-ghost text-xs">
                Dashboard
              </Link>
              <button onClick={logout} className="btn-ghost text-xs">
                Logout
              </button>
              <Link
                to="/profile"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-800 text-[11px] font-medium text-zinc-200"
              >
                {user.username[0].toUpperCase()}
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-xs">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary text-xs">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  )
}
