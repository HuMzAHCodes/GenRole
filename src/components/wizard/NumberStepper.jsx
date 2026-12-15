// Minus / value / plus control with limits, so only valid numbers can be chosen (error prevention).
import { useId } from "react";
import { Minus, Plus } from "lucide-react";

export default function NumberStepper({ label, value, minimum, maximum, onChange, hint }) {
  const labelId = useId();
  return (
    <div>
      <p id={labelId} className="mb-1 text-base font-bold">
        {label}
      </p>
      <div className="flex items-center gap-2" role="group" aria-labelledby={labelId}>
        <button
          type="button"
          onClick={() => onChange(Math.max(minimum, value - 1))}
          aria-label={`Fewer ${label.toLowerCase()}`}
          className="inline-flex size-12 items-center justify-center rounded-lg border-2 border-control-border bg-surface hover:bg-primary-soft"
        >
          <Minus aria-hidden="true" className="size-5" />
        </button>
        <output aria-live="polite" className="inline-flex min-h-12 min-w-16 items-center justify-center rounded-lg border-2 border-control-border bg-surface text-lg font-bold">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(maximum, value + 1))}
          aria-label={`More ${label.toLowerCase()}`}
          className="inline-flex size-12 items-center justify-center rounded-lg border-2 border-control-border bg-surface hover:bg-primary-soft"
        >
          <Plus aria-hidden="true" className="size-5" />
        </button>
      </div>
      {hint && <p className="mt-1 text-sm text-ink-muted">{hint}</p>}
    </div>
  );
}
