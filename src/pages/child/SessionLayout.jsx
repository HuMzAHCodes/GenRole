// Full-screen frame for the child session (W08-W13): no teacher navigation, calm page colour.
// Finds the role play and child, then runs the session for them.
import { useEffect } from "react";
import { Link, Outlet, useParams } from "react-router-dom";
import { SessionRunProvider } from "../../state/SessionRunProvider";
import { useRolePlay, useStudent } from "../../state/useAppState";
import { useToast } from "../../state/useToast";

export default function SessionLayout() {
  const { rolePlayId } = useParams();
  const rolePlay = useRolePlay(rolePlayId);
  const student = useStudent(rolePlay?.studentId);
  const { hideToast } = useToast();

  // Teacher messages (such as "Role play approved") should not sit on the child's screen.
  useEffect(() => {
    hideToast();
  }, [hideToast]);

  if (!rolePlay || !student) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-3xl font-bold">We couldn't find that role play</h1>
        <p className="text-ink-muted">It may have been removed when the demo data was reset.</p>
        <Link to="/students" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 font-semibold text-on-primary">
          Back to students
        </Link>
      </main>
    );
  }

  return (
    <SessionRunProvider key={rolePlay.id} rolePlay={rolePlay} student={student}>
      <div className="flex min-h-screen flex-col bg-page">
        <Outlet />
      </div>
    </SessionRunProvider>
  );
}
