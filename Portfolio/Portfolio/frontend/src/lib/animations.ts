import type { Variants, Transition } from "framer-motion"

const easeOutExpo: Transition["ease"] = [0.19, 1, 0.22, 1]
const easeSpring: Transition["ease"] = [0.33, 1, 0.68, 1]

export const transition: Transition = {
  duration: 0.7,
  ease: easeOutExpo,
}

export const transitionSpring: Transition = {
  duration: 0.5,
  ease: easeSpring,
}

export const transitionSlow: Transition = {
  duration: 1.2,
  ease: easeOutExpo,
}

export const slideUp: Variants = {
  hidden: { y: 48, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition,
  },
}

export const slideDown: Variants = {
  hidden: { y: -24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition,
  },
}

export const slideLeft: Variants = {
  hidden: { x: 48, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition,
  },
}

export const slideRight: Variants = {
  hidden: { x: -48, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition,
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.9,
      ease: easeOutExpo,
    },
  },
}

export const scaleIn: Variants = {
  hidden: { scale: 0.92, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition,
  },
}

export const scaleInUp: Variants = {
  hidden: { scale: 0.95, y: 24, opacity: 0 },
  visible: {
    scale: 1,
    y: 0,
    opacity: 1,
    transition,
  },
}

export const clipReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  visible: {
    clipPath: "inset(0 0 0 0)",
    transition: transitionSlow,
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
}

export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
}

export const staggerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

export const letterReveal: Variants = {
  hidden: { y: 80, opacity: 0, rotateX: -15 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      delay: i * 0.04,
      duration: 0.6,
      ease: easeOutExpo,
    },
  }),
}

export const magneticHover = (
  ref: React.RefObject<HTMLDivElement | null>,
  strength = 0.3,
) => {
  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`
  }

  const handleMouseLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = "translate(0px, 0px)"
  }

  return { handleMouseMove, handleMouseLeave }
}

export const cardHover = {
  rest: {
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: easeOutExpo },
  },
  hover: {
    scale: 1.02,
    y: -6,
    transition: { duration: 0.4, ease: easeOutExpo },
  },
}

export const cardHoverElevated = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: "0 0 0 rgba(156, 163, 184, 0)",
    transition: { duration: 0.5, ease: easeOutExpo },
  },
  hover: {
    scale: 1.03,
    y: -8,
    boxShadow: "0 20px 60px -12px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(156, 163, 184, 0.06)",
    transition: { duration: 0.5, ease: easeOutExpo },
  },
}

export const shimmerVariants: Variants = {
  hidden: { backgroundPosition: "200% 0" },
  visible: {
    backgroundPosition: "-200% 0",
    transition: { duration: 4, repeat: Infinity, ease: "linear" },
  },
}
