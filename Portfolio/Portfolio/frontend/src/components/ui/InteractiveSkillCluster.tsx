import { useEffect, useRef, useCallback } from "react"
import { cn } from "@/lib/utils"

interface SkillNode {
  id: string
  label: string
  cluster: number
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  pulse: number
  pulseSpeed: number
  connections: number[]
  targetX: number
  targetY: number
}

interface SkillClusterProps {
  className?: string
}

const clusterConfigs = [
  {
    name: "Frontend",
    skills: ["ReactJS", "Tailwind"],
    color: "78, 170, 230",
    cx: 0.2,
    cy: 0.25,
  },
  {
    name: "Backend",
    skills: ["Django", "DRF", "REST APIs"],
    color: "80, 200, 140",
    cx: 0.7,
    cy: 0.2,
  },
  {
    name: "ML",
    skills: ["TensorFlow", "Scikit Learn", "Pandas"],
    color: "230, 160, 80",
    cx: 0.75,
    cy: 0.7,
  },
  {
    name: "Tools",
    skills: ["Docker", "Git"],
    color: "180, 140, 230",
    cx: 0.25,
    cy: 0.75,
  },
]

export function InteractiveSkillCluster({ className }: SkillClusterProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<SkillNode[]>([])
  const mouseRef = useRef({ x: -1000, y: -1000, active: false })
  const hoveredRef = useRef<number | null>(null)
  const timeRef = useRef(0)

  const initNodes = useCallback((w: number, h: number) => {
    const total = clusterConfigs.reduce((acc, c) => acc + c.skills.length, 0)
    const nodes = new Array(total)
    let idx = 0

    for (let ci = 0; ci < clusterConfigs.length; ci++) {
      const cluster = clusterConfigs[ci]
      const skills = cluster.skills
      const skillsLen = skills.length
      const cx = w * cluster.cx
      const cy = h * cluster.cy
      const spread = Math.min(w, h) * 0.08

      for (let si = 0; si < skillsLen; si++) {
        const angle = (si / skillsLen) * Math.PI * 2
        nodes[idx] = {
          id: `${ci}-${si}`,
          label: skills[si],
          cluster: ci,
          x: cx + Math.cos(angle) * spread * (0.5 + Math.random() * 0.5),
          y: cy + Math.sin(angle) * spread * (0.5 + Math.random() * 0.5),
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          radius: 8 + Math.random() * 6,
          color: cluster.color,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.01 + Math.random() * 0.02,
          connections: [],
          targetX: cx,
          targetY: cy,
        }
        idx++
      }
    }

    const nodeLen = nodes.length
    for (let i = 0; i < nodeLen; i++) {
      const node = nodes[i]
      const sameCluster: number[] = []
      for (let j = 0; j < nodeLen; j++) {
        if (j !== i && nodes[j].cluster === node.cluster) {
          sameCluster.push(j)
        }
      }
      const count = Math.min(sameCluster.length, 2)
      const conns: number[] = []
      for (let k = 0; k < count; k++) {
        const target = sameCluster[Math.floor(Math.random() * sameCluster.length)]
        if (!conns.includes(target)) {
          conns.push(target)
        }
      }
      node.connections = conns
    }

    nodesRef.current = nodes
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animId: number

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      canvas.width = parent.offsetWidth * devicePixelRatio
      canvas.height = parent.offsetHeight * devicePixelRatio
      ctx.scale(devicePixelRatio, devicePixelRatio)
      initNodes(canvas.offsetWidth, canvas.offsetHeight)
    }

    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      timeRef.current += 0.008
      const cw = canvas.offsetWidth
      const ch = canvas.offsetHeight
      const nodes = nodesRef.current
      const nodeLen = nodes.length
      const mouse = mouseRef.current
      const mx = mouse.x
      const my = mouse.y
      const mouseActive = mouse.active

      ctx.clearRect(0, 0, cw, ch)

      ctx.fillStyle = "rgba(7, 7, 11, 0.3)"
      ctx.fillRect(0, 0, cw, ch)

      for (let ci = 0; ci < clusterConfigs.length; ci++) {
        const cluster = clusterConfigs[ci]
        const cx = cw * cluster.cx
        const cy = ch * cluster.cy
        const radius = Math.min(cw, ch) * 0.14

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
        grad.addColorStop(0, `rgba(${cluster.color}, 0.04)`)
        grad.addColorStop(0.5, `rgba(${cluster.color}, 0.02)`)
        grad.addColorStop(1, "transparent")
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      const time = timeRef.current
      const minDim = Math.min(cw, ch)
      for (let i = 0; i < nodeLen; i++) {
        const node = nodes[i]
        const target = clusterConfigs[node.cluster]
        const tcx = cw * target.cx
        const tcy = ch * target.cy
        const orbitRadius = minDim * 0.07
        const angle = time * (0.2 + i * 0.03)
        node.targetX = tcx + Math.cos(angle) * orbitRadius
        node.targetY = tcy + Math.sin(angle) * orbitRadius

        node.x += (node.targetX - node.x) * 0.01 + node.vx
        node.y += (node.targetY - node.y) * 0.01 + node.vy
        node.vx *= 0.99
        node.vy *= 0.99
        node.pulse += node.pulseSpeed

        if (node.x < 10) node.x = 10
        if (node.x > cw - 10) node.x = cw - 10
        if (node.y < 10) node.y = ch - 10
        if (node.y > ch - 10) node.y = 10
      }

      for (let i = 0; i < nodeLen; i++) {
        const node = nodes[i]
        const conns = node.connections
        const connLen = conns.length
        for (let k = 0; k < connLen; k++) {
          const connIdx = conns[k]
          if (connIdx >= nodeLen) continue
          const target = nodes[connIdx]
          ctx.beginPath()
          ctx.strokeStyle = `rgba(${node.color}, 0.08)`
          ctx.lineWidth = 0.5
          ctx.moveTo(node.x, node.y)
          ctx.lineTo(target.x, target.y)
          ctx.stroke()
        }
      }

      let closest = -1
      let closestDist = 120

      for (let i = 0; i < nodeLen; i++) {
        const node = nodes[i]
        const dx = node.x - mx
        const dy = node.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (mouseActive && dist < closestDist) {
          closest = i
          closestDist = dist
        }

        if (mouseActive && dist < 80) {
          const force = (80 - dist) / 80
          node.x += dx * force * 0.08
          node.y += dy * force * 0.08
        }
      }

      hoveredRef.current = closest

      for (let i = 0; i < nodeLen; i++) {
        const node = nodes[i]
        const isHovered = i === closest
        const pulse = Math.sin(node.pulse) * 0.3 + 0.7
        const radius = node.radius * (isHovered ? 2 : 1) * pulse

        const grad = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, radius * 2,
        )
        const alpha = isHovered ? 0.3 : 0.1
        grad.addColorStop(0, `rgba(${node.color}, ${alpha * pulse})`)
        grad.addColorStop(1, "transparent")
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(node.x, node.y, radius * 2, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = `rgba(${node.color}, ${isHovered ? 0.9 : 0.6 * pulse})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
        ctx.fill()

        if (isHovered) {
          ctx.strokeStyle = `rgba(${node.color}, 0.5)`
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.arc(node.x, node.y, radius * 1.5, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      for (let ci = 0; ci < clusterConfigs.length; ci++) {
        const cluster = clusterConfigs[ci]
        const cx = cw * cluster.cx
        const cy = ch * cluster.cy
        const labelY = cy - minDim * 0.17
        ctx.fillStyle = "rgba(237, 237, 242, 0.15)"
        ctx.font = "600 11px system-ui, sans-serif"
        ctx.textAlign = "center"
        ctx.fillText(cluster.name.toUpperCase(), cx, labelY)
      }

      if (closest >= 0 && closest < nodeLen) {
        const node = nodes[closest]
        ctx.fillStyle = "rgba(237, 237, 242, 0.6)"
        ctx.font = "500 12px system-ui, sans-serif"
        ctx.textAlign = "center"
        ctx.fillText(node.label, node.x, node.y - node.radius * 2 - 8)
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animId)
    }
  }, [initNodes])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -1000, y: -1000, active: false }
    hoveredRef.current = null
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={cn("h-full w-full cursor-crosshair", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive skill visualization"
    />
  )
}
