import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, Grid3X3, List, X, ChevronDown, MapPin } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import HostelGrid from '@/components/hostel/HostelGrid'
import FilterSidebar from '@/components/hostel/FilterSidebar'
import EmptyState from '@/components/shared/EmptyState'
import { hostelService } from '@/services/hostelService'

const SORT_OPTIONS = [
  { value: '', label: 'Recommended' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'starting_price', label: 'Price: Low to High' },
  { value: '-starting_price', label: 'Price: High to Low' },
  { value: '-created_at', label: 'Newest First' },
]

export default function HostelListing() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [hostels, setHostels] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [layout, setLayout] = useState('grid')
  const [showSort, setShowSort] = useState(false)
  const [cities, setCities] = useState([])

  const filters = {
    q: searchParams.get('q') || '',
    city: searchParams.get('city') || '',
    cities: searchParams.get('cities') ? searchParams.get('cities').split(',') : [],
    gender: searchParams.get('gender') || '',
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
    amenities: searchParams.get('amenities') ? searchParams.get('amenities').split(',') : [],
    sort: searchParams.get('sort') || '',
  }

  useEffect(() => {
    hostelService.cities().then(({ data }) => {
      if (Array.isArray(data)) setCities(data)
    }).catch(() => {})
  }, [])

  const fetchHostels = useCallback(async () => {
    setLoading(true)
    try {
      const params = {}
      if (filters.q) params.search = filters.q
      if (filters.city) params.city = filters.city
      if (filters.cities.length) params.city = filters.cities.join(',')
      if (filters.gender) params.gender = filters.gender
      if (filters.priceMin) params.price_min = filters.priceMin
      if (filters.priceMax) params.price_max = filters.priceMax
      if (filters.amenities.length) params.amenities = filters.amenities.join(',')
      if (filters.sort) params.ordering = filters.sort
      const { data } = await hostelService.list(params)
      setHostels(data.results || data)
      setTotal(data.count || data.length || 0)
    } catch {
      setHostels([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [filters.q, filters.city, filters.cities.join(), filters.gender, filters.priceMin, filters.priceMax, filters.amenities.join(), filters.sort])

  useEffect(() => { fetchHostels() }, [fetchHostels])

  const updateParams = (key, value) => {
    const params = new URLSearchParams(searchParams)
    if (value) params.set(key, value)
    else params.delete(key)
    setSearchParams(params)
  }

  const handleFilterChange = (next) => {
    const params = new URLSearchParams()
    if (next.q) params.set('q', next.q)
    if (next.gender) params.set('gender', next.gender)
    if (next.cities.length) params.set('cities', next.cities.join(','))
    if (next.amenities.length) params.set('amenities', next.amenities.join(','))
    if (next.priceMin) params.set('priceMin', next.priceMin)
    if (next.priceMax) params.set('priceMax', next.priceMax)
    if (next.sort) params.set('sort', next.sort)
    setSearchParams(params)
  }

  const clearFilters = () => setSearchParams({})

  const hasActiveFilters = filters.gender || filters.cities.length > 0 || filters.amenities.length > 0 || filters.priceMin || filters.priceMax || filters.q

  const activeFilterCount = [filters.gender, filters.cities.length > 0, filters.amenities.length > 0, filters.priceMin || filters.priceMax, filters.q].filter(Boolean).length

  return (
    <PageTransition>
      <main className="pt-28 pb-20">
        <div className="max-container section-padding">
          {/* Search & Controls Bar */}
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <div className="glass rounded-2xl p-1.5 flex items-center gap-1.5 flex-1 max-w-3xl">
                <div className="relative flex-1">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400" />
                  <input
                    type="text"
                    value={filters.q}
                    onChange={(e) => updateParams('q', e.target.value)}
                    placeholder="Search by name, location, city..."
                    className="w-full bg-transparent pl-12 pr-4 py-3.5 text-beige-50 placeholder:text-charcoal-500 focus:outline-none text-base"
                  />
                  {filters.q && (
                    <button onClick={() => updateParams('q', '')} className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal-500 hover:text-beige-300 transition-colors">
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* Mobile filter toggle */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden relative p-3.5 rounded-xl glass hover:bg-charcoal-800/80 transition-all"
              >
                <SlidersHorizontal size={18} className="text-charcoal-400" />
                {activeFilterCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-beige-500 text-charcoal-950 text-[10px] font-bold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Sort dropdown */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setShowSort(!showSort)}
                  className="glass rounded-2xl px-4 py-3.5 flex items-center gap-2 text-sm text-charcoal-400 hover:text-beige-300 transition-all min-w-[150px]"
                >
                  <span className="flex-1 text-left">{SORT_OPTIONS.find((o) => o.value === filters.sort)?.label || 'Recommended'}</span>
                  <ChevronDown size={14} className={`transition-transform ${showSort ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {showSort && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowSort(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: -5, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full right-0 mt-2 w-52 bg-charcoal-900 border border-beige-50/10 rounded-2xl shadow-deep overflow-hidden z-50"
                      >
                        {SORT_OPTIONS.map((opt) => {
                          const active = filters.sort === opt.value
                          return (
                            <button
                              key={opt.value}
                              onClick={() => { updateParams('sort', opt.value); setShowSort(false) }}
                              className={`w-full text-left px-4 py-3 text-sm transition-all ${
                                active
                                  ? 'text-beige-200 bg-beige-500/8'
                                  : 'text-charcoal-400 hover:text-beige-300 hover:bg-beige-50/5'
                              }`}
                            >
                              {opt.label}
                            </button>
                          )
                        })}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Grid/List toggle */}
              <div className="glass rounded-2xl p-1.5 flex items-center gap-1">
                <button
                  onClick={() => setLayout('grid')}
                  className={`p-2.5 rounded-xl transition-all ${layout === 'grid' ? 'bg-beige-500/10 text-beige-300' : 'text-charcoal-500 hover:text-beige-300'}`}
                >
                  <Grid3X3 size={16} />
                </button>
                <button
                  onClick={() => setLayout('list')}
                  className={`p-2.5 rounded-xl transition-all ${layout === 'list' ? 'bg-beige-500/10 text-beige-300' : 'text-charcoal-500 hover:text-beige-300'}`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>

            {/* Active filter chips */}
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-2 mt-4"
              >
                {filters.q && (
                  <span className="chip flex items-center gap-1.5 bg-beige-500/8 text-beige-300 border-beige-500/15">
                    <Search size={12} /> &ldquo;{filters.q}&rdquo;
                    <button onClick={() => updateParams('q', '')} className="hover:text-beige-50 ml-1">
                      <X size={12} />
                    </button>
                  </span>
                )}
                {filters.gender && (
                  <span className="chip bg-beige-500/8 text-beige-300 border-beige-500/15">
                    {filters.gender === 'boys' ? 'Boys' : filters.gender === 'girls' ? 'Girls' : 'Co-Living'}
                    <button onClick={() => updateParams('gender', '')} className="hover:text-beige-50 ml-1">
                      <X size={12} />
                    </button>
                  </span>
                )}
                {filters.cities.map((c) => (
                  <span key={c} className="chip bg-beige-500/8 text-beige-300 border-beige-500/15">
                    <MapPin size={12} /> {c}
                    <button onClick={() => updateParams('cities', filters.cities.filter((x) => x !== c).join(','))} className="hover:text-beige-50 ml-1">
                      <X size={12} />
                    </button>
                  </span>
                ))}
                {(filters.priceMin || filters.priceMax) && (
                  <span className="chip bg-beige-500/8 text-beige-300 border-beige-500/15">
                    ₹{filters.priceMin || '0'} – ₹{filters.priceMax || '∞'}
                    <button onClick={() => { updateParams('priceMin', ''); updateParams('priceMax', '') }} className="hover:text-beige-50 ml-1">
                      <X size={12} />
                    </button>
                  </span>
                )}
                <button onClick={clearFilters} className="text-xs text-charcoal-500 hover:text-beige-300 transition-colors ml-2">
                  Clear all
                </button>
              </motion.div>
            )}
          </div>

          {/* Main layout: sidebar + results */}
          <div className="flex gap-8">
            {/* Desktop sidebar */}
            <div className="hidden lg:block w-72 shrink-0">
              <FilterSidebar filters={filters} onFilterChange={handleFilterChange} onReset={clearFilters} />
            </div>

            {/* Results */}
            <div className="flex-1 min-w-0">
              {/* Results count */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-charcoal-400 text-sm">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full border-2 border-beige-500/30 border-t-beige-500 animate-spin" />
                      Searching...
                    </span>
                  ) : (
                    <>{total} {total === 1 ? 'hostel' : 'hostels'} found</>
                  )}
                  {(filters.q || filters.city || filters.cities.length > 0) && !loading && (
                    <span className="text-beige-400">
                      {' '}for &ldquo;{filters.q || filters.city || filters.cities.join(', ')}&rdquo;
                    </span>
                  )}
                </p>
                {/* Sort mobile (visible on smaller screens) */}
                <select
                  value={filters.sort}
                  onChange={(e) => updateParams('sort', e.target.value)}
                  className="sm:hidden bg-charcoal-800 border border-beige-50/10 rounded-xl px-3 py-2 text-sm text-beige-50 focus:outline-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <HostelGrid
                hostels={hostels}
                loading={loading}
                layout={layout}
                empty={
                  <EmptyState
                    icon={Search}
                    title="No hostels found"
                    description="Try adjusting your search or filters to find more options."
                    action={hasActiveFilters ? { label: 'Clear filters', onClick: clearFilters } : undefined}
                  />
                }
              />
            </div>
          </div>
        </div>

        {/* Mobile filter drawer */}
        <FilterSidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={clearFilters}
          show={showMobileFilters}
          onClose={() => setShowMobileFilters(false)}
        />
      </main>
    </PageTransition>
  )
}
