// Drop-down for choosing the child (recognition rather than recall, FR6), drawn in the app's
// colours with SelectMenu (D3.11).
import { useId } from "react";
import SelectMenu from "../common/SelectMenu";

export default function ChildSelect({ students, value, onChange, error }) {
  const errorId = useId();
  const childOptions = [
    { value: "", label: "Choose a child" },
    ...students.map((student) => ({ value: student.id, label: `${student.name}, ${student.age}` })),
  ];
  return (
    <div>
      <SelectMenu label="Child" options={childOptions} value={value ?? ""} onChange={onChange} error={error} errorId={errorId} />
      {error && (
        <p id={errorId} className="mt-1 text-sm font-semibold text-turn-ink">
          {error}
        </p>
      )}
    </div>
  );
}
