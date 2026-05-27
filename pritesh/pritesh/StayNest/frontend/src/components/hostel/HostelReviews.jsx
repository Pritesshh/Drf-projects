import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ThumbsUp, MessageSquare, Calendar, Quote } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { hostelService } from '@/services/hostelService'
import { Button } from '@/components/ui/button'

export default function HostelReviews({ reviews = [], hostelSlug, onReviewAdded }) {
  const { user } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showAll, setShowAll] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await hostelService.createReview(hostelSlug, { rating, comment })
      setComment(''); setRating(5); setShowForm(false)
      if (onReviewAdded) onReviewAdded()
    } catch {} finally { setSubmitting(false) }
  }

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : 0
  const ratingDistribution = [0, 0, 0, 0, 0]
  reviews.forEach((r) => { if (r.rating >= 1 && r.rating <= 5) ratingDistribution[r.rating - 1]++ })
  const maxDistCount = Math.max(...ratingDistribution, 1)

  const displayedReviews = showAll ? reviews : reviews.slice(0, 4)

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-beige-500 to-beige-500/30" />
        <div className="flex-1">
          <p className="text-xs text-charcoal-500 tracking-wider uppercase font-medium">Reviews</p>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl md:text-3xl font-bold text-beige-50">Guest reviews</h2>
            {reviews.length > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-beige-500/10">
                <Star size={14} className="text-beige-400 fill-beige-400" />
                <span className="text-sm font-bold text-beige-50">{avgRating}</span>
                <span className="text-xs text-charcoal-500">({reviews.length})</span>
              </div>
            )}
          </div>
        </div>
        {user && !showForm && (
          <Button variant="secondary" size="sm" onClick={() => setShowForm(true)} className="gap-2 shrink-0">
            <MessageSquare size={14} /> Write review
          </Button>
        )}
      </div>

      {/* Rating distribution */}
      {reviews.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card-base rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="text-center shrink-0">
              <p className="text-5xl font-bold text-beige-50">{avgRating}</p>
              <div className="flex gap-0.5 mt-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className={s <= Math.round(avgRating) ? 'text-beige-400 fill-beige-400' : 'text-charcoal-600'} />
                ))}
              </div>
              <p className="text-xs text-charcoal-500 mt-1">{reviews.length} review{reviews.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="flex-1 w-full space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = ratingDistribution[star - 1]
                const pct = (count / maxDistCount) * 100
                return (
                  <div key={star} className="flex items-center gap-2.5 text-xs">
                    <span className="text-charcoal-400 w-2 text-right">{star}</span>
                    <Star size={10} className="text-beige-400 fill-beige-400" />
                    <div className="flex-1 h-1.5 rounded-full bg-charcoal-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                        className="h-full rounded-full bg-beige-500"
                      />
                    </div>
                    <span className="text-charcoal-500 w-6">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* Review form */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            onSubmit={handleSubmit}
            className="card-base rounded-2xl p-6 mb-8 space-y-5"
          >
            <div>
              <label className="text-sm text-charcoal-400 mb-3 block font-medium">Your rating</label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  >
                    <Star
                      size={26}
                      className={`transition-colors duration-200 ${
                        star <= (hoverRating || rating)
                          ? 'text-beige-400 fill-beige-400'
                          : 'text-charcoal-600 hover:text-charcoal-500'
                      }`}
                    />
                  </motion.button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm text-charcoal-400 mb-2 block font-medium">Your review</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                className="input-premium resize-none"
                placeholder="Share your experience..."
                required
              />
            </div>
            <div className="flex gap-3">
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit review'}
              </Button>
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Reviews list */}
      {reviews.length > 0 ? (
        <div className="space-y-4">
          {displayedReviews.map((review) => {
            const date = new Date(review.created_at)
            const initials = review.user_name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'U'
            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card-base rounded-2xl p-6 hover:border-beige-50/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-beige-400/20 to-beige-600/20 border border-beige-500/30 flex items-center justify-center text-beige-300 text-sm font-semibold shrink-0">
                      {initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-beige-50">{review.user_name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={10} className={i < review.rating ? 'text-beige-400 fill-beige-400' : 'text-charcoal-600'} />
                          ))}
                        </div>
                        <span className="text-[10px] text-charcoal-500 flex items-center gap-1">
                          <Calendar size={10} /> {date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short' })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative pl-4 border-l-2 border-beige-500/20">
                  <Quote size={14} className="absolute -left-1.5 -top-0.5 text-beige-500/30" />
                  <p className="text-charcoal-300 text-sm leading-relaxed">{review.comment}</p>
                </div>
                <div className="flex items-center gap-4 mt-4 pt-3 border-t border-beige-50/5">
                  <button className="flex items-center gap-1.5 text-charcoal-500 hover:text-beige-300 text-xs transition-colors">
                    <ThumbsUp size={12} /> Helpful
                  </button>
                </div>
              </motion.div>
            )
          })}
          {reviews.length > 4 && (
            <motion.button
              whileHover={{ scale: 1.01 }}
              onClick={() => setShowAll(!showAll)}
              className="w-full py-3.5 rounded-2xl border border-dashed border-beige-50/10 text-charcoal-400 hover:text-beige-300 hover:border-beige-50/20 transition-all text-sm"
            >
              {showAll ? `Show less` : `Show all ${reviews.length} reviews`}
            </motion.button>
          )}
        </div>
      ) : (
        <div className="text-center py-20 card-base rounded-2xl">
          <div className="w-16 h-16 rounded-3xl bg-beige-500/8 border border-beige-500/15 flex items-center justify-center mx-auto mb-4">
            <MessageSquare size={28} className="text-beige-400" />
          </div>
          <p className="text-lg font-semibold text-beige-50 mb-2">No reviews yet</p>
          <p className="text-charcoal-400 text-sm max-w-sm mx-auto">Be the first to share your experience and help others find their perfect stay.</p>
          {user && (
            <Button variant="secondary" size="sm" onClick={() => setShowForm(true)} className="mt-6 gap-2">
              <MessageSquare size={14} /> Write a review
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
