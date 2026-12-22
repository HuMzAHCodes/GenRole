// One line of the script with in-place editing (FR8): Edit, New wording (regenerate) and Undo.
// Enter saves an edit, Escape cancels it. While a line is open, its text is reported to the
// script page (onOpenEditChange), so "Approve script" can save it instead of losing it (v2, F01).
import { useEffect, useRef, useState } from "react";
import { Pencil, RefreshCw, Undo2 } from "lucide-react";

function SmallActionButton({ icon: IconComponent, label, accessibleLabel, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={accessibleLabel}
      className="inline-flex min-h-11 items-center gap-1 rounded-lg border-2 border-control-border bg-surface px-3 text-sm hover:bg-primary-soft"
    >
      <IconComponent aria-hidden="true" className="size-4" />
      {label}
    </button>
  );
}

export default function ScriptLine({ line, speakerName, isChildLine, onSaveEdit, onRegenerate, onUndo, onOpenEditChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(line.text);
  const [errorMessage, setErrorMessage] = useState("");
  const inputRef = useRef(null);
  // Kept in a ref so a new callback from the parent on every render does not re-run the effect.
  const onOpenEditChangeRef = useRef(onOpenEditChange);
  useEffect(() => {
    onOpenEditChangeRef.current = onOpenEditChange;
  });

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  useEffect(() => {
    onOpenEditChangeRef.current?.(isEditing ? editText : null);
  }, [isEditing, editText]);

  // A line that closes with its scene card is no longer open.
  useEffect(() => () => onOpenEditChangeRef.current?.(null), []);

  function startEditing() {
    setEditText(line.text);
    setErrorMessage("");
    setIsEditing(true);
  }

  function saveEdit() {
    if (!editText.trim()) {
      setErrorMessage("A line can't be empty. Undo or type the words.");
      return;
    }
    if (editText.trim() !== line.text) onSaveEdit(editText.trim());
    setIsEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      saveEdit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      setIsEditing(false);
    }
  }

  return (
    <li className="grid gap-2 border-t border-divider py-3 first:border-t-0 sm:grid-cols-[140px_1fr]">
      <p className={`text-sm font-bold ${isChildLine ? "text-turn-ink" : "text-ink-muted"}`}>{speakerName}</p>
      {isEditing ? (
        <div>
          <label className="sr-only" htmlFor={`edit-${line.id}`}>
            Edit line for {speakerName}
          </label>
          <input
            id={`edit-${line.id}`}
            ref={inputRef}
            value={editText}
            onChange={(event) => {
              setEditText(event.target.value);
              setErrorMessage("");
            }}
            onKeyDown={handleKeyDown}
            className="min-h-12 w-full rounded-lg border-2 border-primary bg-surface px-3 text-base"
          />
          {errorMessage && <p className="mt-1 text-sm font-semibold text-turn-ink">{errorMessage}</p>}
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={saveEdit} className="min-h-11 rounded-lg border-2 border-primary bg-primary px-4 text-sm font-bold text-on-primary hover:bg-primary-hover">
              Save line
            </button>
            <button type="button" onClick={() => setIsEditing(false)} className="min-h-11 rounded-lg border-2 border-control-border bg-surface px-4 text-sm hover:bg-primary-soft">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-base">{line.text}</p>
          <div className="flex flex-wrap gap-2">
            <SmallActionButton icon={Pencil} label="Edit" accessibleLabel={`Edit: ${line.text}`} onClick={startEditing} />
            <SmallActionButton icon={RefreshCw} label="New wording" accessibleLabel={`New wording for: ${line.text}`} onClick={onRegenerate} />
            {line.history.length > 0 && (
              <SmallActionButton icon={Undo2} label="Undo" accessibleLabel={`Undo change to: ${line.text}`} onClick={onUndo} />
            )}
          </div>
        </div>
      )}
    </li>
  );
}
