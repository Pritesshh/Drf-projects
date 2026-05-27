interface HeroVisualProps {
  className?: string
}

export function HeroVisual({ className }: HeroVisualProps) {
  return (
    <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="hero-glow-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c5cbf" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="hero-card-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
        <filter id="hero-glow-f">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="hero-glow-bg">
          <feGaussianBlur stdDeviation="40" />
        </filter>
      </defs>

      {/* Background orbs */}
      <circle cx="300" cy="250" r="180" fill="url(#hero-glow-1)" filter="url(#hero-glow-bg)" />
      <circle cx="450" cy="180" r="100" fill="#7c5cbf" opacity="0.05" filter="url(#hero-glow-bg)" />
      <circle cx="150" cy="350" r="120" fill="#06d6a0" opacity="0.04" filter="url(#hero-glow-bg)" />

      {/* Grid pattern */}
      <g opacity="0.04" stroke="#7c5cbf" strokeWidth="0.5">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`h${i}`} x1="40" y1={40 + i * 38} x2="560" y2={40 + i * 38} />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`v${i}`} x1={40 + i * 38} y1="40" x2={40 + i * 38} y2="460" />
        ))}
      </g>

      {/* Central mockup card */}
      <rect x="150" y="120" width="300" height="260" rx="20" fill="url(#hero-card-grad)" stroke="rgba(255,255,255,0.08)" />
      <rect x="170" y="140" width="120" height="14" rx="7" fill="rgba(255,255,255,0.06)" />
      <rect x="170" y="162" width="80" height="8" rx="4" fill="rgba(255,255,255,0.04)" />
      <rect x="170" y="185" width="260" height="6" rx="3" fill="rgba(255,255,255,0.03)" />
      <rect x="170" y="199" width="240" height="6" rx="3" fill="rgba(255,255,255,0.03)" />
      <rect x="170" y="213" width="260" height="6" rx="3" fill="rgba(255,255,255,0.03)" />

      {/* Mini stat cards */}
      <rect x="170" y="240" width="82" height="50" rx="10" fill="rgba(124,92,191,0.1)" stroke="rgba(124,92,191,0.2)" />
      <rect x="185" y="250" width="30" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
      <rect x="185" y="262" width="50" height="10" rx="5" fill="rgba(124,92,191,0.3)" />

      <rect x="260" y="240" width="82" height="50" rx="10" fill="rgba(6,214,160,0.1)" stroke="rgba(6,214,160,0.2)" />
      <rect x="275" y="250" width="30" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
      <rect x="275" y="262" width="50" height="10" rx="5" fill="rgba(6,214,160,0.3)" />

      <rect x="350" y="240" width="82" height="50" rx="10" fill="rgba(255,209,102,0.1)" stroke="rgba(255,209,102,0.2)" />
      <rect x="365" y="250" width="30" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
      <rect x="365" y="262" width="50" height="10" rx="5" fill="rgba(255,209,102,0.3)" />

      {/* Progress bar */}
      <rect x="170" y="310" width="260" height="6" rx="3" fill="rgba(255,255,255,0.04)" />
      <rect x="170" y="310" width="180" height="6" rx="3" fill="url(#hero-glow-1)" />

      {/* Avatars row */}
      <circle cx="185" cy="340" r="10" fill="rgba(124,92,191,0.3)" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
      <circle cx="210" cy="340" r="10" fill="rgba(6,214,160,0.3)" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
      <circle cx="235" cy="340" r="10" fill="rgba(255,209,102,0.3)" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
      <circle cx="260" cy="340" r="10" fill="rgba(239,71,111,0.3)" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

      {/* Floating elements */}
      <g opacity="0.3">
        <rect x="80" y="80" width="40" height="40" rx="10" fill="rgba(124,92,191,0.2)" transform="rotate(-15, 100, 100)" />
        <rect x="480" y="380" width="35" height="35" rx="8" fill="rgba(6,214,160,0.2)" transform="rotate(10, 497, 397)" />
        <circle cx="500" cy="80" r="18" fill="rgba(255,209,102,0.15)" />
        <rect x="60" y="380" width="30" height="30" rx="6" fill="rgba(239,71,111,0.12)" transform="rotate(25, 75, 395)" />
      </g>

      {/* Chart line */}
      <g opacity="0.15">
        <polyline
          points="170,340 200,320 230,330 260,300 290,310 320,280 350,290 380,260 410,270"
          stroke="#7c5cbf" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"
        />
        <path d="M170,340 L200,320 L230,330 L260,300 L290,310 L320,280 L350,290 L380,260 L410,270 L410,340 Z" fill="url(#hero-glow-1)" opacity="0.3" />
      </g>

      {/* Corner decorations */}
      <g opacity="0.15">
        <circle cx="530" cy="40" r="2" fill="#7c5cbf" />
        <circle cx="550" cy="60" r="1.5" fill="#06d6a0" />
        <circle cx="520" cy="70" r="1" fill="#ffd166" />
        <circle cx="70" cy="440" r="2" fill="#06b6d4" />
        <circle cx="50" cy="420" r="1.5" fill="#7c5cbf" />
        <circle cx="80" cy="460" r="1" fill="#ffd166" />
      </g>
    </svg>
  )
}
