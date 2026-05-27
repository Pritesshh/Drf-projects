import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin } from 'lucide-react'
import { hostelService } from '@/services/hostelService'

const suggestions = [
  'Premium hostels in Bangalore',
  'Co-living in Mumbai',
  'Student hostels Delhi',
  'PG in Chennai',
  'Best hostels near me',
]

export default function AnimatedSearch() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [cities, setCities] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [currentSuggestion, setCurrentSuggestion] = useState(0)
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    hostelService.cities().then(({ data }) => setCities(data)).catch(() => {})
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSuggestion((prev) => (prev + 1) % suggestions.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/hostels?q=${encodeURIComponent(query.trim())}`)
  }

  const selectCity = (city) => {
    setQuery(city)
    setShowSuggestions(false)
    navigate(`/hostels?city=${encodeURIComponent(city)}`)
  }

  const filteredCities = query.length > 0
    ? cities.filter((c) => c.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : []

  return (
    <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto">
      <motion.div
        animate={{
          boxShadow: focused
            ? '0 8px 40px rgba(34, 211, 238, 0.08), 0 0 80px rgba(34, 211, 238, 0.03)'
            : '0 8px 32px rgba(0, 0, 0, 0.12)',
          borderColor: focused ? 'rgba(34, 211, 238, 0.2)' : 'rgba(248, 237, 216, 0.05)',
        }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="glass rounded-2xl p-1.5 flex items-center gap-1.5 shadow-deep"
      >
        <div className="relative flex-1">
          <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-beige-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setShowSuggestions(true)
            }}
            onFocus={() => { setShowSuggestions(true); setFocused(true) }}
            onBlur={() => { setTimeout(() => setShowSuggestions(false), 200); setFocused(false) }}
            placeholder=""
            className="w-full bg-transparent pl-12 pr-4 py-4 text-beige-50 placeholder:text-charcoal-500 focus:outline-none text-base"
          />
          {!query && (
            <span className="absolute left-12 top-1/2 -translate-y-1/2 text-charcoal-500 text-base pointer-events-none flex gap-1">
              <span>Search</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={currentSuggestion}
                  initial={{ y: 12, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -12, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                  className="text-beige-400/60"
                >
                  {suggestions[currentSuggestion]}
                </motion.span>
              </AnimatePresence>
            </span>
          )}
        </div>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn-cyan flex items-center gap-2 px-6 py-3.5"
        >
          <Search size={18} />
          <span className="hidden sm:inline">Search</span>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {showSuggestions && filteredCities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl p-2 shadow-deep overflow-hidden"
          >
            <div className="px-3 py-2 text-xs text-charcoal-500 font-medium tracking-wider uppercase">
              Cities
            </div>
            {filteredCities.map((city, i) => (
              <motion.button
                key={city}
                type="button"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                onMouseDown={() => selectCity(city)}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-charcoal-400 hover:text-beige-50 hover:bg-beige-50/5 transition-all text-left"
              >
                <MapPin size={15} className="text-beige-500" />
                {city}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}
