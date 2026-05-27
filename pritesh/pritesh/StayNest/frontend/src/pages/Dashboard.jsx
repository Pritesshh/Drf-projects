import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Package, LogOut, User, Mail, MapPin, ArrowRight } from 'lucide-react'
import PageTransition from '@/components/shared/PageTransition'
import { useAuth } from '@/context/AuthContext'
import { bookingService } from '@/services/bookingService'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import EmptyState from '@/components/shared/EmptyState'
import PageHeader from '@/components/shared/PageHeader'
import { formatPrice, getInitials } from '@/lib/utils'
import { BOOKING_STATUS } from '@/lib/constants'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    bookingService.list()
      .then(({ data }) => setBookings(data.results || data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <PageTransition>
      <main className="pt-28 pb-20">
        <div className="max-container section-padding">
          <motion.div variants={staggerContainer(0.06)} initial="hidden" animate="visible">
            <motion.div variants={staggerItem}>
              <PageHeader label="Dashboard" title="Welcome back" description="Manage your bookings and account settings.">
                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/5 hover:text-red-300 transition-all text-sm"
                >
                  <LogOut size={16} />
                  Sign out
                </button>
              </PageHeader>
            </motion.div>

            <motion.div variants={staggerItem} className="card-base rounded-2xl p-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-beige-400/20 to-beige-600/20 border border-beige-500/30 flex items-center justify-center">
                  <span className="text-2xl font-bold text-beige-300">{getInitials(user?.username || '')}</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-beige-50">{user?.first_name || user?.username}</h2>
                  <div className="flex flex-wrap items-center gap-4 mt-1.5">
                    <span className="flex items-center gap-1.5 text-sm text-charcoal-500">
                      <User size={14} /> {user?.username}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-charcoal-500">
                      <Mail size={14} /> {user?.email}
                    </span>
                  </div>
                </div>
                <Link to="/hostels">
                  <Button variant="secondary" size="sm" className="gap-2">
                    Browse hostels <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} className="mb-8">
              <h2 className="text-2xl font-semibold text-beige-50 mb-2">My Bookings</h2>
              <p className="text-charcoal-500 text-sm">{bookings.length} booking{bookings.length !== 1 ? 's' : ''}</p>
            </motion.div>
          </motion.div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}
            </div>
          ) : bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking, i) => {
                const status = BOOKING_STATUS[booking.status] || BOOKING_STATUS.pending
                return (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, ease: [0.25, 1, 0.5, 1] }}
                    className="card-base rounded-2xl p-6 card-hover"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-beige-500/10 border border-beige-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                            <Package size={22} className="text-beige-400" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-beige-50">{booking.hostel_name}</h3>
                            <p className="text-charcoal-500 text-sm mb-2">{booking.room_type}</p>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-500">
                              <span className="flex items-center gap-1.5"><Calendar size={12} /> {booking.check_in}</span>
                              <span className="flex items-center gap-1.5"><MapPin size={12} /> {booking.months} month{booking.months > 1 ? 's' : ''}</span>
                              <Badge variant={status.variant}>{status.label}</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-left sm:text-right sm:flex-shrink-0">
                        <p className="text-2xl font-bold text-beige-50">{formatPrice(booking.total_amount)}</p>
                        <p className="text-xs text-charcoal-500">Total</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          ) : (
            <EmptyState
              icon={Package}
              title="No bookings yet"
              description="Start exploring our hostels and find your perfect stay."
              action={{ label: 'Browse hostels', icon: <ArrowRight size={16} />, onClick: () => window.location.href = '/hostels' }}
            />
          )}
        </div>
      </main>
    </PageTransition>
  )
}
