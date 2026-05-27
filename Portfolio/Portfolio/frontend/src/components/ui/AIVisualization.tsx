import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface AIVisualizationProps {
  className?: string
}

interface Particle {
  x: number; y: number; vx: number; vy: number
  radius: number; alpha: number; pulse: number; pulseSpeed: number
}

interface FlowDot {
  progress: number; speed: number; pathIndex: number; size: number
}

interface GraphLine {
  points: number[]; speed: number; offset: number
}

export function AIVisualization({ className }: AIVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animId: number
    let time = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const w = parent.offsetWidth
      const h = parent.offsetHeight
      const dpr = devicePixelRatio
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
    }

    resize()
    window.addEventListener("resize", resize)
    const w = () => canvas.offsetWidth
    const h = () => canvas.offsetHeight

    const particles: Particle[] = Array.from({ length: 20 }, () => ({
      x: Math.random() * w(),
      y: Math.random() * h(),
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    }))

    const flowDots: FlowDot[] = Array.from({ length: 10 }, () => ({
      progress: Math.random(),
      speed: Math.random() * 0.003 + 0.001,
      pathIndex: Math.floor(Math.random() * 3),
      size: Math.random() * 2 + 1,
    }))

    const graphLines: GraphLine[] = Array.from({ length: 2 }, (_, i) => {
      const numPoints = 15 + i * 5
      const pts = new Array(numPoints)
      let val = Math.random() * 40 + 30
      for (let j = 0; j < numPoints; j++) {
        val += (Math.random() - 0.5) * 16
        pts[j] = Math.max(15, Math.min(80, val))
      }
      return { points: pts, speed: Math.random() * 0.2 + 0.1, offset: Math.random() * Math.PI * 2 }
    })

    const paths = [
      (t: number) => ({ x: 15 + Math.sin(t * 0.5) * 10, y: 20 + Math.cos(t * 0.7) * 15 }),
      (t: number) => ({ x: 50 + Math.sin(t * 0.3) * 15, y: 15 + Math.cos(t * 0.4) * 10 }),
      (t: number) => ({ x: 30 + Math.sin(t * 0.6) * 12, y: 40 + Math.cos(t * 0.5) * 12 }),
    ]

    const nodes = [
      { x: 20, y: 25, connections: [1] },
      { x: 50, y: 20, connections: [0, 2] },
      { x: 35, y: 45, connections: [1] },
    ]

    const draw = () => {
      time += 0.01
      const cw = w()
      const ch = h()

      ctx.clearRect(0, 0, cw, ch)

      const grad = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, cw * 0.5)
      grad.addColorStop(0, "rgba(156, 163, 184, 0.03)")
      grad.addColorStop(1, "transparent")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, cw, ch)

      const graphW = cw * 0.35
      const graphH = ch * 0.18
      const graphX = cw * 0.55
      const graphY = ch * 0.15

      for (let li = 0; li < graphLines.length; li++) {
        const line = graphLines[li]
        const offset = Math.sin(time * line.speed + line.offset) * 2
        ctx.beginPath()
        ctx.strokeStyle = `rgba(156, 163, 184, 0.1)`
        ctx.lineWidth = 1

        const spacing = graphW / (line.points.length - 1)
        for (let pi = 0; pi < line.points.length; pi++) {
          const x = graphX + pi * spacing
          const y = graphY + graphH - (line.points[pi] / 100) * graphH + offset
          pi === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        ctx.stroke()

        if (li === 0) {
          ctx.fillStyle = "rgba(156, 163, 184, 0.03)"
          ctx.lineTo(graphX + graphW, graphY + graphH)
          ctx.lineTo(graphX, graphY + graphH)
          ctx.closePath()
          ctx.fill()
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        const px = (node.x / 80) * cw
        const py = (node.y / 60) * ch
        const pulse = Math.sin(time * 2 + i) * 0.5 + 0.5

        for (let ci = 0; ci < node.connections.length; ci++) {
          const target = nodes[node.connections[ci]]
          const tx = (target.x / 80) * cw
          const ty = (target.y / 60) * ch
          ctx.beginPath()
          ctx.strokeStyle = `rgba(156, 163, 184, ${0.05 + pulse * 0.05})`
          ctx.lineWidth = 0.5
          ctx.moveTo(px, py)
          ctx.lineTo(tx, ty)
          ctx.stroke()
        }

        const glow = ctx.createRadialGradient(px, py, 0, px, py, 6 + pulse * 3)
        glow.addColorStop(0, `rgba(156, 163, 184, ${0.25 + pulse * 0.2})`)
        glow.addColorStop(1, "transparent")
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(px, py, 6 + pulse * 3, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = `rgba(237, 237, 242, ${0.35 + pulse * 0.25})`
        ctx.beginPath()
        ctx.arc(px, py, 1.5, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let di = 0; di < flowDots.length; di++) {
        const dot = flowDots[di]
        dot.progress += dot.speed
        if (dot.progress > 1) dot.progress = 0

        const pos = paths[dot.pathIndex](dot.progress * Math.PI * 4)
        ctx.fillStyle = `rgba(156, 163, 184, ${0.15 + Math.sin(dot.progress * Math.PI) * 0.25})`
        ctx.beginPath()
        ctx.arc((pos.x / 80) * cw, (pos.y / 60) * ch, dot.size, 0, Math.PI * 2)
        ctx.fill()
      }

      const barCount = 6
      const barW = (cw * 0.22) / barCount
      const barStartX = cw * 0.1
      const barStartY = ch * 0.52

      for (let i = 0; i < barCount; i++) {
        const barH = (Math.sin(time * 0.5 + i * 0.8) * 0.4 + 0.5) * (ch * 0.1)
        ctx.fillStyle = `rgba(156, 163, 184, ${0.05 + (i / barCount) * 0.06})`
        ctx.fillRect(barStartX + i * barW, barStartY + (ch * 0.1 - barH), barW - 2, barH)
      }

      const cx = cw * 0.12
      const cy = ch * 0.28
      for (let ring = 0; ring < 2; ring++) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(156, 163, 184, ${0.03 + ring * 0.02})`
        ctx.lineWidth = 0.5
        ctx.arc(cx, cy, 20 + ring * 15 + Math.sin(time * 0.3 + ring) * 3, 0, Math.PI * 2)
        ctx.stroke()
      }

      const da = time * 0.5
      ctx.fillStyle = "rgba(156, 163, 184, 0.12)"
      ctx.beginPath()
      ctx.arc(cx + Math.cos(da) * 20, cy + Math.sin(da) * 20, 2, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(cx + Math.cos(da + 2) * 35, cy + Math.sin(da + 2) * 35, 1.5, 0, Math.PI * 2)
      ctx.fill()

      for (let pi = 0; pi < particles.length; pi++) {
        const p = particles[pi]
        p.x += p.vx
        p.y += p.vy
        p.pulse += p.pulseSpeed
        if (p.x < 0 || p.x > cw) p.vx *= -1
        if (p.y < 0 || p.y > ch) p.vy *= -1
        ctx.fillStyle = `rgba(156, 163, 184, ${p.alpha * (0.5 + Math.sin(p.pulse) * 0.3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        aria-hidden="true"
      />
    </div>
  )
}
