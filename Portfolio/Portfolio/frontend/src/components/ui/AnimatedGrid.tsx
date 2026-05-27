import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface AnimatedGridProps {
  className?: string
  cellSize?: number
  fadeDistance?: number
  opacity?: number
}

export function AnimatedGrid({
  className,
  cellSize = 72,
  fadeDistance = 400,
  opacity = 0.15,
}: AnimatedGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio
      canvas.height = canvas.offsetHeight * devicePixelRatio
      ctx.scale(devicePixelRatio, devicePixelRatio)
    }

    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      time += 0.003
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const cs = cellSize
      const fd = fadeDistance
      const op = opacity

      ctx.clearRect(0, 0, w, h)

      ctx.strokeStyle = `rgba(156, 163, 184, ${op})`
      ctx.lineWidth = 0.5

      const cols = Math.floor(w / cs)
      const rows = Math.floor(h / cs)

      for (let i = 0; i <= cols; i++) {
        const x = i * cs
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }

      for (let j = 0; j <= rows; j++) {
        const y = j * cs
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      const cx = w / 2
      const cy = h / 2
      const time2 = time * 2
      const fdSq = fd * fd

      for (let i = 0; i <= cols; i++) {
        const x = i * cs
        for (let j = 0; j <= rows; j++) {
          const y = j * cs
          const dx = x - cx
          const dy = y - cy
          const distSq = dx * dx + dy * dy

          if (distSq < fdSq) {
            const dist = Math.sqrt(distSq)
            const wave = Math.sin(dist * 0.01 - time2) * 0.5 + 0.5
            const intensity = (1 - dist / fd) * wave * op * 0.5
            ctx.fillStyle = `rgba(156, 163, 184, ${intensity})`
            ctx.fillRect(x, y, cs, cs)
          }
        }
      }

      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [cellSize, fadeDistance, opacity])

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none fixed inset-0 z-0", className)}
      aria-hidden="true"
    />
  )
}
