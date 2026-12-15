// Wizard progress indicator (FR9): four numbered steps, the current one marked for screen readers.
import { Check } from "lucide-react";
import { WIZARD_STEPS } from "../../data/wizard";


export default function StepBar({ currentStep }) {
  return (
    <nav aria-label="Create role play progress" className="mb-8">
      <p className="mb-3 text-right text-base font-bold text-ink-muted">
        Step {currentStep} of {WIZARD_STEPS.length}
      </p>
      <ol className="grid grid-cols-4 gap-2">
        {WIZARD_STEPS.map((stepLabel, stepIndex) => {
          const stepNumber = stepIndex + 1;
          const isDone = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          return (
            <li key={stepLabel} aria-current={isCurrent ? "step" : undefined} className="flex flex-col items-center gap-2 text-center">
              <div className="flex w-full items-center">
                <span className={`h-1 flex-1 rounded ${stepIndex === 0 ? "invisible" : stepNumber <= currentStep ? "bg-primary" : "bg-divider"}`} />
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-base font-bold ${
                    isDone || isCurrent ? "border-primary bg-primary text-on-primary" : "border-control-border bg-surface text-ink-muted"
                  }`}
                >
                  {isDone ? <Check aria-hidden="true" className="size-5" /> : stepNumber}
                </span>
                <span className={`h-1 flex-1 rounded ${stepIndex === WIZARD_STEPS.length - 1 ? "invisible" : stepNumber < currentStep ? "bg-primary" : "bg-divider"}`} />
              </div>
              <span className={`text-sm ${isCurrent ? "font-bold text-ink" : "text-ink-muted"}`}>
                {stepLabel}
                {isDone && <span className="sr-only"> (done)</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
