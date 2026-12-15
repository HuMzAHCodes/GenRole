// W14 Session report (FR5): summary tiles, what happened in each scene (breaks, pauses, sound and
// motion changes, likes), the check-in, and a one-click Comfort Profile suggestion.
import { useParams } from "react-router-dom";
import PageHeader from "../../../components/common/PageHeader";
import SessionLink from "../../../components/report/SessionLink";
import SummaryTile from "../../../components/report/SummaryTile";
import SceneEventList from "../../../components/report/SceneEventList";
import ComfortSuggestionPanel from "../../../components/report/ComfortSuggestionPanel";
import NotFoundPage from "../../shared/NotFoundPage";
import { useAppState, useSession, useStudent, useStudentSessions } from "../../../state/useAppState";
import { useToast } from "../../../state/useToast";
import { findSessionMode } from "../../../data/sessionModes";
import { MOTION_OPTIONS, SOUND_OPTIONS, findOptionLabel } from "../../../data/comfortOptions";
import { formatSessionDate, summarizeSession } from "../../../data/sessionEvents";

export default function SessionReportPage() {
  const { sessionId } = useParams();
  const session = useSession(sessionId);
  const student = useStudent(session?.studentId);
  const childSessions = useStudentSessions(session?.studentId);
  const { actions } = useAppState();
  const { showToast } = useToast();

  if (!session || !student) {
    return <NotFoundPage message="We couldn't find that session report." />;
  }

  const summary = summarizeSession(session);
  const modeLabel = findSessionMode(session.mode).label;
  const dateText = formatSessionDate(session.startedAt);

  function applyComfortChanges(pendingChanges, changeLabels) {
    actions.updateComfortProfile(student.id, { ...student.comfortProfile, ...pendingChanges });
    showToast(`${student.name}'s Comfort Profile updated: ${changeLabels.join(", ")}`);
  }

  return (
    <>
      <PageHeader
        title="Session report"
        subtitle={`${session.childName} - ${session.rolePlayTitle} - ${dateText}, ${modeLabel} Mode`}
        breadcrumbs={[{ label: "Reports", to: "/reports" }, { label: `${session.childName}, ${dateText}` }]}
      />
      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)_280px]">
        <nav aria-labelledby="child-sessions-title" className="self-start rounded-xl border border-control-border bg-surface p-4">
          <h2 id="child-sessions-title" className="mb-2 font-bold">
            {session.childName}'s sessions
          </h2>
          <ul className="flex flex-col gap-2">
            {childSessions.map((childSession) => (
              <li key={childSession.id}>
                <SessionLink session={childSession} isCurrent={childSession.id === session.id} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-5">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <SummaryTile label="Duration" value={summary.durationText} />
            <SummaryTile label="Breaks" value={summary.breakCount} />
            <SummaryTile label="Liked scenes" value={summary.likedText} />
            <SummaryTile label="Check-in" value={summary.checkInText} />
          </dl>
          <p className="text-ink-muted">
            Started with sound {findOptionLabel(SOUND_OPTIONS, session.startSettings.sound).toLowerCase()} and motion{" "}
            {findOptionLabel(MOTION_OPTIONS, session.startSettings.motion).toLowerCase()}.{" "}
            {session.completed ? `Finished all ${session.sceneCount} scenes.` : `Ended early at Scene ${session.scenesReached} of ${session.sceneCount}.`}
            {summary.pauseCount > 0 && ` Paused ${summary.pauseCount} ${summary.pauseCount === 1 ? "time" : "times"}.`}
          </p>
          <SceneEventList session={session} />
          <p className="text-sm text-ink-muted">Events come from the Comfort Bar, the break button, Like / Not for me and the check-in during the session.</p>
        </div>

        <ComfortSuggestionPanel session={session} student={student} onApplyChanges={applyComfortChanges} />
      </div>
    </>
  );
}
