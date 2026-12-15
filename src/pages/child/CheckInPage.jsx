// W12 Feelings check-in (FR4): four large picture faces with a word each. The teacher can help
// the child choose; "Skip" is always there. The answer goes to the session report.
import { Navigate, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import FeelingFace from "../../components/session/FeelingFace";
import SessionHeader from "../../components/session/SessionHeader";
import { useSessionRun } from "../../state/useSessionRun";
import { RUN_STATUS } from "../../state/sessionRunReducer";
import { CHECK_IN_OPTIONS } from "../../data/checkInOptions";

export default function CheckInPage() {
  const { run, runActions, rolePlay } = useSessionRun();
  const navigate = useNavigate();

  if (run.status === RUN_STATUS.CHOOSING) return <Navigate to=".." relative="path" replace />;
  if (run.status === RUN_STATUS.PLAYING) return <Navigate to="../play" relative="path" replace />;

  function answer(checkInValue) {
    runActions.setCheckIn(checkInValue);
    navigate("../reward", { relative: "path" });
  }

  return (
    <>
      <SessionHeader
        leftContent={
          <p className="font-bold">
            {rolePlay.title} - finished all {rolePlay.scenes.length} scenes
          </p>
        }
      />
      <main id="main-content" className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center gap-8 px-6 py-10">
        <h1 className="text-4xl font-bold">How did you feel?</h1>
        <div role="group" aria-label="How did you feel?" className="grid w-full grid-cols-2 gap-5 md:grid-cols-4">
          {CHECK_IN_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => answer(option.value)}
              aria-pressed={run.checkIn === option.value}
              className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-control-border bg-surface p-4 hover:bg-primary-soft"
            >
              <FeelingFace feeling={option.value} />
              <span className="text-2xl font-bold">{option.label}</span>
            </button>
          ))}
        </div>
        <Button onClick={() => answer(null)}>Skip</Button>
      </main>
    </>
  );
}
