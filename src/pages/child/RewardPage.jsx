// W13 Reward (UR2): a calm reward picture that fades in softly (no flashing), and a soft chime
// only if sound is on. "Finish" hands the screen back to the teacher.
import { useEffect, useRef } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import RewardSticker from "../../components/session/RewardSticker";
import SessionHeader from "../../components/session/SessionHeader";
import { useSessionRun } from "../../state/useSessionRun";
import { useToast } from "../../state/useToast";
import { RUN_STATUS } from "../../state/sessionRunReducer";
import { playSoftChime } from "../../audio/ambientSound";

export default function RewardPage() {
  const { run, runActions, rolePlay, student } = useSessionRun();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Play the chime once when the reward first appears.
  const hasPlayedChimeRef = useRef(false);
  const soundLevel = run.sound;
  useEffect(() => {
    if (hasPlayedChimeRef.current) return;
    hasPlayedChimeRef.current = true;
    playSoftChime(soundLevel);
  }, [soundLevel]);

  if (run.status === RUN_STATUS.CHOOSING) return <Navigate to=".." relative="path" replace />;
  if (run.status !== RUN_STATUS.FINISHED) return <Navigate to="../check-in" relative="path" replace />;

  function finish() {
    showToast(`Session saved. You can see it in Reports.`);
    runActions.forgetRun();
    navigate("/students");
  }

  return (
    <>
      <SessionHeader leftContent={<p className="font-bold">{rolePlay.title}</p>} />
      <main id="main-content" className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center gap-6 px-6 py-10 text-center">
        <div>
          <h1 className="text-4xl font-bold">Well done, {student.name}!</h1>
          <p className="mt-2 text-xl">You finished all {rolePlay.scenes.length} scenes.</p>
        </div>
        <div className={run.motion === "still" ? "" : "soft-fade-in"}>
          <RewardSticker rewardLabel={rolePlay.reward} />
        </div>
        <Button variant="primary" size="large" onClick={finish} className="min-h-16 min-w-56 text-xl">
          Finish
        </Button>
      </main>
    </>
  );
}
