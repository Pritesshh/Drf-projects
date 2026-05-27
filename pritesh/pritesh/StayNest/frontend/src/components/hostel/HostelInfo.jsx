import { motion } from 'framer-motion'
import { MapPin, Star, Home, Calendar, Shield, Clock, Users, Award } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/utils'

const genderInfo = {
  'boys': { label: 'Boys Only', variant: 'info' },
  'girls': { label: 'Girls Only', variant: 'danger' },
  'co-living': { label: 'Co-Living', variant: 'premium' },
}

const quickStats = [
  { key: 'established', icon: Calendar, label: 'Available since', format: () => '2024' },
  { key: 'rating', icon: Award, label: 'Rating', format: (v) => `${v} / 5` },
  { key: 'total_reviews', icon: Users, label: 'Reviews', format: (v) => `${v} total` },
  { key: 'starting_price', icon: Home, label: 'Starting from', format: (v) => formatPrice(v) },
]

export default function HostelInfo({ hostel }) {
  const info = genderInfo[hostel.gender] || genderInfo['co-living']

  return (
    <div>
      {/* Title row */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-beige-50 leading-[0.92] mb-4 text-balance">
            {hostel.name}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-charcoal-400 text-sm">
              <MapPin size={15} />
              <span>{hostel.location}{hostel.city ? `, ${hostel.city}` : ''}{hostel.state ? `, ${hostel.state}` : ''}</span>
            </div>
            <Badge variant={info.variant}>{info.label}</Badge>
            {hostel.is_featured && (
              <Badge variant="premium" className="flex items-center gap-1">
                <Award size={12} /> Featured
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Rating + Price strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap items-center gap-6 py-5 px-6 rounded-2xl bg-charcoal-900/40 border border-beige-50/5 mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-beige-500/10">
            <Star size={18} className="text-beige-400 fill-beige-400" />
            <span className="text-xl font-bold text-beige-50">{hostel.rating}</span>
          </div>
          <div>
            <p className="text-sm font-medium text-beige-50">{hostel.rating} out of 5</p>
            <p className="text-xs text-charcoal-500">{hostel.total_reviews} review{hostel.total_reviews !== 1 ? 's' : ''}</p>
          </div>
        </div>
        <div className="hidden sm:block w-px h-10 bg-beige-50/5" />
        <div>
          <p className="text-xs text-charcoal-400 mb-0.5">Starting from</p>
          <p className="text-2xl font-bold text-beige-200">{hostel.starting_price ? formatPrice(hostel.starting_price) : '—'}<span className="text-sm font-normal text-charcoal-500">/month</span></p>
        </div>
      </motion.div>

      {/* Quick stats grid */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8"
      >
        {quickStats.map((stat) => {
          const Icon = stat.icon
          const value = hostel[stat.key]
          return (
            <motion.div
              key={stat.key}
              whileHover={{ y: -2 }}
              className="card-base rounded-xl p-4 text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-beige-500/8 border border-beige-500/15 flex items-center justify-center mx-auto mb-2.5">
                <Icon size={17} className="text-beige-400" />
              </div>
              <p className="text-lg font-bold text-beige-50">{stat.format(value)}</p>
              <p className="text-xs text-charcoal-500 mt-0.5">{stat.label}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Description */}
      <div className="prose-custom">
        <p className="text-charcoal-300 leading-relaxed text-lg md:text-xl font-light">
          {hostel.description}
        </p>
      </div>
    </div>
  )
}
