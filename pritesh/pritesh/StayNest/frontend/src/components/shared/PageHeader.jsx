import { motion } from 'framer-motion'

export default function PageHeader({ label, title, description, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      {label && (
        <span className="text-cream-500 text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
          {label}
        </span>
      )}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 leading-[0.95] mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-cream-400 leading-relaxed">{description}</p>
          )}
        </div>
        {children}
      </div>
    </motion.div>
  )
}
