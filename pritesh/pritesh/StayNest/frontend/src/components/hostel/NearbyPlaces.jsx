import { motion } from 'framer-motion'
import {
  Train, Hospital, ShoppingBag, Trees,
  Landmark, Utensils, Bus, Building2
} from 'lucide-react'
import { staggerContainer, staggerItem } from '@/lib/animations'

const nearbyMap = {
  general: [
    { icon: Train, label: 'Railway Station', distance: '2.5 km', time: '10 min drive' },
    { icon: Bus, label: 'Bus Stop', distance: '500 m', time: '5 min walk' },
    { icon: ShoppingBag, label: 'Shopping Mall', distance: '1.8 km', time: '6 min drive' },
    { icon: Hospital, label: 'Hospital', distance: '3 km', time: '12 min drive' },
    { icon: Utensils, label: 'Restaurants', distance: '200 m', time: '2 min walk' },
    { icon: Trees, label: 'Park', distance: '1 km', time: '8 min walk' },
    { icon: Building2, label: 'ATM / Bank', distance: '300 m', time: '3 min walk' },
    { icon: Landmark, label: 'Metro Station', distance: '1.2 km', time: '8 min drive' },
  ],
}

export default function NearbyPlaces() {
  const places = nearbyMap.general

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div>
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Location</p>
          <h2 className="text-2xl md:text-3xl font-bold text-beige-50">What&apos;s nearby</h2>
        </div>
      </div>

      <motion.div
        variants={staggerContainer(0.03)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {places.map((place) => {
          const Icon = place.icon
          return (
            <motion.div
              key={place.label}
              variants={staggerItem}
              whileHover={{ x: 3 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-charcoal-900/40 border border-beige-50/5 hover:bg-charcoal-900/60 hover:border-beige-50/10 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-beige-500/10 to-beige-600/5 border border-beige-500/15 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-beige-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-beige-50">{place.label}</p>
                <p className="text-xs text-charcoal-500 mt-0.5">{place.distance}</p>
              </div>
              <span className="text-[11px] text-beige-400/60 font-medium whitespace-nowrap px-2.5 py-1 rounded-lg bg-beige-500/5 border border-beige-500/10">
                {place.time}
              </span>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

