import { forwardRef } from "react";

const Input = forwardRef(function Input(
  { label, error, hint, className = "", ...props },
  ref
) {
  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`form-input ${error ? "has-error" : ""} ${className}`}
        aria-invalid={!!error}
        {...props}
      />
      {error && <span className="form-error">{error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
});

export default Input;
