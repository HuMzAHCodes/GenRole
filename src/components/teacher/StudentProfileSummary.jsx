// Left column of the student profile (W02): who the child is, notes and past role plays.
import { Link } from "react-router-dom";
import { FileText, Play, Sparkles } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import InitialsAvatar from "../common/InitialsAvatar";

export default function StudentProfileSummary({ student, pastRolePlays }) {
  return (
    <Card as="aside" aria-label={`About ${student.name}`} className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-2 text-center">
        <InitialsAvatar name={student.name} size="large" />
        <p className="text-xl font-bold">
          {student.name}, {student.age}
        </p>
      </div>

      <div>
        <h2 className="text-sm font-bold text-ink-muted uppercase">Goal</h2>
        <p>{student.goal}</p>
      </div>

      <div>
        <h2 className="text-sm font-bold text-ink-muted uppercase">Notes</h2>
        {student.notes.length > 0 ? (
          <ul className="list-disc pl-5">
            {student.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-muted">No notes yet.</p>
        )}
      </div>

      <div>
        <h2 className="text-sm font-bold text-ink-muted uppercase">Past role plays</h2>
        {pastRolePlays.length > 0 ? (
          <ul className="mt-1 flex flex-col gap-2">
            {pastRolePlays.map((pastRolePlay) => (
              <li key={pastRolePlay.key} className="flex flex-col gap-2 rounded-lg border border-divider bg-page px-3 py-2">
                <span>{pastRolePlay.title}</span>
                {pastRolePlay.rolePlayId && (
                  <Link
                    to={`/session/${pastRolePlay.rolePlayId}`}
                    aria-label={`Start session: ${pastRolePlay.title}`}
                    className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border-2 border-primary px-3 font-semibold text-primary hover:bg-primary-soft"
                  >
                    <Play aria-hidden="true" className="size-4" />
                    Start session
                  </Link>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-muted">None yet. Create the first one.</p>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <Button to={`/create?student=${student.id}`} variant="primary" icon={Sparkles}>
          Create role play
        </Button>
        <Button to={`/reports?student=${student.id}`} icon={FileText}>
          View session reports
        </Button>
      </div>
    </Card>
  );
}
