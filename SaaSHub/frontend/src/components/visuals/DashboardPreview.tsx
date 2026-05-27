interface DashboardPreviewProps {
  className?: string
}

export function DashboardPreview({ className }: DashboardPreviewProps) {
  return (
    <svg viewBox="0 0 720 480" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="dp-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
        <linearGradient id="dp-stat-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c5cbf" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#7c5cbf" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="dp-stat-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06d6a0" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#06d6a0" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="dp-stat-3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd166" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="dp-stat-4" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Background frame */}
      <rect x="20" y="20" width="680" height="440" rx="24" fill="url(#dp-grad)" stroke="rgba(255,255,255,0.06)" />

      {/* Sidebar */}
      <rect x="40" y="40" width="60" height="400" rx="16" fill="rgba(255,255,255,0.03)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="52" y={60 + i * 50} width="36" height="36" rx="10" fill="rgba(255,255,255,0.04)" />
          <rect x="60" y={68 + i * 50} width="20" height="20" rx="5" fill={`rgba(124,92,191,${0.2 + i * 0.05})`} opacity="0.5" />
        </g>
      ))}

      {/* Main content area */}
      {/* Header bar */}
      <rect x="120" y="40" width="560" height="44" rx="12" fill="rgba(255,255,255,0.03)" />
      <rect x="140" y="54" width="80" height="16" rx="8" fill="rgba(255,255,255,0.05)" />
      <circle cx="620" cy="62" r="12" fill="rgba(255,255,255,0.04)" />
      <circle cx="650" cy="62" r="12" fill="rgba(255,255,255,0.04)" />

      {/* Stat cards */}
      {[
        { x: 120, y: 100, w: 125, h: 80, grad: 'dp-stat-1' },
        { x: 255, y: 100, w: 125, h: 80, grad: 'dp-stat-2' },
        { x: 390, y: 100, w: 125, h: 80, grad: 'dp-stat-3' },
        { x: 525, y: 100, w: 125, h: 80, grad: 'dp-stat-4' },
      ].map((card, i) => (
        <g key={i}>
          <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="16" fill={`url(#${card.grad})`} stroke="rgba(255,255,255,0.04)" />
          <rect x={card.x + 12} y={card.y + 12} width="40" height="18" rx="6" fill="rgba(255,255,255,0.04)" />
          <rect x={card.x + 12} y={card.y + 38} width="50" height="12" rx="6" fill="rgba(255,255,255,0.06)" />
          <rect x={card.x + 12} y={card.y + 56} width="80" height="8" rx="4" fill="rgba(255,255,255,0.03)" />
          <rect x={card.x + card.w - 40} y={card.y + 12} width="24" height="24" rx="6" fill="rgba(255,255,255,0.04)" />
        </g>
      ))}

      {/* Chart area */}
      <rect x="120" y="200" width="350" height="240" rx="16" fill="url(#dp-grad)" stroke="rgba(255,255,255,0.04)" />
      <rect x="140" y="220" width="100" height="12" rx="6" fill="rgba(255,255,255,0.05)" />
      {[240, 280, 320, 360, 400].map((y) => (
        <line key={y} x1="140" y1={y} x2="440" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" strokeDasharray="4 4" />
      ))}
      {[180, 220, 290, 250, 310, 270, 340, 300, 360, 320].map((h, i) => (
        <rect key={i} x={150 + i * 28} y={430 - h} width="16" height={h} rx="4" fill={`rgba(124,92,191,${0.3 + (h / 360) * 0.4})`} />
      ))}

      {/* Activity panel */}
      <rect x="490" y="200" width="190" height="240" rx="16" fill="url(#dp-grad)" stroke="rgba(255,255,255,0.04)" />
      <rect x="510" y="220" width="80" height="12" rx="6" fill="rgba(255,255,255,0.05)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={`act-${i}`}>
          <circle cx="525" cy={262 + i * 40} r="10" fill={`rgba(124,92,191,${0.15 + i * 0.05})`} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <circle cx="525" cy={262 + i * 40} r="3" fill="#7c5cbf" opacity="0.4" />
          <rect x="545" y={257 + i * 40} width="115" height="6" rx="3" fill="rgba(255,255,255,0.04)" />
          <rect x="545" y={268 + i * 40} width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.03)" />
        </g>
      ))}
    </svg>
  )
}
