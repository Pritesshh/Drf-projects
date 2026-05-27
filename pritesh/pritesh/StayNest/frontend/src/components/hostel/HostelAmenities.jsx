import { motion } from 'framer-motion'
import {
  Wifi, Tv, Snowflake, Wind, Dumbbell, Utensils, BookOpen, Shield,
  ParkingCircle, BugPlay, Refrigerator, Fan, Bath, ArmchairIcon, Zap
} from 'lucide-react'

const amenityIconMap = {
  wifi: Wifi, 'high-speed wifi': Wifi, internet: Wifi,
  ac: Snowflake, 'air conditioning': Snowflake, 'air conditioner': Snowflake,
  tv: Tv, 'led tv': Tv, television: Tv,
  gym: Dumbbell, 'fitness center': Dumbbell, workout: Dumbbell,
  meals: Utensils, food: Utensils, 'home-cooked meals': Utensils, dining: Utensils,
  'power backup': BugPlay, generator: BugPlay, inverter: BugPlay,
  parking: ParkingCircle, 'car parking': ParkingCircle,
  refrigerator: Refrigerator, fridge: Refrigerator,
  'study area': BookOpen, library: BookOpen, 'study room': BookOpen,
  security: Shield, '24/7 security': Shield, cctv: Shield,
  'common room': ArmchairIcon, lounge: ArmchairIcon,
  laundry: Wind, 'washing machine': Wind,
  'geyser': Bath, 'hot water': Bath,
  fan: Fan, ventilation: Fan,
  purification: Wind, 'water purifier': Wind, ro: Wind,
}

function getAmenityIcon(name) {
  const key = name.toLowerCase().trim()
  const found = Object.entries(amenityIconMap).find(([k]) => key.includes(k) || key.startsWith(k))
  return found ? found[1] : null
}

export default function HostelAmenities({ amenities = [] }) {
  if (!amenities.length) return null

  const items = amenities.map((a) => ({
    ...a,
    name: typeof a === 'string' ? a : (a.name || a),
    Icon: getAmenityIcon(typeof a === 'string' ? a : (a.name || a)),
  }))

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div>
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Amenities</p>
          <h2 className="text-2xl md:text-3xl font-bold text-beige-50">What this place offers</h2>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        {items.map((amenity, i) => {
          const Icon = amenity.Icon
          return (
            <motion.div
              key={`${amenity.id || amenity.name}-${i}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.025, ease: [0.25, 1, 0.5, 1] }}
              whileHover={{ x: 4 }}
              className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-charcoal-900/40 border border-beige-50/5 text-charcoal-300 text-sm hover:bg-charcoal-900/60 hover:border-beige-50/10 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-beige-500/10 to-beige-600/5 border border-beige-500/15 flex items-center justify-center shrink-0">
                {Icon ? <Icon size={17} className="text-beige-400" /> : <span className="text-beige-500 text-xs font-bold">•</span>}
              </div>
              <span className="text-beige-100">{amenity.name}</span>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
