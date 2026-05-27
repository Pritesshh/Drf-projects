import { useState, useEffect } from "react"

interface MousePosition {
  x: number
  y: number
}

export function useMousePosition() {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 })

  useEffect(() => {
    let animId: number
    const current = { x: 0, y: 0 }

    const handleMouseMove = (e: MouseEvent) => {
      current.x = e.clientX
      current.y = e.clientY
    }

    const tick = () => {
      setPosition({ x: current.x, y: current.y })
      animId = requestAnimationFrame(tick)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    animId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  return position
}
