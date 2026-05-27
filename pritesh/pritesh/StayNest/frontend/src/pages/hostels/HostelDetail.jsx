import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, Share2, Heart, ExternalLink } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import HostelGallery from '@/components/hostel/HostelGallery'
import HostelInfo from '@/components/hostel/HostelInfo'
import HostelAmenities from '@/components/hostel/HostelAmenities'
import HostelReviews from '@/components/hostel/HostelReviews'
import HostelRooms from '@/components/hostel/HostelRooms'
import BookingWidget from '@/components/hostel/BookingWidget'
import FacilitiesSection from '@/components/hostel/FacilitiesSection'
import HostelRules from '@/components/hostel/HostelRules'
import NearbyPlaces from '@/components/hostel/NearbyPlaces'
import FaqSection from '@/components/hostel/FaqSection'
import ContactSection from '@/components/hostel/ContactSection'
import MapSection from '@/components/hostel/MapSection'
import { Skeleton } from '@/components/ui/skeleton'
import { hostelService } from '@/services/hostelService'
import { staggerContainer, staggerItem } from '@/lib/animations'

function LoadingSkeleton() {
  return (
    <div className="pt-28 pb-20 max-container section-padding">
      <Skeleton className="h-6 w-32 mb-8" />
      <Skeleton className="aspect-[21/9] rounded-3xl mb-12" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <div className="space-y-4">
            <Skeleton className="h-14 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
          </div>
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-96 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
      </div>
    </div>
  )
}

export default function HostelDetail() {
  const { slug } = useParams()
  const [hostel, setHostel] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [bookmarked, setBookmarked] = useState(false)

  const fetchHostel = () => {
    setLoading(true)
    hostelService.detail(slug)
      .then(({ data }) => { setHostel(data); setSelectedRoom(null) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchHostel(); window.scrollTo(0, 0) }, [slug])

  useEffect(() => {
    if (hostel) {
      try {
        const bms = JSON.parse(localStorage.getItem('sn_bookmarks') || '[]')
        setBookmarked(bms.includes(hostel.id))
      } catch {}
    }
  }, [hostel])

  const toggleBookmark = () => {
    try {
      const bms = JSON.parse(localStorage.getItem('sn_bookmarks') || '[]')
      const next = bookmarked ? bms.filter((id) => id !== hostel.id) : [...bms, hostel.id]
      localStorage.setItem('sn_bookmarks', JSON.stringify(next))
      setBookmarked(!bookmarked)
    } catch {}
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: hostel.name, url: window.location.href }).catch(() => {})
    } else {
      navigator.clipboard?.writeText(window.location.href)
    }
  }

  if (loading) return <LoadingSkeleton />

  if (!hostel) {
    return (
      <PageTransition>
        <main className="pt-32 pb-20 text-center">
          <div className="max-container section-padding">
            <div className="w-20 h-20 rounded-3xl bg-charcoal-800 flex items-center justify-center mx-auto mb-6">
              <ExternalLink size={36} className="text-charcoal-600" />
            </div>
            <h1 className="text-3xl font-bold text-beige-50 mb-3">Hostel not found</h1>
            <p className="text-charcoal-400 mb-8 max-w-md mx-auto">
              The hostel you are looking for does not exist or has been removed.
            </p>
            <Link
              to="/hostels"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-beige-500/10 border border-beige-500/20 text-beige-300 hover:bg-beige-500/20 transition-all text-sm"
            >
              Browse all hostels <ChevronLeft size={16} className="rotate-180" />
            </Link>
          </div>
        </main>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <main className="pt-24 pb-20">
        <div className="max-container section-padding">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                to="/hostels"
                className="inline-flex items-center gap-2 text-charcoal-500 hover:text-beige-300 text-sm transition-colors group"
              >
                <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to hostels
              </Link>
            </motion.div>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleBookmark}
                className="p-2.5 rounded-xl glass hover:bg-charcoal-800/80 transition-all"
              >
                <Heart size={16} className={bookmarked ? 'text-beige-400 fill-beige-400' : 'text-charcoal-400'} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className="p-2.5 rounded-xl glass hover:bg-charcoal-800/80 transition-all"
              >
                <Share2 size={16} className="text-charcoal-400" />
              </motion.button>
            </div>
          </div>

          {/* Cinematic Gallery */}
          <HostelGallery images={hostel.images} />

          {/* Main content + sidebar */}
          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-3 gap-10 xl:gap-14"
          >
            {/* Left column: all sections */}
            <div className="lg:col-span-2 space-y-16">
              <motion.div variants={staggerItem}>
                <HostelInfo hostel={hostel} />
              </motion.div>

              <motion.div variants={staggerItem}>
                <HostelRooms
                  rooms={hostel.rooms}
                  selectedRoom={selectedRoom}
                  onSelect={setSelectedRoom}
                />
              </motion.div>

              <motion.div variants={staggerItem}>
                <HostelAmenities amenities={hostel.amenities} />
              </motion.div>

              <motion.div variants={staggerItem}>
                <FacilitiesSection />
              </motion.div>

              <motion.div variants={staggerItem}>
                <HostelRules rules={hostel.rules} />
              </motion.div>

              <motion.div variants={staggerItem}>
                <NearbyPlaces />
              </motion.div>

              <motion.div variants={staggerItem}>
                <MapSection hostel={hostel} />
              </motion.div>

              <motion.div variants={staggerItem}>
                <HostelReviews
                  reviews={hostel.reviews}
                  hostelSlug={slug}
                  onReviewAdded={fetchHostel}
                />
              </motion.div>

              <motion.div variants={staggerItem}>
                <FaqSection />
              </motion.div>

              <motion.div variants={staggerItem}>
                <ContactSection hostel={hostel} />
              </motion.div>
            </div>

            {/* Right column: sticky booking card */}
            <motion.div variants={staggerItem} className="lg:col-span-1">
              <BookingWidget
                hostel={hostel}
                selectedRoom={selectedRoom}
                onSuccess={() => { setSelectedRoom(null); fetchHostel() }}
              />
            </motion.div>
          </motion.div>
        </div>
      </main>
    </PageTransition>
  )
}
