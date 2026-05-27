import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { hostelService } from '@/services/hostelService'
import { CITY_IMAGES } from '@/lib/constants'
import SectionLabel from '@/components/shared/SectionLabel'

export default function CityCategories() {
  const navigate = useNavigate()
  const [cities, setCities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    hostelService.cities()
      .then(({ data }) => {
        setCities(data.map((name) => ({
          name,
          image: CITY_IMAGES[name] || 'https://images.unsplash.com/photo-1596178060671-1c2fac586c6f?w=600',
        })))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section className="relative py-28 md:py-36">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
          <div className="mb-14">
            <Skeleton className="h-4 w-24 mb-4" />
            <Skeleton className="h-10 w-64 mb-3" />
            <Skeleton className="h-5 w-96" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="aspect-[4/5] rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (cities.length === 0) return null

  return (
    <section className="relative py-28 md:py-36">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-beige-500/3 rounded-full blur-4xl" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-14"
        >
          <SectionLabel icon={MapPin}>Explore Cities</SectionLabel>
          <h2 className="section-title mb-4">
            Find hostels in top cities
          </h2>
          <p className="section-subtitle">
            Discover premium accommodations across India&apos;s most vibrant cities.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cities.slice(0, 8).map((city, i) => (
            <motion.button
              key={city.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => navigate(`/hostels?city=${encodeURIComponent(city.name)}`)}
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden bg-charcoal-900 border border-beige-50/5 hover:border-beige-50/10 transition-all duration-500"
            >
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/30 to-transparent" />
              <div className="absolute inset-0 bg-charcoal-950/20 group-hover:bg-charcoal-950/0 transition-colors duration-500" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-beige-50 mb-1.5">{city.name}</h3>
                <div className="flex items-center gap-1 text-charcoal-400 text-sm group-hover:text-beige-300 transition-colors">
                  <span>Explore stays</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
