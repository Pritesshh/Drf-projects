import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import SectionLabel from '@/components/shared/SectionLabel'

const testimonials = [
  {
    name: 'Arjun Mehta', role: 'Software Engineer, Bangalore', avatar: 'AM',
    content: 'StayNest made my relocation to Bangalore seamless. The hostel exceeded my expectations - modern rooms, great community, and excellent amenities. Best decision I made.',
    rating: 5,
  },
  {
    name: 'Priya Sharma', role: 'Design Student, Mumbai', avatar: 'PS',
    content: 'As a student moving to a new city, I was nervous about finding the right place. StayNest helped me find a premium PG that feels like home. The safety features gave my parents peace of mind.',
    rating: 5,
  },
  {
    name: 'Rahul Verma', role: 'Product Manager, Delhi', avatar: 'RV',
    content: 'I\'ve used multiple platforms but StayNest stands out. The listings are accurate, the photos are real, and the booking process was effortless. Found my perfect co-living space in 2 days.',
    rating: 5,
  },
  {
    name: 'Ananya Gupta', role: 'Medical Intern, Chennai', avatar: 'AG',
    content: 'The curated selection of hostels saved me hours of research. I found a place that\'s close to my hospital, within budget, and has amazing facilities. Truly a game-changer.',
    rating: 4,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const next = () => { setDirection(1); setCurrent((p) => (p + 1) % testimonials.length) }
  const prev = () => { setDirection(-1); setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length) }

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  }

  return (
    <section className="relative section-gap overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-beige-500/3 rounded-full blur-4xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-400/3 rounded-full blur-4xl" />

      <div className="max-container section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-14"
        >
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-beige-50 leading-[0.95] mb-4">
            Loved by residents
          </h2>
          <p className="section-subtitle">
            Hear from people who found their perfect home through StayNest.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="min-h-[320px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className="w-full"
              >
                <div className="card-base rounded-3xl p-8 md:p-12">
                  <Quote size={40} className="text-beige-500/30 mb-6" />
                  <p className="text-xl md:text-2xl text-beige-100 leading-relaxed mb-8">
                    &ldquo;{testimonials[current].content}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-beige-400/20 to-beige-600/20 border border-beige-500/30 flex items-center justify-center text-beige-300 text-sm font-semibold">
                        {testimonials[current].avatar}
                      </div>
                      <div>
                        <p className="text-beige-50 font-semibold">{testimonials[current].name}</p>
                        <p className="text-charcoal-500 text-sm">{testimonials[current].role}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <Star key={i} size={16} className="text-beige-400 fill-beige-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              className="w-12 h-12 rounded-xl border border-beige-50/10 flex items-center justify-center text-charcoal-400 hover:text-beige-200 hover:bg-beige-50/5 transition-all"
            >
              <ChevronLeft size={20} />
            </motion.button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-beige-500' : 'w-2 bg-charcoal-600 hover:bg-charcoal-500'
                  }`}
                />
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="w-12 h-12 rounded-xl border border-beige-50/10 flex items-center justify-center text-charcoal-400 hover:text-beige-200 hover:bg-beige-50/5 transition-all"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
