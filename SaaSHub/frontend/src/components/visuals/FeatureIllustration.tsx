interface FeatureIllustrationProps {
  className?: string
  variant?: 'features' | 'workflow' | 'analytics'
}

export function FeatureIllustration({ className, variant = 'features' }: FeatureIllustrationProps) {
  if (variant === 'workflow') {
    return (
      <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <defs>
          <linearGradient id="wf-grad-1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c5cbf" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.05" />
          </linearGradient>
          <filter id="wf-glow"><feGaussianBlur stdDeviation="30" /></filter>
        </defs>
        <circle cx="300" cy="200" r="160" fill="url(#wf-grad-1)" filter="url(#wf-glow)" />

        {/* Workflow steps */}
        {[
          { x: 80, y: 140, label: 'Plan', color: '#7c5cbf' },
          { x: 240, y: 80, label: 'Build', color: '#06d6a0' },
          { x: 400, y: 140, label: 'Review', color: '#ffd166' },
          { x: 520, y: 240, label: 'Deploy', color: '#06b6d4' },
        ].map((step, i) => (
          <g key={i}>
            <circle cx={step.x} cy={step.y} r="36" fill={`${step.color}15`} stroke={`${step.color}30`} strokeWidth="1.5" />
            <circle cx={step.x} cy={step.y} r="8" fill={step.color} opacity="0.6" />
            <text x={step.x} y={step.y + 56} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="13" fontFamily="system-ui">{step.label}</text>
          </g>
        ))}

        {/* Connecting arrows */}
        {[
          { x1: 116, y1: 140, x2: 204, y2: 96 },
          { x1: 276, y1: 86, x2: 364, y2: 130 },
          { x1: 436, y1: 150, x2: 486, y2: 220 },
        ].map((arrow, i) => (
          <g key={`a${i}`} opacity="0.2">
            <line x1={arrow.x1} y1={arrow.y1} x2={arrow.x2} y2={arrow.y2} stroke="#7c5cbf" strokeWidth="1.5" strokeDasharray="6 4" />
            <circle cx={arrow.x2} cy={arrow.y2} r="3" fill="#7c5cbf" />
          </g>
        ))}
      </svg>
    )
  }

  if (variant === 'analytics') {
    return (
      <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <defs>
          <linearGradient id="an-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c5cbf" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#06d6a0" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <rect x="40" y="60" width="520" height="280" rx="20" fill="url(#an-grad)" stroke="rgba(255,255,255,0.06)" />

        {/* Chart bars */}
        {[180, 120, 200, 90, 150, 220, 160, 190, 110, 170, 210, 130].map((h, i) => (
          <g key={i}>
            <rect x={65 + i * 38} y={300 - h} width="20" height={h} rx="4" fill={`rgba(124,92,191,${0.2 + (h / 220) * 0.4})`} />
            <rect x={65 + i * 38} y={300 - h} width="20" height={h} rx="4" fill="url(#an-grad)" opacity="0.3" />
          </g>
        ))}

        {/* Axis line */}
        <line x1="50" y1="300" x2="530" y2="300" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <line x1="50" y1="230" x2="530" y2="230" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" strokeDasharray="4 4" />
        <line x1="50" y1="160" x2="530" y2="160" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" strokeDasharray="4 4" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="feat-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c5cbf" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#06d6a0" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="feat-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="200" r="180" fill="url(#feat-bg)" />

      {/* Feature cards grid */}
      {[
        { x: 80, y: 80, w: 200, h: 100 },
        { x: 320, y: 80, w: 200, h: 100 },
        { x: 80, y: 210, w: 200, h: 100 },
        { x: 320, y: 210, w: 200, h: 100 },
      ].map((card, i) => (
        <g key={i}>
          <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="16" fill="url(#feat-card)" stroke="rgba(255,255,255,0.06)" />
          <circle cx={card.x + 24} cy={card.y + 24} r="12" fill={['#7c5cbf', '#06d6a0', '#ffd166', '#06b6d4'][i]} opacity="0.3" />
          <circle cx={card.x + 24} cy={card.y + 24} r="4" fill={['#7c5cbf', '#06d6a0', '#ffd166', '#06b6d4'][i]} />
          <rect x={card.x + 50} y={card.y + 16} width={100} height="8" rx="4" fill="rgba(255,255,255,0.06)" />
          <rect x={card.x + 50} y={card.y + 30} width={130} height="5" rx="2.5" fill="rgba(255,255,255,0.04)" />
          <rect x={card.x + 50} y={card.y + 39} width={100} height="5" rx="2.5" fill="rgba(255,255,255,0.03)" />
          {i === 0 && <rect x={card.x + 16} y={card.y + 70} width={card.w - 32} height="5" rx="2.5" fill="rgba(124,92,191,0.3)" />}
          {i === 1 && <rect x={card.x + 16} y={card.y + 70} width={card.w - 32} height="5" rx="2.5" fill="rgba(6,214,160,0.3)" />}
          {i === 2 && <rect x={card.x + 16} y={card.y + 70} width={card.w - 32} height="5" rx="2.5" fill="rgba(255,209,102,0.3)" />}
          {i === 3 && <rect x={card.x + 16} y={card.y + 70} width={card.w - 32} height="5" rx="2.5" fill="rgba(6,182,212,0.3)" />}
        </g>
      ))}
    </svg>
  )
}
