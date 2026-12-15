// A row of mutually exclusive options (radio group). Works with mouse, touch and keyboard:
// Tab moves into the group, arrow keys move between options (WAI-ARIA radio group pattern).
import { useId, useRef } from "react";

export default function SegmentedControl({ label, description, options, value, onChange }) {
  const labelId = useId();
  const descriptionId = useId();
  const optionRefs = useRef([]);

  function selectByOffset(currentIndex, offset) {
    const nextIndex = (currentIndex + offset + options.length) % options.length;
    onChange(options[nextIndex].value);
    optionRefs.current[nextIndex]?.focus();
  }

  function handleKeyDown(event, optionIndex) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectByOffset(optionIndex, 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectByOffset(optionIndex, -1);
    }
  }

  return (
    <div>
      <p id={labelId} className="mb-1 text-base font-bold text-ink">
        {label}
      </p>
      {description && (
        <p id={descriptionId} className="mb-2 text-sm text-ink-muted">
          {description}
        </p>
      )}
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-describedby={description ? descriptionId : undefined}
        className="flex flex-wrap gap-2"
      >
        {options.map((option, optionIndex) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value}
              ref={(element) => (optionRefs.current[optionIndex] = element)}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(option.value)}
              onKeyDown={(event) => handleKeyDown(event, optionIndex)}
              className={`min-h-12 min-w-28 rounded-lg border-2 px-4 text-base ${
                isSelected
                  ? "border-primary bg-primary font-bold text-on-primary"
                  : "border-control-border bg-surface text-ink hover:bg-primary-soft"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
