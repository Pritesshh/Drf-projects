import { useEffect, useState } from "react"
import { motion, useSpring } from "framer-motion"
import { cn } from "@/lib/utils"

export function Cursor() {
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  const spring = { stiffness: 400, damping: 25, mass: 0.4 }

  const x = useSpring(0, spring)
  const y = useSpring(0, spring)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const handleMouseEnter = () => setHovering(true)
    const handleMouseLeave = () => setHovering(false)

    document.addEventListener("mousemove", handleMouseMove, { passive: true })

    const selector = "a, button, [role='button'], input, textarea, select"
    const interactiveElements = document.querySelectorAll(selector)

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter)
      el.addEventListener("mouseleave", handleMouseLeave)
    })

    const observer = new MutationObserver(() => {
      document.querySelectorAll(selector).forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
        el.addEventListener("mouseenter", handleMouseEnter)
        el.addEventListener("mouseleave", handleMouseLeave)
      })
    })

    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
      observer.disconnect()
    }
  }, [visible, x, y])

  if (typeof window === "undefined") return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2"
        animate={{
          width: hovering ? 36 : 8,
          height: hovering ? 36 : 8,
        }}
        transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className={cn(
          "h-full w-full rounded-full transition-colors duration-200",
          hovering
            ? "border border-[#26262e] bg-[#9ca3b8]/5"
            : "bg-[#9ca3b8]/30",
        )}
        />
      </motion.div>
    </motion.div>
  )
}


