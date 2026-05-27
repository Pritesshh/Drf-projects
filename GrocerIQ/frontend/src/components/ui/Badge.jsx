const variants = {
  default: "badge-default",
  accent: "badge-accent",
  warning: "badge-warning",
  danger: "badge-danger",
  success: "badge-success",
};

export default function Badge({ children, variant = "default", className = "" }) {
  return (
    <span className={`badge ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
