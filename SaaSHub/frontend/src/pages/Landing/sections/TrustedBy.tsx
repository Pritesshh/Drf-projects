import { motion } from 'framer-motion'

const brands = ['Vercel', 'Linear', 'Framer', 'Raycast', 'Notion', 'Height']

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
}

export function TrustedBy() {
  return (
    <section className="relative z-10 py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-xs font-medium text-silver-500 uppercase tracking-widest mb-10 font-inter">
          Trusted by Engineering Teams at
        </p>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-16"
        >
          {brands.map((brand) => (
            <motion.span
              key={brand}
              variants={itemVariants}
              className="text-lg md:text-xl font-semibold text-silver-700 uppercase tracking-wide font-inter hover:text-silver-400 transition-colors duration-300 cursor-default"
            >
              {brand}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
