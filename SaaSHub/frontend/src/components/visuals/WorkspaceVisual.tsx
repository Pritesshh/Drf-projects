interface WorkspaceVisualProps {
  className?: string
}

export function WorkspaceVisual({ className }: WorkspaceVisualProps) {
  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="ws-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#06d6a0" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#7c5cbf" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="ws-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="200" r="180" fill="url(#ws-bg)" />

      {/* Main workspace panel */}
      <rect x="60" y="60" width="480" height="280" rx="20" fill="url(#ws-panel)" stroke="rgba(255,255,255,0.06)" />

      {/* Tab bar */}
      <rect x="60" y="60" width="480" height="44" rx="20" fill="rgba(255,255,255,0.03)" />
      <rect x="75" y="75" width="60" height="14" rx="7" fill="rgba(124,92,191,0.3)" />
      <rect x="145" y="75" width="60" height="14" rx="7" fill="rgba(255,255,255,0.04)" />
      <rect x="215" y="75" width="60" height="14" rx="7" fill="rgba(255,255,255,0.04)" />

      {/* Kanban columns */}
      {[0, 1, 2].map((col) => (
        <g key={col}>
          <rect x={80 + col * 150} y={120} width="130" height="200" rx="12" fill="rgba(255,255,255,0.02)" />
          <rect x={95 + col * 150} y={135} width="80" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
          {/* Task cards */}
          {[0, 1, 2].map((task) => (
            <g key={task}>
              <rect x={90 + col * 150} y={155 + task * 50} width="110" height="38" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.04)" />
              <rect x={100 + col * 150} y={163 + task * 50} width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.05)" />
              <rect x={100 + col * 150} y={175 + task * 50} width="50" height="4" rx="2" fill="rgba(255,255,255,0.03)" />
              <circle cx={185 + col * 150} cy={180 + task * 50} r="5" fill="rgba(255,255,255,0.04)" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}
