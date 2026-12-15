// Progress card for wizard step 3 (FR9): bar, current message and a checklist of what is being made.
import { Check, LoaderCircle } from "lucide-react";

export default function GenerationProgress({ steps, completedCount }) {
  const totalCount = steps.length;
  const percentDone = Math.round((completedCount / totalCount) * 100);
  const currentStepLabel = steps[completedCount];
  const headline = completedCount >= totalCount ? "All done. Opening the script..." : `Creating ${currentStepLabel.toLowerCase()}...`;

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-control-border bg-surface p-8">
      <h2 className="mb-4 text-center text-2xl font-bold" aria-live="polite">
        {headline}
      </h2>
      <div
        role="progressbar"
        aria-label="Generating the role play"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentDone}
        className="mb-2 h-4 overflow-hidden rounded-full border border-control-border bg-page"
      >
        <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${percentDone}%` }} />
      </div>
      <p className="mb-6 text-center text-sm text-ink-muted">{percentDone}% - usually under a minute</p>

      <ul className="flex flex-col gap-3">
        {steps.map((stepLabel, stepIndex) => {
          const isDone = stepIndex < completedCount;
          const isCurrent = stepIndex === completedCount;
          return (
            <li key={stepLabel} className={`flex items-center gap-3 text-base ${isDone || isCurrent ? "text-ink" : "text-ink-muted"}`}>
              {isDone ? (
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-on-primary">
                  <Check aria-hidden="true" className="size-4" />
                </span>
              ) : isCurrent ? (
                <LoaderCircle aria-hidden="true" className="size-7 animate-spin text-primary motion-reduce:animate-none" />
              ) : (
                <span className="size-7 rounded-full border-2 border-control-border" aria-hidden="true" />
              )}
              <span className={isCurrent ? "font-bold" : ""}>
                {stepLabel}
                <span className="sr-only">{isDone ? " (done)" : isCurrent ? " (in progress)" : " (waiting)"}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
