import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Star, Heart, Wifi, Snowflake, Utensils, Dumbbell, Shield } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const amenityIcons = {
  wifi: Wifi,
  ac: Snowflake,
  meals: Utensils,
  gym: Dumbbell,
  security: Shield,
}

function getBookmarked() {
  try { return JSON.parse(localStorage.getItem('sn_bookmarks') || '[]') } catch { return [] }
}

export default function HostelCard({ hostel, index = 0, layout = 'grid' }) {
  const [bookmarked, setBookmarked] = useState(() => getBookmarked().includes(hostel.id))
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const toggleBookmark = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    const current = getBookmarked()
    const next = bookmarked ? current.filter((id) => id !== hostel.id) : [...current, hostel.id]
    localStorage.setItem('sn_bookmarks', JSON.stringify(next))
    setBookmarked(!bookmarked)
  }, [bookmarked, hostel.id])

  const amenities = hostel.amenities || hostel.amenity_list || []
  const topAmenities = amenities.slice(0, 3)
  const imageUrl = hostel.images?.[0]
  const isList = layout === 'list'

  if (isList) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, delay: index * 0.03, ease: [0.25, 1, 0.5, 1] }}
      >
        <Link
          to={`/hostels/${hostel.slug}`}
          className="group flex gap-0 card-base rounded-2xl overflow-hidden card-hover"
        >
          <div className="relative w-56 shrink-0 overflow-hidden bg-charcoal-800">
            {imageUrl && !imgError ? (
              <>
                <motion.img
                  src={imageUrl}
                  alt={hostel.name}
                  className={cn('w-full h-full object-cover', imgLoaded ? 'opacity-100' : 'opacity-0')}
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgError(true)}
                  loading="lazy"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                />
                {!imgLoaded && <div className="absolute inset-0 skeleton-pulse" />}
              </>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-charcoal-700 to-charcoal-900" />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-charcoal-900/40" />
          </div>
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-beige-50 group-hover:text-beige-300 transition-colors line-clamp-1">
                      {hostel.name}
                    </h3>
                    {hostel.is_featured && <Badge variant="premium" className="text-[10px] px-2 py-0.5">Featured</Badge>}
                  </div>
                  <div className="flex items-center gap-1.5 text-charcoal-500 text-sm mb-3">
                    <MapPin size={13} />
                    <span className="line-clamp-1">{hostel.location}, {hostel.city}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-beige-500/10 shrink-0">
                  <Star size={13} className="text-beige-400 fill-beige-400" />
                  <span className="text-sm font-semibold text-beige-50">{hostel.rating}</span>
                  <span className="text-xs text-charcoal-500">({hostel.total_reviews})</span>
                </div>
              </div>
              <p className="text-charcoal-400 text-sm leading-relaxed line-clamp-1 mb-3">
                {hostel.short_description || hostel.description}
              </p>
              {topAmenities.length > 0 && (
                <div className="flex items-center gap-2">
                  {topAmenities.map((a) => {
                    const name = typeof a === 'string' ? a : (a.name || a)
                    const key = name.toLowerCase().replace(/\s+/g, '_')
                    const Icon = amenityIcons[key] || amenityIcons[Object.keys(amenityIcons).find((k) => name.toLowerCase().includes(k))]
                    return (
                      <span key={name} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-charcoal-800/60 text-charcoal-400 text-xs border border-beige-50/5">
                        {Icon && <Icon size={12} />} {name}
                      </span>
                    )
                  })}
                </div>
              )}
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-beige-50/5">
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold text-beige-50">{formatPrice(hostel.starting_price)}</span>
                <span className="text-xs text-charcoal-500">/month</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-charcoal-500">{hostel.gender === 'boys' ? 'Boys' : hostel.gender === 'girls' ? 'Girls' : 'Co-Living'}</span>
                <button
                  onClick={toggleBookmark}
                  className="p-2 rounded-lg hover:bg-beige-50/5 transition-all"
                >
                  <Heart size={16} className={bookmarked ? 'text-beige-400 fill-beige-400' : 'text-charcoal-500'} />
                </button>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.55, delay: index * 0.04, ease: [0.25, 1, 0.5, 1] }}
      whileHover={{ y: -6 }}
    >
      <Link
        to={`/hostels/${hostel.slug}`}
        className="group block card-base rounded-3xl overflow-hidden card-hover h-full"
      >
        {/* Cinematic image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-800">
          {imageUrl && !imgError ? (
            <>
              <motion.img
                src={imageUrl}
                alt={hostel.name}
                className={cn('w-full h-full object-cover', imgLoaded ? 'opacity-100' : 'opacity-0')}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                loading="lazy"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              />
              {!imgLoaded && <div className="absolute inset-0 skeleton-pulse" />}
            </>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-charcoal-700 to-charcoal-900" />
          )}

          {/* Gradient overlay */}
          <div className="overlay-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Top badges */}
          <div className="absolute top-4 left-4 flex gap-2 z-3">
            {hostel.is_featured && <Badge variant="premium" className="backdrop-blur-sm">Featured</Badge>}
            <Badge variant="default" className="backdrop-blur-sm bg-charcoal-950/60">
              {hostel.gender === 'boys' ? 'Boys' : hostel.gender === 'girls' ? 'Girls' : 'Co-Living'}
            </Badge>
          </div>

          {/* Bookmark */}
          <button
            onClick={toggleBookmark}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-xl bg-charcoal-950/60 backdrop-blur-sm border border-beige-50/10 hover:bg-charcoal-950/80 transition-all"
          >
            <Heart size={16} className={bookmarked ? 'text-beige-400 fill-beige-400' : 'text-beige-400/60'} />
          </button>

          {/* Rating */}
          <div className="absolute top-4 right-16 z-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-charcoal-950/70 backdrop-blur-sm border border-beige-50/10">
              <Star size={13} className="text-beige-400 fill-beige-400" />
              <span className="text-xs font-semibold text-beige-50">{hostel.rating}</span>
              <span className="text-xs text-charcoal-500">({hostel.total_reviews})</span>
            </div>
          </div>

          {/* Price tag */}
          <div className="absolute bottom-0 left-0 right-0 p-5 z-3">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-charcoal-950/80 backdrop-blur-sm border border-beige-50/10"
            >
              <span className="text-lg font-bold text-beige-50">{formatPrice(hostel.starting_price)}</span>
              <span className="text-xs text-charcoal-400">/mo</span>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 md:p-6">
          <h3 className="text-lg font-semibold text-beige-50 group-hover:text-beige-300 transition-colors duration-300 mb-2 line-clamp-1">
            {hostel.name}
          </h3>
          <div className="flex items-center gap-1.5 text-charcoal-500 text-sm mb-3">
            <MapPin size={14} />
            <span className="line-clamp-1">{hostel.location}, {hostel.city}</span>
          </div>
          <p className="text-charcoal-400 text-sm leading-relaxed line-clamp-2 mb-4">
            {hostel.short_description}
          </p>
          {topAmenities.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-4">
              {topAmenities.map((a) => {
                const name = typeof a === 'string' ? a : (a.name || a)
                const key = name.toLowerCase().replace(/\s+/g, '_')
                const Icon = amenityIcons[key]
                return (
                  <span key={name} className="chip text-[11px] px-2.5 py-1 bg-charcoal-800/60 text-charcoal-400 border-beige-50/10">
                    {Icon && <Icon size={11} />} {name}
                  </span>
                )
              })}
            </div>
          )}
          <div className="flex items-center justify-between pt-4 border-t border-beige-50/5">
            <span className="text-xs text-charcoal-500">{hostel.rooms?.length || 0} room types</span>
            <span className="flex items-center gap-1 text-charcoal-400 text-sm font-medium group-hover:text-beige-200 transition-all duration-300">
              View details
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >→</motion.span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
