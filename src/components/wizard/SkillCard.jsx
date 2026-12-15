// One social skill as a selectable card (card grid pattern, FR7).
import { Check } from "lucide-react";

export default function SkillCard({ label, isSelected, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-lg border-2 px-4 py-3 text-left text-base ${
        isSelected ? "border-primary bg-primary font-bold text-on-primary" : "border-control-border bg-surface text-ink hover:bg-primary-soft"
      }`}
    >
      <span>{label}</span>
      {isSelected && <Check aria-hidden="true" className="size-5 shrink-0" />}
    </button>
  );
}
