import { motion } from 'framer-motion'
import { Bed, Users, DoorOpen, Ruler, CheckCircle } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

export default function HostelRooms({ rooms = [], selectedRoom, onSelect }) {
  if (!rooms.length) return null

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div>
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Pricing</p>
          <h2 className="text-2xl md:text-3xl font-bold text-beige-50">Available room types</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {rooms.map((room, i) => {
          const isSelected = selectedRoom?.id === room.id
          const isLowStock = room.available_beds > 0 && room.available_beds <= 2
          const isSoldOut = room.available_beds === 0
          const occupancy = Math.round(((room.total_beds - room.available_beds) / room.total_beds) * 100)

          return (
            <motion.button
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, ease: [0.25, 1, 0.5, 1] }}
              onClick={() => !isSoldOut && onSelect(isSelected ? null : room)}
              disabled={isSoldOut}
              className={`relative text-left p-6 rounded-2xl border transition-all duration-300 ${
                isSoldOut
                  ? 'border-beige-50/5 bg-charcoal-900/20 opacity-40 cursor-not-allowed'
                  : isSelected
                    ? 'border-beige-500/40 bg-beige-500/5 shadow-lg shadow-beige-500/5 ring-1 ring-beige-500/20'
                    : 'border-beige-50/5 bg-charcoal-900/40 hover:border-beige-50/15 hover:bg-charcoal-900/60 hover:shadow-md'
              }`}
            >
              {/* Sold out badge */}
              {isSoldOut && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="px-4 py-2 rounded-xl bg-charcoal-950/80 backdrop-blur-sm text-charcoal-400 text-sm font-medium">Sold out</span>
                </div>
              )}

              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute top-4 right-4">
                  <CheckCircle size={20} className="text-beige-500" />
                </div>
              )}

              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-beige-500/10 to-beige-600/5 border border-beige-500/20 flex items-center justify-center">
                    <DoorOpen size={20} className="text-beige-400" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-beige-50">{room.room_type_display}</p>
                    {room.room_size && (
                      <p className="text-xs text-charcoal-500 flex items-center gap-1 mt-0.5">
                        <Ruler size={11} /> {room.room_size} sq.ft
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-beige-200">{formatPrice(room.price_per_month)}</p>
                  <p className="text-xs text-charcoal-500">/month</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-2.5 rounded-xl bg-charcoal-800/50">
                  <Bed size={15} className="text-charcoal-500 mx-auto mb-1" />
                  <p className="text-sm font-semibold text-beige-50">{room.total_beds}</p>
                  <p className="text-[10px] text-charcoal-500">Beds</p>
                </div>
                <div className="text-center p-2.5 rounded-xl bg-charcoal-800/50">
                  <Users size={15} className="text-charcoal-500 mx-auto mb-1" />
                  <p className="text-sm font-semibold text-beige-50">{room.available_beds}</p>
                  <p className="text-[10px] text-charcoal-500">Available</p>
                </div>
                <div className="text-center p-2.5 rounded-xl bg-charcoal-800/50">
                  <div className="w-full h-1.5 rounded-full bg-charcoal-700 mx-auto mb-1.5 mt-0.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${occupancy}%` }}
                      viewport={{ once: true }}
                      className={`h-full rounded-full ${occupancy >= 80 ? 'bg-beige-500' : occupancy >= 50 ? 'bg-beige-400' : 'bg-emerald-500'}`}
                    />
                  </div>
                  <p className="text-sm font-semibold text-beige-50">{occupancy}%</p>
                  <p className="text-[10px] text-charcoal-500">Occupied</p>
                </div>
              </div>

              {/* Deposit + availability */}
              <div className="flex items-center justify-between pt-4 border-t border-beige-50/5">
                <span className="text-xs text-charcoal-500">Deposit: {formatPrice(room.security_deposit)}</span>
                {isLowStock && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs text-beige-400 font-medium px-3 py-1 rounded-full bg-beige-500/10 border border-beige-500/20"
                  >
                    Only {room.available_beds} left
                  </motion.span>
                )}
                {room.available_beds > 2 && (
                  <span className="text-xs text-emerald-400/70 font-medium">{room.available_beds} available</span>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
