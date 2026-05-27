import { motion, AnimatePresence } from 'framer-motion'
import HostelCard from './HostelCard'
import { Skeleton } from '@/components/ui/skeleton'

function SkeletonCard() {
  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-charcoal-800/50">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-800/30 to-charcoal-900/30 skeleton-pulse" />
      </div>
      <div className="space-y-2.5 px-1">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex gap-2 mt-3">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-14 rounded-full" />
        </div>
        <Skeleton className="h-12 w-full" />
        <div className="flex items-center justify-between pt-4 border-t border-beige-50/5">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  )
}

function SkeletonListCard() {
  return (
    <div className="flex gap-0 rounded-2xl overflow-hidden border border-beige-50/5">
      <div className="w-56 shrink-0 bg-charcoal-800/50 skeleton-pulse" />
      <div className="flex-1 p-5 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/3" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-16 rounded-lg" />
          <Skeleton className="h-6 w-20 rounded-lg" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-beige-50/5">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-5 w-8" />
        </div>
      </div>
    </div>
  )
}

export default function HostelGrid({ hostels, loading, empty, layout = 'grid' }) {
  if (loading) {
    if (layout === 'list') {
      return (
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => <SkeletonListCard key={i} />)}
        </div>
      )
    }
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {[...Array(9)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (hostels.length === 0) {
    return empty || null
  }

  const gridClass = layout === 'list'
    ? 'space-y-4'
    : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={layout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={gridClass}
      >
        {hostels.map((hostel, i) => (
          <HostelCard key={hostel.id} hostel={hostel} index={i} layout={layout} />
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
