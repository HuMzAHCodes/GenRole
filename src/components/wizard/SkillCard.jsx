// One social skill as a selectable card (card grid pattern, FR7). The compact size (44 px, still
// above the minimum target size) is used for the single suggested skill under the child picker.
import { Check } from "lucide-react";

export default function SkillCard({ label, isSelected, onSelect, isCompact = false }) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={`flex w-full items-center justify-between gap-3 rounded-lg border-2 px-4 text-left text-base ${isCompact ? "min-h-11 py-2" : "min-h-14 py-3"} ${
        isSelected ? "border-primary bg-primary font-bold text-on-primary" : "border-control-border bg-surface text-ink hover:bg-primary-soft"
      }`}
    >
      <span>{label}</span>
      {isSelected && <Check aria-hidden="true" className="size-5 shrink-0" />}
    </button>
  );
}
