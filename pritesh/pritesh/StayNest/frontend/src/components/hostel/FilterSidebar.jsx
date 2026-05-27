import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, SlidersHorizontal, RotateCcw } from 'lucide-react'

const GENDERS = [
  { value: '', label: 'All' },
  { value: 'boys', label: 'Boys Only' },
  { value: 'girls', label: 'Girls Only' },
  { value: 'co-living', label: 'Co-Living' },
]

const AMENITY_FILTERS = [
  { key: 'ac', label: 'AC Rooms' },
  { key: 'wifi', label: 'WiFi' },
  { key: 'meals', label: 'Meals Included' },
  { key: 'gym', label: 'Gym' },
  { key: 'security', label: '24/7 Security' },
  { key: 'power_backup', label: 'Power Backup' },
]

const CITIES = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Jaipur']

const PRICE_PRESETS = [
  { label: 'Under ₹5K', min: '', max: '5000' },
  { label: '₹5K - ₹10K', min: '5000', max: '10000' },
  { label: '₹10K - ₹15K', min: '10000', max: '15000' },
  { label: '₹15K - ₹25K', min: '15000', max: '25000' },
  { label: '₹25K+', min: '25000', max: '' },
]

export default function FilterSidebar({ filters, onFilterChange, onReset, show, onClose }) {
  const [local, setLocal] = useState(filters)

  useEffect(() => { setLocal(filters) }, [filters])

  const update = (key, value) => {
    const next = { ...local, [key]: value }
    setLocal(next)
    onFilterChange(next)
  }

  const toggleCity = (city) => {
    const current = local.cities || []
    const next = current.includes(city) ? current.filter((c) => c !== city) : [...current, city]
    update('cities', next)
  }

  const toggleAmenity = (key) => {
    const current = local.amenities || []
    const next = current.includes(key) ? current.filter((a) => a !== key) : [...current, key]
    update('amenities', next)
  }

  const handleReset = () => {
    const empty = { q: '', gender: '', cities: [], amenities: [], priceMin: '', priceMax: '', sort: '' }
    setLocal(empty)
    onReset()
  }

  const hasActiveFilters = local.gender || (local.cities || []).length > 0 || (local.amenities || []).length > 0 || local.priceMin || local.priceMax

  const sidebarContent = (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal size={18} className="text-beige-400" />
          <h3 className="text-lg font-semibold text-beige-50">Filters</h3>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1.5 rounded-lg text-charcoal-500 hover:text-beige-300 hover:bg-beige-50/5 transition-all lg:hidden">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Search */}
      <div>
        <label className="text-xs text-charcoal-400 mb-2 block font-medium">Search</label>
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-500" />
          <input
            type="text"
            value={local.q || ''}
            onChange={(e) => update('q', e.target.value)}
            placeholder="Name, location..."
            className="w-full bg-charcoal-800/80 border border-beige-50/10 rounded-xl pl-10 pr-4 py-3 text-sm text-beige-50 placeholder:text-charcoal-500 focus:outline-none focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/15 transition-all"
          />
        </div>
      </div>

      {/* City */}
      <div>
        <label className="text-xs text-charcoal-400 mb-3 block font-medium">City</label>
        <div className="space-y-1.5 max-h-48 overflow-y-auto scrollbar-hide pr-1">
          {CITIES.map((city) => {
            const selected = (local.cities || []).includes(city)
            return (
              <button
                key={city}
                onClick={() => toggleCity(city)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                  selected
                    ? 'bg-beige-500/10 text-beige-200 border border-beige-500/20'
                    : 'text-charcoal-400 hover:text-beige-300 hover:bg-beige-50/5 border border-transparent'
                }`}
              >
                <div className={`w-4 h-4 rounded-md border-2 flex items-center justify-center transition-all ${
                  selected ? 'border-beige-500 bg-beige-500' : 'border-charcoal-600'
                }`}>
                  {selected && <X size={10} className="text-charcoal-950" />}
                </div>
                <span>{city}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Gender */}
      <div>
        <label className="text-xs text-charcoal-400 mb-3 block font-medium">Gender</label>
        <div className="flex flex-wrap gap-2">
          {GENDERS.map((g) => {
            const active = local.gender === g.value
            return (
              <button
                key={g.value}
                onClick={() => update('gender', active ? '' : g.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-beige-500/10 text-beige-200 border border-beige-500/20 shadow-sm'
                    : 'bg-charcoal-800/50 text-charcoal-400 hover:text-beige-300 border border-beige-50/5 hover:border-beige-50/10'
                }`}
              >
                {g.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-xs text-charcoal-400 mb-3 block font-medium">Monthly Rent</label>
        <div className="flex items-center gap-3 mb-3">
          <input
            type="number"
            placeholder="Min"
            value={local.priceMin || ''}
            onChange={(e) => update('priceMin', e.target.value)}
            className="w-full bg-charcoal-800/80 border border-beige-50/10 rounded-xl px-3.5 py-2.5 text-sm text-beige-50 placeholder:text-charcoal-500 focus:outline-none focus:border-cyan-400/40 transition-all"
          />
          <span className="text-charcoal-600 text-sm">—</span>
          <input
            type="number"
            placeholder="Max"
            value={local.priceMax || ''}
            onChange={(e) => update('priceMax', e.target.value)}
            className="w-full bg-charcoal-800/80 border border-beige-50/10 rounded-xl px-3.5 py-2.5 text-sm text-beige-50 placeholder:text-charcoal-500 focus:outline-none focus:border-cyan-400/40 transition-all"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRICE_PRESETS.map((p) => {
            const active = local.priceMin === p.min && local.priceMax === p.max
            return (
              <button
                key={p.label}
                onClick={() => update('priceMin', active ? '' : p.min) || update('priceMax', active ? '' : p.max)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? 'bg-beige-500/10 text-beige-300 border border-beige-500/20'
                    : 'bg-charcoal-800/50 text-charcoal-400 hover:text-beige-300 border border-beige-50/5'
                }`}
              >
                {p.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <label className="text-xs text-charcoal-400 mb-3 block font-medium">Amenities</label>
        <div className="space-y-1.5">
          {AMENITY_FILTERS.map((a) => {
            const selected = (local.amenities || []).includes(a.key)
            return (
              <button
                key={a.key}
                onClick={() => toggleAmenity(a.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                  selected
                    ? 'bg-beige-500/10 text-beige-200 border border-beige-500/20'
                    : 'text-charcoal-400 hover:text-beige-300 hover:bg-beige-50/5 border border-transparent'
                }`}
              >
                <div className={`w-4 h-4 rounded-md border-2 flex items-center justify-center transition-all ${
                  selected ? 'border-beige-500 bg-beige-500' : 'border-charcoal-600'
                }`}>
                  {selected && <X size={10} className="text-charcoal-950" />}
                </div>
                <span>{a.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Reset */}
      {hasActiveFilters && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handleReset}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-beige-500/20 text-beige-300 hover:bg-beige-500/10 transition-all text-sm"
        >
          <RotateCcw size={14} /> Reset all filters
        </motion.button>
      )}
    </div>
  )

  // Mobile: slide-in overlay
  if (show !== undefined) {
    return (
      <AnimatePresence>
        {show && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-charcoal-950/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-charcoal-900 border-r border-beige-50/5 z-50 overflow-y-auto p-6 lg:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    )
  }

  // Desktop: static sidebar
  return (
    <aside className="bg-charcoal-900/40 border border-beige-50/5 rounded-2xl p-6 h-fit sticky top-28">
      {sidebarContent}
    </aside>
  )
}
