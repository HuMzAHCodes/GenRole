// Exploration Mode hints (W10, FR10): hidden until asked for, then shown one at a time, so the
// child gets only as much help as needed.
import { Lightbulb } from "lucide-react";
import Button from "../common/Button";

export default function HintPanel({ hints, shownCount, onShowNext, fontSizePx }) {
  const allShown = shownCount >= hints.length;
  return (
    <section aria-labelledby="hint-panel-title" className="flex flex-col gap-3 rounded-xl border border-control-border bg-surface p-4">
      <div>
        <h2 id="hint-panel-title" className="text-lg font-bold">
          Hints
        </h2>
        <p className="text-sm text-ink-muted">Only if you need them, one at a time.</p>
      </div>
      <ol className="flex flex-col gap-2" aria-live="polite">
        {hints.map((hint, hintIndex) => {
          const isShown = hintIndex < shownCount;
          return (
            <li
              key={hint.label}
              className={`rounded-lg border-2 p-3 ${isShown ? "border-control-border bg-page" : "border-dashed border-divider text-ink-muted"}`}
            >
              <p className="text-sm font-semibold">
                Hint {hintIndex + 1}: {hint.label}
              </p>
              {isShown ? (
                <p className="leading-snug" style={{ fontSize: `${fontSizePx}px` }}>
                  {hint.text}
                </p>
              ) : (
                <p className="text-sm">Hidden</p>
              )}
            </li>
          );
        })}
      </ol>
      <Button variant="primary" icon={Lightbulb} onClick={onShowNext} disabled={allShown} className="disabled:cursor-not-allowed disabled:opacity-60">
        {allShown ? "All hints shown" : `Show hint ${shownCount + 1} of ${hints.length}`}
      </Button>
    </section>
  );
}
