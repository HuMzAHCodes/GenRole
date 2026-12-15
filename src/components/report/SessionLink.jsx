// One session in a list of sessions: date, role play, mode and a short count of breaks.
// Used in the report list and in the side list of a child's sessions (W14).
import { Link } from "react-router-dom";
import { findSessionMode } from "../../data/sessionModes";
import { formatSessionDate, summarizeSession } from "../../data/sessionEvents";

function describeRests(summary) {
  const parts = [];
  if (summary.breakCount > 0) parts.push(`${summary.breakCount} ${summary.breakCount === 1 ? "break" : "breaks"}`);
  if (summary.pauseCount > 0) parts.push(`${summary.pauseCount} ${summary.pauseCount === 1 ? "pause" : "pauses"}`);
  return parts.length > 0 ? parts.join(", ") : "No breaks";
}

export default function SessionLink({ session, isCurrent = false, showChildName = false }) {
  const summary = summarizeSession(session);
  return (
    <Link
      to={`/reports/${session.id}`}
      aria-current={isCurrent ? "page" : undefined}
      className={`flex min-h-11 flex-col rounded-lg border-2 px-3 py-2 hover:bg-primary-soft ${
        isCurrent ? "border-primary bg-primary-soft" : "border-divider bg-surface"
      }`}
    >
      <span className="font-semibold">
        {showChildName && `${session.childName}: `}
        {formatSessionDate(session.startedAt)} - {session.rolePlayTitle}
      </span>
      <span className="text-sm text-ink-muted">
        {findSessionMode(session.mode).label} - {describeRests(summary)}
        {session.completed ? "" : " - ended early"}
      </span>
    </Link>
  );
}
