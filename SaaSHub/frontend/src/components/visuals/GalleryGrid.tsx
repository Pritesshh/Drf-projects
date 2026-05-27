import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ImageCard } from './ImageCard'
import { PreviewModal } from './PreviewModal'

interface GalleryItem {
  id: string
  content: React.ReactNode
  label?: string
  subtitle?: string
}

interface GalleryGridProps {
  items: GalleryItem[]
  columns?: 2 | 3 | 4
  gap?: 'sm' | 'md' | 'lg'
  aspectRatio?: 'square' | 'video' | 'portrait' | 'wide'
  variant?: 'glass' | 'gradient' | 'bordered'
  className?: string
}

const gapMap = {
  sm: 'gap-3',
  md: 'gap-4',
  lg: 'gap-6',
}

const colMap = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
}

export function GalleryGrid({
  items,
  columns = 3,
  gap = 'md',
  aspectRatio = 'video',
  variant = 'glass',
  className,
}: GalleryGridProps) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewIndex, setPreviewIndex] = useState(0)

  const openPreview = useCallback((index: number) => {
    setPreviewIndex(index)
    setPreviewOpen(true)
  }, [])

  const handleNavigate = useCallback((index: number) => {
    setPreviewIndex(index)
  }, [])

  return (
    <>
      <div className={cn('grid', colMap[columns], gapMap[gap], className)}>
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <ImageCard
              label={item.label}
              subtitle={item.subtitle}
              aspectRatio={aspectRatio}
              variant={variant}
              onClick={() => openPreview(i)}
            >
              {item.content}
            </ImageCard>
          </motion.div>
        ))}
      </div>

      <PreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        items={items}
        currentIndex={previewIndex}
        onNavigate={handleNavigate}
      />
    </>
  )
}
