// Suggestion panel (W14): turns what happened in the session into a Comfort Profile change the
// teacher can save in one click ("Update Comfort Profile"), closing the loop back to FR1.
import { Link } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import Button from "../common/Button";
import { buildComfortSuggestion } from "../../data/sessionEvents";

export default function ComfortSuggestionPanel({ session, student, onApplyChanges }) {
  const suggestion = buildComfortSuggestion(session, student.comfortProfile);
  const hasPendingChanges = suggestion.changeLabels.length > 0;

  return (
    <aside aria-labelledby="suggestion-title" className="flex flex-col gap-3 self-start rounded-xl border border-control-border bg-surface p-5">
      <h2 id="suggestion-title" className="text-lg font-bold">
        Suggestion
      </h2>
      {suggestion.reasons.length === 0 ? (
        <p>No changes suggested. {student.name} did not need a break or change the sound or motion.</p>
      ) : (
        <ul className="flex list-disc flex-col gap-1 pl-5">
          {suggestion.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      )}

      {hasPendingChanges && (
        <>
          <p>
            Save <strong>{suggestion.changeLabels.join(" and ")}</strong> to {student.name}'s Comfort Profile?
          </p>
          <Button variant="primary" icon={SlidersHorizontal} onClick={() => onApplyChanges(suggestion.pendingChanges, suggestion.changeLabels)}>
            Update Comfort Profile
          </Button>
        </>
      )}
      {!hasPendingChanges && suggestion.reasons.length > 0 && (
        <p className="rounded-lg bg-primary-soft px-3 py-2 text-primary-soft-ink">{student.name}'s Comfort Profile already has these settings.</p>
      )}
      <Link to={`/students/${student.id}`} className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">
        Open {student.name}'s Comfort Profile
      </Link>
    </aside>
  );
}
