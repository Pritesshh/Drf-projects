import { motion } from "framer-motion";

const variants = {
  default: "card",
  elevated: "card-elevated",
  overlay: "card-overlay",
};

const cardAnimation = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  whileHover: { y: -4, borderColor: "rgba(58, 107, 88, 0.4)" },
  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
};

export default function Card({
  children,
  variant = "default",
  noise = true,
  hover = true,
  className = "",
  animate = false,
  delay = 0,
  ...props
}) {
  if (animate) {
    return (
      <motion.div
        {...cardAnimation}
        transition={{ ...cardAnimation.transition, delay }}
        className={`${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={hover ? cardAnimation.whileHover : undefined}
      transition={hover ? cardAnimation.transition : undefined}
      className={`${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
