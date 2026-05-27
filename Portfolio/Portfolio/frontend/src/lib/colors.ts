export const themeColors = {
  background: "#07070b",
  surface: "#0f0f14",
  elevated: "#191920",
  border: "#26262e",
  accent: "#9ca3b8",
  "accent-soft": "rgba(156, 163, 184, 0.15)",
  "accent-glow": "rgba(156, 163, 184, 0.25)",
  foreground: "#ededf2",
  muted: "#8a8a96",
} as const

export const gradients = {
  shimmer:
    "linear-gradient(110deg, transparent 0%, rgba(156,163,184,0.05) 25%, rgba(156,163,184,0.1) 50%, rgba(156,163,184,0.05) 75%, transparent 100%)",
  text:
    "linear-gradient(135deg, #ededf2 0%, #9ca3b8 50%, #ededf2 100%)",
  border:
    "linear-gradient(135deg, transparent 40%, rgba(156,163,184,0.15) 50%, transparent 60%)",
  sectionDivider:
    "linear-gradient(90deg, transparent 0%, #26262e 20%, #9ca3b8 50%, #26262e 80%, transparent 100%)",
  glow: "radial-gradient(ellipse at center, rgba(156,163,184,0.12) 0%, transparent 70%)",
} as const
