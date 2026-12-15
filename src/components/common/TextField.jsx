// Labelled text input with an optional hint and error message (error prevention, recognition).
import { useId } from "react";

export default function TextField({ label, hint, error, value, onChange, type = "text", required = false, ...otherProps }) {
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={inputId} className="mb-1 block text-base font-bold text-ink">
        {label}
        {required && <span className="font-normal text-ink-muted"> (required)</span>}
      </label>
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={`min-h-12 w-full rounded-lg border-2 bg-surface px-4 text-base text-ink ${
          error ? "border-turn-ink" : "border-control-border"
        }`}
        {...otherProps}
      />
      {hint && (
        <p id={hintId} className="mt-1 text-sm text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 text-sm font-semibold text-turn-ink">
          {error}
        </p>
      )}
    </div>
  );
}
