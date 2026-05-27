import { forwardRef } from "react";
import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

const variantStyles = {
  primary:
    "bg-emerald-400 text-graphite-900 hover:bg-emerald-300 active:bg-emerald-500",
  secondary:
    "border border-warmgray-400 text-beige-200 hover:bg-warmgray-600 hover:border-warmgray-300 active:bg-warmgray-500",
  ghost:
    "text-warmgray-200 hover:text-beige-100 hover:bg-graphite-600 active:bg-graphite-500",
  danger:
    "bg-danger-500 text-beige-200 hover:bg-danger-400 active:bg-danger-300",
  outline:
    "border border-emerald-500 text-emerald-300 hover:bg-emerald-700 hover:text-emerald-200 active:bg-emerald-600",
};

const sizeStyles = {
  sm: "px-3 py-1.5 text-2xs",
  md: "px-4 py-2.5 text-xs",
  lg: "px-6 py-3 text-sm",
};

const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    magnetic = true,
    className = "",
    ...props
  },
  ref
) {
  const base =
    "inline-flex items-center justify-center gap-2 font-display font-medium uppercase tracking-widest transition-all duration-200 select-none";

  const disabledStyle =
    disabled || loading ? "opacity-30 pointer-events-none" : "";

  const content = (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02 }}
      disabled={disabled || loading}
      className={`${base} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyle} ${className}`}
      {...props}
    >
      {loading && (
        <span className="inline-block h-3 w-3 animate-spin rounded-full border border-current border-t-transparent" />
      )}
      {children}
    </motion.button>
  );

  if (magnetic) return <Magnetic>{content}</Magnetic>;
  return content;
});

export default Button;
