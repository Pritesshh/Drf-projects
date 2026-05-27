import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import HostelCard from '@/components/hostel/HostelCard'
import { Skeleton } from '@/components/ui/skeleton'
import { hostelService } from '@/services/hostelService'
import SectionLabel from '@/components/shared/SectionLabel'

export default function FeaturedHostels() {
  const [hostels, setHostels] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    hostelService.featured()
      .then(({ data }) => setHostels(data.results || data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-beige-500/3 rounded-full blur-4xl" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <SectionLabel icon={Sparkles}>Featured Stays</SectionLabel>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-beige-50 leading-[0.95] mb-4">
              Curated for you
            </h2>
            <p className="text-lg text-charcoal-400 max-w-xl leading-relaxed">
              Hand-picked hostels with the highest standards of comfort, safety, and community living.
            </p>
          </div>
          <Link
            to="/hostels"
            className="hidden md:flex items-center gap-2 text-charcoal-400 hover:text-beige-200 transition-colors group"
          >
            <span className="text-sm font-medium">View all stays</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[4/3] rounded-2xl" />
                <div className="space-y-2 px-1">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-12 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : hostels.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {hostels.slice(0, 8).map((hostel, i) => (
              <HostelCard key={hostel.id} hostel={hostel} index={i} />
            ))}
          </motion.div>
        ) : null}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center md:hidden"
        >
          <Link to="/hostels" className="button-secondary inline-flex items-center gap-2">
            View all stays <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
