import { motion } from 'framer-motion'
import { MapPin, Navigation, ExternalLink } from 'lucide-react'

export default function MapSection({ hostel }) {
  const hasCoords = hostel.latitude && hostel.longitude
  const mapSrc = hasCoords
    ? `https://www.google.com/maps?q=${hostel.latitude},${hostel.longitude}&z=15&output=embed`
    : null
  const dirUrl = hasCoords
    ? `https://www.google.com/maps/dir/?api=1&destination=${hostel.latitude},${hostel.longitude}`
    : `https://www.google.com/maps/search/${encodeURIComponent(`${hostel.name} ${hostel.location}, ${hostel.city}`)}`

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div>
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Location</p>
          <h2 className="text-2xl md:text-3xl font-bold text-beige-50">Find us on map</h2>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="card-base rounded-3xl overflow-hidden"
      >
        <div className="relative aspect-[21/9] min-h-[300px] bg-charcoal-800">
          {mapSrc ? (
            <iframe
              src={mapSrc}
              title={`${hostel.name} location`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <MapPin size={40} className="text-charcoal-600 mx-auto mb-3" />
                <p className="text-charcoal-500 text-sm">{hostel.location}{hostel.city ? `, ${hostel.city}` : ''}</p>
              </div>
            </div>
          )}

          {/* Overlay info */}
          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-charcoal-950/80 to-transparent">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-beige-50">
                <MapPin size={16} className="text-beige-400" />
                <span className="text-sm font-medium">{hostel.location}{hostel.city ? `, ${hostel.city}` : ''}</span>
              </div>
              <motion.a
                whileHover={{ scale: 1.02 }}
                href={dirUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-beige-500/10 border border-beige-500/20 text-beige-300 text-sm hover:bg-beige-500/20 transition-all"
              >
                <Navigation size={14} /> Get directions <ExternalLink size={12} />
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
