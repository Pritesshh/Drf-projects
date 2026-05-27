import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Shield, Clock, Users, CheckCircle, Calendar, Percent, BadgeCheck, CreditCard } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'
import { bookingService } from '@/services/bookingService'
import { accordion } from '@/lib/animations'
import { Button } from '@/components/ui/button'

const DURATIONS = [
  { value: 1, label: '1 mo', desc: 'Short stay' },
  { value: 3, label: '3 mos', desc: 'Quarterly' },
  { value: 6, label: '6 mos', desc: 'Half-yearly', badge: 'Save 5%' },
  { value: 12, label: '12 mos', desc: 'Yearly', badge: 'Save 12%' },
]

export default function BookingWidget({ hostel, selectedRoom, onSuccess }) {
  const { user } = useAuth()
  const [months, setMonths] = useState(1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleBooking = async () => {
    if (!selectedRoom || !user) return
    setLoading(true)
    try {
      await bookingService.create({
        hostel: hostel.id,
        room: selectedRoom.id,
        check_in: new Date().toISOString().split('T')[0],
        months,
        total_amount: selectedRoom.price_per_month * months,
      })
      setSuccess(true)
      if (onSuccess) onSuccess()
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }

  const discountMap = { 6: 0.05, 12: 0.12 }
  const discount = discountMap[months] || 0
  const subtotal = selectedRoom ? selectedRoom.price_per_month * months : 0
  const discountAmount = subtotal * discount
  const total = subtotal - discountAmount + (selectedRoom?.security_deposit || 0)

  const features = [
    { icon: BadgeCheck, label: 'Verified Property', desc: 'Verified by StayNest team' },
    { icon: Calendar, label: 'Flexible Duration', desc: '1 to 12 months' },
    { icon: Percent, label: 'Long-term Discounts', desc: 'Save up to 12%' },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-base rounded-2xl lg:sticky lg:top-28"
      >
        {/* Price header */}
        <div className="p-6 pb-0">
          <div className="mb-5 pb-5 border-b border-beige-50/5">
            <p className="text-xs text-charcoal-500 mb-1.5">Starting from</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-bold text-beige-50">
                {hostel.starting_price ? formatPrice(hostel.starting_price) : '—'}
              </span>
              <span className="text-sm text-charcoal-500">/month</span>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6">
          {selectedRoom && !success ? (
            <AnimatePresence>
              <motion.div
                variants={accordion}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-5"
              >
                {/* Selected room */}
                <div className="relative bg-gradient-to-br from-beige-500/5 to-beige-600/5 border border-beige-500/15 rounded-xl p-4 overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-beige-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <p className="text-xs text-charcoal-500 mb-1">Selected room</p>
                  <p className="text-base font-semibold text-beige-50">{selectedRoom.room_type_display}</p>
                  <p className="text-xl font-bold text-beige-200 mt-1">
                    {formatPrice(selectedRoom.price_per_month)}
                    <span className="text-sm font-normal text-charcoal-500">/mo</span>
                  </p>
                </div>

                {/* Duration */}
                <div>
                  <label className="text-xs text-charcoal-400 mb-3 block font-medium">Duration</label>
                  <div className="grid grid-cols-4 gap-2">
                    {DURATIONS.map((d) => {
                      const active = months === d.value
                      return (
                        <motion.button
                          key={d.value}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setMonths(d.value)}
                          className={`relative py-3 rounded-xl text-center transition-all duration-300 ${
                            active
                              ? 'bg-beige-500/10 border border-beige-500/20 shadow-sm'
                              : 'bg-charcoal-800 border border-beige-50/5 text-charcoal-400 hover:border-beige-50/10'
                          }`}
                        >
                          <p className={`text-sm font-semibold ${active ? 'text-beige-50' : 'text-charcoal-400'}`}>{d.label}</p>
                          <p className={`text-[10px] mt-0.5 ${active ? 'text-beige-400' : 'text-charcoal-500'}`}>{d.desc}</p>
                          {d.badge && active && (
                            <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[9px] font-medium">
                              {d.badge}
                            </span>
                          )}
                        </motion.button>
                      )
                    })}
                  </div>
                </div>

                {/* Price breakdown */}
                <div className="space-y-2.5 py-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-charcoal-400">Subtotal ({months} {months === 1 ? 'month' : 'months'})</span>
                    <span className="text-beige-100 font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-emerald-400 flex items-center gap-1">
                        <Percent size={12} /> Long-term discount
                      </span>
                      <span className="text-emerald-400 font-semibold">-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-charcoal-400">Security deposit</span>
                    <span className="text-charcoal-300">{formatPrice(selectedRoom.security_deposit)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-beige-50/5">
                    <span className="text-sm font-medium text-beige-300">Total payable now</span>
                    <span className="text-xl font-bold text-beige-50">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* CTA */}
                {user ? (
                  <Button onClick={handleBooking} disabled={loading} className="w-full gap-2" size="lg">
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-charcoal-950/20 border-t-charcoal-950 rounded-full"
                        />
                        Booking...
                      </span>
                    ) : (
                      <>
                        <CreditCard size={17} /> Confirm booking
                      </>
                    )}
                  </Button>
                ) : (
                  <Link to="/login">
                    <Button variant="primary" className="w-full" size="lg">
                      Sign in to book <ArrowRight size={18} />
                    </Button>
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>
          ) : success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle size={32} className="text-emerald-400" />
              </motion.div>
              <h3 className="text-lg font-semibold text-beige-50 mb-1">Booking confirmed!</h3>
              <p className="text-charcoal-400 text-sm mb-6">Check your dashboard for details.</p>
              <Link to="/dashboard">
                <Button variant="secondary" size="sm" className="w-full">View dashboard</Button>
              </Link>
            </motion.div>
          ) : (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-2xl bg-charcoal-800 flex items-center justify-center mx-auto mb-3">
                <ArrowRight size={20} className="text-charcoal-500" />
              </div>
              <p className="text-charcoal-500 text-sm">Select a room type above to book</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Feature badges */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card-base rounded-2xl p-5 space-y-4"
      >
        {features.map((feature, i) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.04 }}
              className="flex items-center gap-3.5"
            >
              <div className="w-9 h-9 rounded-xl bg-beige-500/8 border border-beige-500/15 flex items-center justify-center shrink-0">
                <Icon size={16} className="text-beige-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-beige-50">{feature.label}</p>
                <p className="text-xs text-charcoal-500">{feature.desc}</p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
