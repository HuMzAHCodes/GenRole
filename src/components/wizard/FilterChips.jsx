// Row of toggle chips used to narrow the skill list to one group.
export default function FilterChips({ label, options, selectedValue, onSelect }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = option.value === selectedValue;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(option.value)}
            className={`min-h-11 rounded-full border-2 px-4 text-sm ${
              isSelected ? "border-primary bg-primary font-bold text-on-primary" : "border-control-border bg-surface text-ink hover:bg-primary-soft"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
