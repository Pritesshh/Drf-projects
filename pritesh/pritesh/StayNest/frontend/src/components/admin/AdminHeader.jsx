import { useLocation } from 'react-router-dom'
import { Bell, Search, ChevronRight } from 'lucide-react'

const pageMeta = {
  '/admin/dashboard': { title: 'Dashboard', parent: null },
  '/admin/hostels': { title: 'Hostels', parent: { label: 'Dashboard', path: '/admin/dashboard' } },
  '/admin/users': { title: 'Users', parent: { label: 'Dashboard', path: '/admin/dashboard' } },
  '/admin/bookings': { title: 'Bookings', parent: { label: 'Dashboard', path: '/admin/dashboard' } },
}

export default function AdminHeader({ onSearch, searchPlaceholder }) {
  const location = useLocation()
  const meta = pageMeta[location.pathname] || { title: 'Admin', parent: null }

  return (
    <header className="h-16 border-b border-beige-50/5 bg-charcoal-900/50 backdrop-blur-xl flex items-center justify-between px-6 lg:px-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        {meta.parent && (
          <>
            <a href={meta.parent.path} className="text-charcoal-500 hover:text-beige-300 text-sm transition-colors">
              {meta.parent.label}
            </a>
            <ChevronRight size={12} className="text-charcoal-600" />
          </>
        )}
        <h1 className="text-lg font-semibold text-beige-50">{meta.title}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {onSearch && (
          <div className="relative hidden sm:block">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-500" />
            <input
              type="text"
              onChange={(e) => onSearch(e.target.value)}
              placeholder={searchPlaceholder || 'Search...'}
              className="w-64 bg-charcoal-800/80 border border-beige-50/5 rounded-xl pl-10 pr-4 py-2 text-sm text-beige-50 placeholder:text-charcoal-500 focus:outline-none focus:border-cyan-400/30 transition-all"
            />
          </div>
        )}
        <button className="relative p-2.5 rounded-xl text-charcoal-400 hover:text-beige-200 hover:bg-beige-50/5 transition-all">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-beige-500 ring-2 ring-charcoal-900" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-beige-400/20 to-beige-600/20 border border-beige-500/30 flex items-center justify-center">
          <span className="text-xs font-medium text-beige-300">A</span>
        </div>
      </div>
    </header>
  )
}
