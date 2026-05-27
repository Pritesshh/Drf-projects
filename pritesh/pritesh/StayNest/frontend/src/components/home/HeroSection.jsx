import { motion } from 'framer-motion'
import { TrendingUp, Shield, MapPin, Sparkles } from 'lucide-react'
import AnimatedSearch from './AnimatedSearch'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
  },
}

const stats = [
  { icon: Sparkles, label: 'Premium Stays', desc: 'Curated properties' },
  { icon: Shield, label: 'Verified', desc: '100% verified listings' },
  { icon: MapPin, label: 'Top Cities', desc: '20+ cities covered' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-950 via-charcoal-950/92 to-charcoal-950/85 z-1" />
        <div className="absolute inset-0 bg-noise-soft z-2" />

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          className="orb-beige w-[600px] h-[600px] -top-40 -left-40 blur-4xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 1 }}
          className="orb-cyan w-[500px] h-[500px] -bottom-40 -right-40 blur-4xl"
        />
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 2 }}
          className="orb-slate w-[300px] h-[300px] top-1/3 right-1/4 blur-3xl"
        />

        <img
          src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1600"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative z-3 w-full max-container section-padding">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-light mb-10"
          >
            <TrendingUp size={14} className="text-cyan-400" />
            <span className="text-charcoal-300 text-sm">
              Trusted by <span className="text-beige-100 font-semibold">10,000+</span> residents across India
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 text-balance"
          >
            <span className="text-beige-50">Find Your</span>
            <br />
            <span className="text-gradient-warm">Perfect Stay</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-charcoal-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Premium hostels and co-living spaces across India&apos;s top cities.
            Your next home is just a search away.
          </motion.p>

          <motion.div variants={itemVariants}>
            <AnimatedSearch />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-8 md:gap-12 mt-16"
          >
            {stats.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -2 }}
                className="flex items-center gap-3 group cursor-default"
              >
                <div className="w-11 h-11 rounded-2xl bg-beige-500/8 border border-beige-500/20 flex items-center justify-center group-hover:border-beige-500/30 group-hover:bg-beige-500/12 transition-all duration-300">
                  <item.icon size={18} className="text-beige-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-beige-100">{item.label}</p>
                  <p className="text-xs text-charcoal-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
