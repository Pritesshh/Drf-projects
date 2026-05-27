interface CollaborationVisualProps {
  className?: string
}

export function CollaborationVisual({ className }: CollaborationVisualProps) {
  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="collab-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd166" stopOpacity="0.05" />
          <stop offset="50%" stopColor="#7c5cbf" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#06d6a0" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="conn-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c5cbf" stopOpacity="0" />
          <stop offset="50%" stopColor="#7c5cbf" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#06d6a0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="200" r="180" fill="url(#collab-bg)" />

      {/* Connection lines */}
      <g opacity="0.15">
        <line x1="300" y1="80" x2="160" y2="200" stroke="#7c5cbf" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="300" y1="80" x2="440" y2="200" stroke="#06d6a0" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="160" y1="200" x2="300" y2="320" stroke="#ffd166" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="440" y1="200" x2="300" y2="320" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="160" y1="200" x2="440" y2="200" stroke="#7c5cbf" strokeWidth="1" strokeDasharray="4 4" />
      </g>

      {/* Central node */}
      <circle cx="300" cy="200" r="40" fill="rgba(124,92,191,0.1)" stroke="rgba(124,92,191,0.2)" strokeWidth="1.5" />
      <circle cx="300" cy="200" r="16" fill="rgba(124,92,191,0.2)" />
      <circle cx="300" cy="200" r="6" fill="#7c5cbf" opacity="0.6" />

      {/* Satellite nodes */}
      {[
        { x: 300, y: 80, color: '#7c5cbf' },
        { x: 160, y: 200, color: '#06d6a0' },
        { x: 440, y: 200, color: '#ffd166' },
        { x: 300, y: 320, color: '#06b6d4' },
      ].map((node, i) => (
        <g key={i}>
          <circle cx={node.x} cy={node.y} r="28" fill={`${node.color}12`} stroke={`${node.color}20`} strokeWidth="1" />
          <circle cx={node.x} cy={node.y} r="10" fill={`${node.color}25`} />
          <circle cx={node.x} cy={node.y} r="4" fill={node.color} opacity="0.5" />
          <text x={node.x} y={node.y + 44} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="11" fontFamily="system-ui">
            {['Alex', 'Sarah', 'Marcus', 'Emily'][i]}
          </text>
        </g>
      ))}

      {/* Pulse rings */}
      <circle cx="300" cy="200" r="50" fill="none" stroke="rgba(124,92,191,0.08)" strokeWidth="1">
        <animate attributeName="r" values="40;60;40" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="300" cy="200" r="50" fill="none" stroke="rgba(124,92,191,0.05)" strokeWidth="1">
        <animate attributeName="r" values="40;70;40" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="4s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
