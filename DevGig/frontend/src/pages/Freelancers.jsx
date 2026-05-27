import { useEffect, useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { freelancerService } from '../api/freelancers'
import FreelancerCard from '../components/ui/FreelancerCard'

const roles = ['', 'frontend developer', 'backend developer', 'full stack developer', 'ui ux designer', 'video editor', 'python developer', 'react developer', 'django developer', 'mobile app developer', 'graphic designer']

const roleLabels = {
  '': 'All Roles',
  'frontend developer': 'Frontend',
  'backend developer': 'Backend',
  'full stack developer': 'Full Stack',
  'ui ux designer': 'UI/UX Designer',
  'video editor': 'Video Editor',
  'python developer': 'Python Developer',
  'react developer': 'React Developer',
  'django developer': 'Django Developer',
  'mobile app developer': 'Mobile Developer',
  'graphic designer': 'Graphic Designer',
}

const ratingOptions = [
  { value: '', label: 'Any Rating' },
  { value: '4.5', label: '4.5+' },
  { value: '4.0', label: '4.0+' },
  { value: '3.5', label: '3.5+' },
]

function Skeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="relative overflow-hidden rounded-xl border border-zinc-800/60 bg-zinc-900/60 p-5">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/[0.02] to-transparent" />
          <div className="flex items-start gap-3.5">
            <div className="h-12 w-12 shrink-0 rounded-full bg-zinc-800" />
            <div className="flex-1 space-y-2.5">
              <div className="h-4 w-3/4 rounded bg-zinc-800" />
              <div className="h-3 w-1/3 rounded bg-zinc-800/50" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-3 w-full rounded bg-zinc-800/50" />
            <div className="h-3 w-2/3 rounded bg-zinc-800/50" />
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-5 w-16 rounded-md bg-zinc-800" />
            <div className="h-5 w-20 rounded-md bg-zinc-800" />
          </div>
          <div className="mt-3 flex gap-1.5">
            <div className="h-5 w-14 rounded-md bg-zinc-800/50" />
            <div className="h-5 w-16 rounded-md bg-zinc-800/50" />
            <div className="h-5 w-12 rounded-md bg-zinc-800/50" />
          </div>
        </div>
      ))}
    </div>
  )
}

function EmptyState({ hasFilters, onClear }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24"
    >
      <svg className="mb-4 h-12 w-12 text-zinc-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <p className="text-sm font-medium text-zinc-500">No freelancers found</p>
      {hasFilters && (
        <>
          <p className="mt-1 text-xs text-zinc-600">Try adjusting your search or filters</p>
          <button
            onClick={onClear}
            className="mt-4 rounded-lg border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-400 transition-all hover:border-zinc-700 hover:text-zinc-200"
          >
            Clear all filters
          </button>
        </>
      )}
    </motion.div>
  )
}

function Pagination({ page, totalPages, setPage }) {
  const pages = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
    const items = []
    items.push(1)
    if (page > 3) items.push('...')
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      items.push(i)
    }
    if (page < totalPages - 2) items.push('...')
    items.push(totalPages)
    return items
  }, [page, totalPages])

  return (
    <div className="mt-12 flex items-center justify-center gap-1.5">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-xs text-zinc-500 transition-all hover:bg-zinc-800/50 hover:text-zinc-300 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`e-${i}`} className="flex h-8 w-8 items-center justify-center text-xs text-zinc-700">...</span>
        ) : (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-all ${
              p === page
                ? 'bg-zinc-800 text-zinc-200'
                : 'text-zinc-500 hover:bg-zinc-800/50 hover:text-zinc-300'
            }`}
          >
            {p}
          </button>
        )
      )}
      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-xs text-zinc-500 transition-all hover:bg-zinc-800/50 hover:text-zinc-300 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

export default function Freelancers() {
  const [freelancers, setFreelancers] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('')
  const [ratingMin, setRatingMin] = useState('')
  const [loading, setLoading] = useState(true)
  const pageSize = 6

  const hasFilters = Boolean(search || role || ratingMin)

  useEffect(() => {
    setPage(1)
  }, [search, role, ratingMin])

  const fetchFreelancers = useCallback(async () => {
    setLoading(true)
    try {
      const params = { page }
      if (search) params.search = search
      if (role) params.role = role
      if (ratingMin) params.rating_min = ratingMin
      const res = await freelancerService.list(params)
      setFreelancers(res.data.results || [])
      setTotal(res.data.count || 0)
    } finally {
      setLoading(false)
    }
  }, [search, role, ratingMin, page])

  useEffect(() => {
    fetchFreelancers()
  }, [fetchFreelancers])

  const totalPages = Math.ceil(total / pageSize)

  const clearFilters = () => {
    setSearch('')
    setRole('')
    setRatingMin('')
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-12">
        <motion.h1 initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-xl font-bold text-zinc-100">
          Find Freelancers
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.08 }} className="mt-1.5 text-sm text-zinc-500">
          {total} talented professionals available
        </motion.p>
      </div>

      <div className="mb-10 flex flex-col gap-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-zinc-800/60 bg-zinc-900/50 px-4 py-2.5 transition-all duration-200 focus-within:border-zinc-600 focus-within:bg-zinc-900/80 focus-within:ring-1 focus-within:ring-zinc-600/50">
          <svg className="h-4 w-4 shrink-0 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, skills, or role..."
            className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-600 outline-none"
          />
          {search && (
            <button onClick={() => setSearch('')} className="shrink-0 rounded p-0.5 text-zinc-600 transition-colors hover:text-zinc-400">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="appearance-none rounded-lg border border-zinc-800/60 bg-zinc-900/50 py-2 pl-3 pr-8 text-xs text-zinc-300 outline-none transition-all duration-200 focus:border-zinc-600 focus:bg-zinc-900/80 focus:ring-1 focus:ring-zinc-600/50"
            >
              {roles.map((r) => (
                <option key={r} value={r} className="bg-zinc-900 text-zinc-300">{roleLabels[r]}</option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          <div className="relative">
            <select
              value={ratingMin}
              onChange={(e) => setRatingMin(e.target.value)}
              className="appearance-none rounded-lg border border-zinc-800/60 bg-zinc-900/50 py-2 pl-3 pr-8 text-xs text-zinc-300 outline-none transition-all duration-200 focus:border-zinc-600 focus:bg-zinc-900/80 focus:ring-1 focus:ring-zinc-600/50"
            >
              {ratingOptions.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-zinc-900 text-zinc-300">{opt.label}</option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="rounded-lg border border-zinc-800/60 px-3 py-2 text-[11px] font-medium text-zinc-500 transition-all hover:border-zinc-700 hover:text-zinc-400"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <Skeleton />
      ) : (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${page}-${search}-${role}-${ratingMin}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {freelancers.map((f, i) => (
                <FreelancerCard key={f.id} freelancer={f} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {freelancers.length === 0 && <EmptyState hasFilters={hasFilters} onClear={clearFilters} />}

          {totalPages > 1 && <Pagination page={page} totalPages={totalPages} setPage={setPage} />}
        </>
      )}
    </div>
  )
}
