import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X, Camera } from 'lucide-react'

export default function HostelGallery({ images = [] }) {
  const [selected, setSelected] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [loaded, setLoaded] = useState({})

  const handlePrev = useCallback(() => {
    setSelected((p) => (p - 1 + images.length) % images.length)
  }, [images.length])

  const handleNext = useCallback(() => {
    setSelected((p) => (p + 1) % images.length)
  }, [images.length])

  if (!images.length) {
    return (
      <div className="aspect-[21/9] rounded-3xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 flex items-center justify-center mb-12">
        <div className="text-center">
          <Camera size={48} className="text-charcoal-600 mx-auto mb-3" />
          <p className="text-charcoal-500 text-sm">No images available</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 rounded-3xl overflow-hidden">
          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-2 lg:row-span-2 relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] overflow-hidden group cursor-pointer"
            onClick={() => setFullscreen(true)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={selected}
                src={images[selected]}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className="w-full h-full object-cover"
                onLoad={() => setLoaded((p) => ({ ...p, [selected]: true }))}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/30 transition-all duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute top-5 right-5 p-3 rounded-xl bg-charcoal-950/60 backdrop-blur-sm border border-beige-50/10 text-beige-300 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-charcoal-950/80"
            >
              <Maximize2 size={17} />
            </motion.button>
            <div className="absolute bottom-5 left-5 flex items-center gap-2 text-xs text-beige-300/60">
              <Camera size={14} /> {selected + 1} / {images.length}
            </div>
          </motion.div>

          {/* Thumbnails */}
          {images.slice(1, 5).map((img, i) => {
            const idx = i + 1
            return (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.04 }}
                onClick={() => setSelected(idx)}
                className={`relative aspect-[4/3] overflow-hidden transition-all duration-300 ${
                  selected === idx
                    ? 'ring-2 ring-beige-500/50 ring-offset-2 ring-offset-charcoal-950 z-2'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-charcoal-950/0 hover:bg-charcoal-950/20 transition-all duration-300" />
              </motion.button>
            )
          })}

          {/* More images overlay */}
          {images.length > 5 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              onClick={() => setFullscreen(true)}
              className="absolute bottom-5 right-5 px-4 py-2 rounded-xl bg-charcoal-950/70 backdrop-blur-sm border border-beige-50/10 text-beige-300 text-sm hover:bg-charcoal-950/90 transition-all"
            >
              +{images.length - 5} more
            </motion.button>
          )}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-overlay bg-charcoal-950/98 backdrop-blur-3xl flex items-center justify-center"
          >
            {/* Close */}
            <motion.button
              whileHover={{ scale: 1.05, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFullscreen(false)}
              className="absolute top-6 right-6 p-3 rounded-xl bg-beige-50/5 border border-beige-50/10 text-beige-300 hover:text-beige-50 hover:bg-beige-50/10 transition-all z-10"
            >
              <X size={22} />
            </motion.button>

            {/* Counter */}
            <div className="absolute top-6 left-6 px-4 py-2 rounded-xl bg-charcoal-800/80 backdrop-blur-sm border border-beige-50/5 text-beige-300 text-sm z-10">
              <Camera size={14} className="inline mr-2 -mt-0.5" />
              {selected + 1} / {images.length}
            </div>

            {/* Image */}
            <div className="relative w-full h-full flex items-center justify-center px-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selected}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                  src={images[selected]}
                  alt=""
                  className="max-h-[88vh] max-w-full w-auto h-auto rounded-2xl shadow-deep"
                />
              </AnimatePresence>
            </div>

            {/* Nav arrows */}
            {images.length > 1 && (
              <>
                <motion.button
                  whileHover={{ scale: 1.1, x: -2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handlePrev}
                  className="absolute left-6 top-1/2 -translate-y-1/2 p-3.5 rounded-xl bg-charcoal-800/80 border border-beige-50/10 text-beige-300 hover:text-beige-50 hover:bg-charcoal-800 backdrop-blur-sm transition-all"
                >
                  <ChevronLeft size={24} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, x: 2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleNext}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-3.5 rounded-xl bg-charcoal-800/80 border border-beige-50/10 text-beige-300 hover:text-beige-50 hover:bg-charcoal-800 backdrop-blur-sm transition-all"
                >
                  <ChevronRight size={24} />
                </motion.button>
              </>
            )}

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
              {images.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setSelected(i)}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`rounded-full transition-all duration-300 ${
                    i === selected
                      ? 'w-8 h-2 bg-beige-400'
                      : 'w-2 h-2 bg-charcoal-600 hover:bg-charcoal-500'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
