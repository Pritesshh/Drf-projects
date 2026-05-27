import { cn } from "@/lib/utils"

interface ProjectPreviewProps {
  gradient: string
  accentColor: string
  title: string
  className?: string
}

export function ProjectPreview({ gradient, accentColor, title, className }: ProjectPreviewProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br",
        gradient,
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, ${accentColor}22 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, ${accentColor}33 0%, transparent 50%),
            radial-gradient(circle at 50% 80%, ${accentColor}11 0%, transparent 50%)
          `,
        }}
      />

      <svg className="absolute inset-0 h-full w-full opacity-[0.04]" aria-hidden="true">
        <defs>
          <pattern id={`grid-${title.replace(/\s+/g, "-")}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={accentColor} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${title.replace(/\s+/g, "-")})`} />
      </svg>

      <div className="relative flex flex-col items-center gap-3 p-6 text-center">
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl border backdrop-blur-sm"
          style={{
            borderColor: `${accentColor}44`,
            backgroundColor: `${accentColor}11`,
          }}
        >
          <div
            className="h-6 w-6 rounded-lg"
            style={{ backgroundColor: accentColor }}
          />
        </div>
        <h3
          className="text-lg font-semibold tracking-tight text-white/90"
          style={{ textShadow: `0 0 30px ${accentColor}44` }}
        >
          {title}
        </h3>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#07070b] to-transparent" />
    </div>
  )
}
