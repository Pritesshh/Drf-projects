export function Hero({ children, className = "", as: Tag = "h1", ...props }) {
  return (
    <Tag className={`text-hero ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export function Display({ children, className = "", as: Tag = "h2", ...props }) {
  return (
    <Tag className={`text-display ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export function SectionTitle({ children, className = "", as: Tag = "h3", ...props }) {
  return (
    <Tag className={`text-section ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export function Overline({ children, className = "", as: Tag = "p", ...props }) {
  return (
    <Tag className={`text-overline ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export function Mono({ children, className = "", as: Tag = "span", ...props }) {
  return (
    <Tag className={`text-mono ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export function MonoXs({ children, className = "", as: Tag = "span", ...props }) {
  return (
    <Tag className={`text-mono-xs ${className}`} {...props}>
      {children}
    </Tag>
  );
}
