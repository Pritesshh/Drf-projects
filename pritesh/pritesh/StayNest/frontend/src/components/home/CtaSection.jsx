import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CtaSection() {
  return (
    <section className="relative section-gap overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-beige-500/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-beige-500/3 rounded-full blur-[180px]" />

      <div className="relative z-10 max-container section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-beige-50 leading-[0.95] mb-6">
            Ready to find your <br />
            <span className="text-gradient-warm">perfect stay</span>?
          </h2>
          <p className="text-lg md:text-xl text-charcoal-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Join thousands of happy residents who&apos;ve found their ideal home through StayNest.
            Start your journey today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/hostels">
              <Button size="xl" className="gap-2 text-base">
                Browse hostels <ArrowRight size={18} />
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" size="xl" className="text-base">
                Create account
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
