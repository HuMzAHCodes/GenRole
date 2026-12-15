// W08 Mode picker (F6): four modes from easy to hard, with the child's recommended next mode
// marked and already selected, so the teacher can start with one tap.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import Button from "../../components/common/Button";
import Chip from "../../components/common/Chip";
import ModeCard from "../../components/session/ModeCard";
import SessionHeader from "../../components/session/SessionHeader";
import { useSessionRun } from "../../state/useSessionRun";
import { useStudentSessions } from "../../state/useAppState";
import { RUN_STATUS } from "../../state/sessionRunReducer";
import { SESSION_MODES, findCompletedModeIds, findRecommendedModeId, findSessionMode } from "../../data/sessionModes";
import { MOTION_OPTIONS, SOUND_OPTIONS, findOptionLabel } from "../../data/comfortOptions";

export default function ModePickerPage() {
  const { run, runActions, rolePlay, student } = useSessionRun();
  const childSessions = useStudentSessions(student.id);
  const completedModeIds = findCompletedModeIds(childSessions);
  const recommendedModeId = findRecommendedModeId(completedModeIds);
  const [selectedModeId, setSelectedModeId] = useState(recommendedModeId);
  const navigate = useNavigate();

  const selectedMode = findSessionMode(selectedModeId);
  const unfinishedRun = run.status === RUN_STATUS.PLAYING ? run : null;

  function startSession() {
    runActions.start(selectedModeId);
    navigate("play");
  }

  return (
    <>
      <SessionHeader
        leftContent={
          <p className="font-bold">
            {rolePlay.title} - with {student.name}
          </p>
        }
        centerContent={
          <div className="flex gap-2">
            <Chip>Sound: {findOptionLabel(SOUND_OPTIONS, run.sound)}</Chip>
            <Chip>Motion: {findOptionLabel(MOTION_OPTIONS, run.motion)}</Chip>
          </div>
        }
        onExit={() => navigate("/students")}
      />
      <main id="main-content" className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-6 py-8">
        <h1 className="text-center text-3xl font-bold">Choose how to practise</h1>

        <fieldset>
          <legend className="sr-only">Practice mode, from easier to harder</legend>
          <div className="grid gap-5 pt-3 sm:grid-cols-2 lg:grid-cols-4">
            {SESSION_MODES.map((mode) => (
              <ModeCard
                key={mode.id}
                mode={mode}
                isSelected={mode.id === selectedModeId}
                isRecommended={mode.id === recommendedModeId}
                isDone={completedModeIds.has(mode.id)}
                onSelect={setSelectedModeId}
              />
            ))}
          </div>
        </fieldset>

        <div aria-hidden="true" className="flex items-center gap-3 font-semibold text-ink-muted">
          <span>Easier</span>
          <span className="h-0.5 flex-1 border-t-2 border-dashed border-control-border" />
          <ArrowRight className="size-5" />
          <span>Harder</span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Button variant="primary" size="large" icon={Play} onClick={startSession} className="min-w-64">
            Start {selectedMode.label}
          </Button>
          {unfinishedRun && (
            <Button onClick={() => navigate("play")}>
              Continue {findSessionMode(unfinishedRun.mode).label} from Scene {unfinishedRun.sceneIndex + 1}
            </Button>
          )}
          <p className="text-sm text-ink-muted">
            Recommended: the easiest mode {student.name} has not finished yet. Sound and motion follow {student.name}'s Comfort Profile.
          </p>
        </div>
      </main>
    </>
  );
}
