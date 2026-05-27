import { motion } from 'framer-motion'

const brands = ['Vercel', 'Linear', 'Framer', 'Notion', 'Raycast', 'Discord']

export function Brands() {
  return (
    <section className="relative z-10 py-16 border-y border-graphite-800/30">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-xs font-medium text-graphite-500 uppercase tracking-widest mb-8">
          Trusted by innovative teams worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 stagger-children">
          {brands.map((brand) => (
            <motion.span
              key={brand}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl md:text-2xl font-semibold text-graphite-600 hover:text-graphite-300 transition-all duration-300 cursor-default"
            >
              {brand}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
