// Native drop-down for choosing the child (recognition rather than recall, FR6).
import { useId } from "react";
import { ChevronDown } from "lucide-react";

export default function ChildSelect({ students, value, onChange, error }) {
  const selectId = useId();
  const errorId = useId();
  return (
    <div>
      <label htmlFor={selectId} className="mb-1 block text-base font-bold">
        Child
      </label>
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`min-h-12 w-full appearance-none rounded-lg border-2 bg-surface pr-10 pl-4 text-base text-ink ${error ? "border-turn-ink" : "border-control-border"}`}
        >
          <option value="">Choose a child</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}, {student.age}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-ink-muted" />
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-sm font-semibold text-turn-ink">
          {error}
        </p>
      )}
    </div>
  );
}
