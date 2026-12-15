// One child on the Students page (W01): name, age, goal, comfort summary and the two main actions.
import { Sparkles } from "lucide-react";
import Card from "../common/Card";
import Chip from "../common/Chip";
import Button from "../common/Button";
import InitialsAvatar from "../common/InitialsAvatar";
import { describeComfortProfile } from "../../data/comfortOptions";

export default function StudentCard({ student }) {
  return (
    <Card as="article" className="flex flex-col gap-4" aria-labelledby={`student-name-${student.id}`}>
      <div className="flex items-center gap-4">
        <InitialsAvatar name={student.name} />
        <div>
          <h2 id={`student-name-${student.id}`} className="text-xl font-bold">
            {student.name}
          </h2>
          <p className="text-sm text-ink-muted">Age {student.age}</p>
        </div>
      </div>

      <p className="text-base">
        <span className="font-semibold">Goal:</span> {student.goal}
      </p>

      <div>
        <p className="sr-only">Comfort settings:</p>
        <ul className="flex flex-wrap gap-2" aria-label={`Comfort settings for ${student.name}`}>
          {describeComfortProfile(student.comfortProfile).map((summaryLabel) => (
            <li key={summaryLabel}>
              <Chip>{summaryLabel}</Chip>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto grid gap-3">
        <Button to={`/students/${student.id}`} aria-label={`Open profile for ${student.name}`}>
          Open profile
        </Button>
        <Button
          to={`/create?student=${student.id}`}
          variant="primary"
          icon={Sparkles}
          aria-label={`Create a role play for ${student.name}`}
        >
          Create role play
        </Button>
      </div>
    </Card>
  );
}
