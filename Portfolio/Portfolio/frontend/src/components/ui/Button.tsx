import { forwardRef } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useMagneticHover } from "@/hooks/useMagneticHover"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline"
  size?: "sm" | "md" | "lg"
  magnetic?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", magnetic = false, children, ...props }, ref) => {
    const magneticHook = useMagneticHover()

    const Comp = magnetic ? motion.div : "div"

    return (
      <Comp
        ref={magnetic ? (magneticHook.ref as React.Ref<HTMLDivElement>) : undefined}
        onMouseMove={magnetic ? magneticHook.handleMouseMove : undefined}
        onMouseLeave={magnetic ? magneticHook.handleMouseLeave : undefined}
        className={cn("inline-block", magnetic && "magnetic-target")}
      >
        <button
          ref={ref}
          className={cn(
            "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg font-medium transition-all duration-400",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "disabled:pointer-events-none disabled:opacity-50",
            size === "sm" && "px-4 py-2 text-sm",
            size === "md" && "px-6 py-3 text-sm",
            size === "lg" && "px-8 py-4 text-base",
            variant === "primary" && [
              "bg-foreground text-primary-foreground",
              "hover:bg-foreground/90",
              "shadow-[0_1px_2px_rgba(0,0,0,0.3)]",
            ],
            variant === "secondary" && [
              "bg-secondary text-secondary-foreground",
              "hover:bg-secondary/80",
              "border border-border",
            ],
            variant === "ghost" && [
              "text-muted-foreground hover:text-foreground",
              "hover:bg-secondary",
            ],
            variant === "outline" && [
              "border border-border bg-transparent",
              "hover:bg-secondary hover:border-accent/30",
              "text-foreground",
            ],
            className,
          )}
          {...props}
        >
          <span className="relative z-10 flex items-center gap-2">{children}</span>
          {variant === "primary" && (
            <span className="absolute inset-0 -z-0 translate-y-full bg-white/[0.06] transition-transform duration-500 group-hover:translate-y-0" style={{ transitionTimingFunction: "var(--ease-out-expo, cubic-bezier(0.19, 1, 0.22, 1))" }} />
          )}
        </button>
      </Comp>
    )
  },
)
Button.displayName = "Button"

export { Button }
