import { useState, useEffect } from 'react'

export function useScroll(threshold = 20) {
  const [scrolled, setScrolled] = useState(false)
  const [y, setY] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      setY(scrollY)
      setScrolled(scrollY > threshold)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return { scrolled, y }
}
