// One practice mode on the mode picker (W08). A real radio button inside a large card, so arrow
// keys move between modes and screen readers announce the choice.
import { Compass, Ear, MessagesSquare, Users } from "lucide-react";

const MODE_ICONS = { echo: Ear, dialogue: MessagesSquare, character: Users, exploration: Compass };

export default function ModeCard({ mode, isSelected, isRecommended, isDone, onSelect }) {
  const ModeIcon = MODE_ICONS[mode.id];
  return (
    <label
      className={`relative flex min-h-72 cursor-pointer flex-col items-center gap-3 rounded-xl border-2 px-4 pt-8 pb-5 text-center has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
        isSelected ? "border-primary bg-primary-soft" : "border-control-border bg-surface hover:bg-primary-soft"
      }`}
    >
      <input type="radio" name="practice-mode" value={mode.id} checked={isSelected} onChange={() => onSelect(mode.id)} className="sr-only" />
      {isRecommended && (
        <span className="absolute -top-3.5 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-on-primary">Recommended next</span>
      )}
      <span className="flex size-20 items-center justify-center rounded-full border-2 border-control-border bg-surface text-primary">
        <ModeIcon aria-hidden="true" className="size-10" />
      </span>
      <span className="text-2xl font-bold">{mode.label}</span>
      <span className="text-ink-muted">{mode.description}</span>
      {isDone && <span className="mt-auto rounded-full border border-divider bg-page px-3 py-1 text-sm font-medium">Done before</span>}
      {isSelected && <span className="sr-only">Selected</span>}
    </label>
  );
}
