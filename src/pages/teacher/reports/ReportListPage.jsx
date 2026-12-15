// Reports (W14 entry): every session, newest first, with a filter by child. The student
// profile links here with ?student=<id> so the teacher lands on that child's sessions.
import { useSearchParams } from "react-router-dom";
import PageHeader from "../../../components/common/PageHeader";
import FilterChips from "../../../components/wizard/FilterChips";
import SessionLink from "../../../components/report/SessionLink";
import { useAppState } from "../../../state/useAppState";

const ALL_CHILDREN = "all";

export default function ReportListPage() {
  const { state } = useAppState();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedStudentId = searchParams.get("student") ?? ALL_CHILDREN;

  const childrenWithSessions = state.students.filter((student) => state.sessions.some((session) => session.studentId === student.id));
  const filterOptions = [{ value: ALL_CHILDREN, label: "All children" }, ...childrenWithSessions.map((student) => ({ value: student.id, label: student.name }))];
  const visibleSessions = state.sessions
    .filter((session) => selectedStudentId === ALL_CHILDREN || session.studentId === selectedStudentId)
    .sort((firstSession, secondSession) => secondSession.startedAt.localeCompare(firstSession.startedAt));

  function selectChild(studentId) {
    setSearchParams(studentId === ALL_CHILDREN ? {} : { student: studentId }, { replace: true });
  }

  return (
    <>
      <PageHeader title="Session reports" subtitle="See what happened in each session: breaks, sound and motion changes, likes and check-ins." />
      <FilterChips label="Show sessions for" options={filterOptions} selectedValue={selectedStudentId} onSelect={selectChild} />
      <p className="mt-4 mb-2 text-sm text-ink-muted" aria-live="polite">
        {visibleSessions.length} {visibleSessions.length === 1 ? "session" : "sessions"} shown
      </p>
      {visibleSessions.length > 0 ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {visibleSessions.map((session) => (
            <li key={session.id}>
              <SessionLink session={session} showChildName />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-divider bg-surface p-6 text-ink-muted">
          No sessions yet for this child. Start a session from an approved role play.
        </p>
      )}
    </>
  );
}
