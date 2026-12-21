// Back / Next row at the bottom of each wizard step. Buttons name their result
// ("Generate", "Approve script") so the teacher knows where they are going.
import Button from "../common/Button";
import { ArrowLeft } from "lucide-react";

export default function WizardFooter({ backLabel = "Back", onBack, nextLabel, nextIcon, onNext, nextVariant = "primary", children }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-divider pt-5">
      {onBack && (
        <Button icon={ArrowLeft} onClick={onBack}>
          {backLabel}
        </Button>
      )}
      <div className="mr-auto">{children}</div>
      {onNext && (
        <Button variant={nextVariant} icon={nextIcon} onClick={onNext} className="min-w-44">
          {nextLabel}
        </Button>
      )}
    </div>
  );
}
