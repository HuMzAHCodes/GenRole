// W09 / W10 Role play in the chosen mode, with the Comfort Bar always visible (FR2), the
// "Your turn" cue and scene counter (FR10), Like / Not for me (FR4), hints in Exploration Mode
// (FR10) and the break overlay (W11, FR3).
//   Echo: every line is shown; the child repeats after the teacher.
//   Dialogue: lines appear one at a time; the cue shows when it is the child's line.
//   Character: the other character's lines are shown; the child says their part in their own words.
//   Exploration: only the place; hints on request.
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Chip from "../../components/common/Chip";
import Button from "../../components/common/Button";
import SceneArt from "../../components/art/SceneArt";
import SessionHeader from "../../components/session/SessionHeader";
import SceneCounter from "../../components/session/SceneCounter";
import SceneReactionButtons from "../../components/session/SceneReactionButtons";
import SpeechBubble from "../../components/session/SpeechBubble";
import TurnCue from "../../components/session/TurnCue";
import HintPanel from "../../components/session/HintPanel";
import ComfortBar from "../../components/session/ComfortBar";
import RestOverlay from "../../components/session/RestOverlay";
import ExitSessionDialog from "../../components/session/ExitSessionDialog";
import { useSessionRun } from "../../state/useSessionRun";
import { useToast } from "../../state/useToast";
import { RUN_STATUS } from "../../state/sessionRunReducer";
import { useAmbientSound } from "../../hooks/useAmbientSound";
import { buildExplorationHints, findSessionMode } from "../../data/sessionModes";
import { MOTION_OPTIONS, SOUND_OPTIONS, SPEECH_TEXT_SIZE_PX, findOptionLabel } from "../../data/comfortOptions";

export default function RolePlayPage() {
  const { run, runActions, rolePlay, student } = useSessionRun();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);

  const isPlaying = run.status === RUN_STATUS.PLAYING;
  useAmbientSound(run.sound, isPlaying && !run.rest);

  if (run.status === RUN_STATUS.CHOOSING) return <Navigate to=".." relative="path" replace />;
  if (run.status === RUN_STATUS.CHECK_IN) return <Navigate to="../check-in" relative="path" replace />;
  if (run.status === RUN_STATUS.FINISHED) return <Navigate to="../reward" relative="path" replace />;

  const mode = findSessionMode(run.mode);
  const isExploration = mode.id === "exploration";
  const scene = rolePlay.scenes[run.sceneIndex];
  const sceneNumber = run.sceneIndex + 1;
  const sceneCount = rolePlay.scenes.length;
  const speechFontSizePx = SPEECH_TEXT_SIZE_PX[student.comfortProfile.textSize];

  // Echo shows the whole scene at once; the other modes reveal lines one at a time.
  const visibleLineCount = mode.id === "echo" ? scene.lines.length : run.lineIndex + 1;
  const visibleLines = scene.lines.slice(0, visibleLineCount);
  const currentLine = scene.lines[Math.min(run.lineIndex, scene.lines.length - 1)];
  // Echo: the child always repeats after the teacher; Exploration: the child always speaks first.
  const isChildTurn = isExploration || mode.id === "echo" || currentLine.speaker === "child";

  const isLastLine = isExploration || mode.id === "echo" || run.lineIndex >= scene.lines.length - 1;
  const isLastScene = run.sceneIndex >= sceneCount - 1;

  function goForward() {
    if (!isLastLine) {
      runActions.nextLine();
    } else if (!isLastScene) {
      runActions.nextScene();
    } else {
      runActions.goToCheckIn();
      navigate("../check-in", { relative: "path" });
    }
  }

  function endSessionEarly() {
    runActions.endEarlyAndSave();
    showToast("Session ended. It is saved in Reports.");
    navigate("/students");
  }

  const forwardLabel = !isLastLine ? "Next line" : !isLastScene ? "Next scene" : "Finish";
  const childLineText = (line) => (mode.id === "character" && line.speaker === "child" ? "(Say it in your own words)" : line.text);

  return (
    <>
      <SessionHeader
        leftContent={<Chip>Mode: {mode.label}</Chip>}
        centerContent={<SceneCounter sceneNumber={sceneNumber} sceneCount={sceneCount} />}
        onExit={() => setIsExitDialogOpen(true)}
      />

      <main id="main-content" className="mx-auto grid w-full max-w-7xl flex-1 content-start gap-5 px-4 py-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <h1 className="sr-only">
          {rolePlay.title}. Scene {sceneNumber}: {scene.title}
        </h1>
        <div className="flex flex-col gap-3">
          <SceneArt
            setting={scene.setting}
            visualStyle={student.comfortProfile.visualStyle}
            motion={run.rest ? "still" : run.motion}
            showCharacters={!isExploration}
            showMissingPhotoNote={false}
            description={`Scene ${sceneNumber}: ${scene.title}`}
          />
          {isExploration && <p className="text-lg">Look at the place. What could you say here? Ask for a hint if you need one.</p>}
        </div>

        <div className="flex flex-col gap-4">
          <SceneReactionButtons reaction={run.reactions[sceneNumber] ?? null} onToggle={runActions.toggleReaction} />
          {isExploration ? (
            <HintPanel
              hints={buildExplorationHints(scene)}
              shownCount={run.hintsShown[run.sceneIndex] ?? 0}
              onShowNext={runActions.showHint}
              fontSizePx={speechFontSizePx}
            />
          ) : (
            <section aria-label="Conversation" aria-live="polite" className="flex flex-col gap-3">
              {visibleLines.map((line, lineIndex) => (
                <SpeechBubble
                  key={line.id}
                  speakerName={line.speaker === "child" ? rolePlay.characters.child : rolePlay.characters.other}
                  text={childLineText(line)}
                  isChild={line.speaker === "child"}
                  isCurrentLine={mode.id === "echo" || lineIndex === run.lineIndex}
                  fontSizePx={speechFontSizePx}
                />
              ))}
            </section>
          )}
          {isChildTurn && <TurnCue label={mode.turnCue} />}
        </div>
      </main>

      <ComfortBar
        isSoundOn={run.sound !== "off"}
        isMotionOn={run.motion !== "still"}
        soundLabel={findOptionLabel(SOUND_OPTIONS, run.sound)}
        motionLabel={findOptionLabel(MOTION_OPTIONS, run.motion)}
        onPause={() => runActions.startRest("pause")}
        onToggleSound={() => runActions.setSoundOn(run.sound === "off")}
        onToggleMotion={() => runActions.setMotionOn(run.motion === "still")}
        onBreak={() => runActions.startRest("break")}
        nextAction={
          <Button size="large" onClick={goForward} className="min-h-16 min-w-44 text-xl">
            {forwardLabel}
            <ChevronRight aria-hidden="true" className="size-6" />
          </Button>
        }
      />

      {run.rest && (
        <RestOverlay
          restType={run.rest.type}
          sceneNumber={sceneNumber}
          wasSoundOn={run.sound !== "off"}
          onReady={() => runActions.endRest("ready")}
          onKeepSoundOff={() => runActions.endRest("keep-sound-off")}
          onEndSession={endSessionEarly}
        />
      )}
      <ExitSessionDialog isOpen={isExitDialogOpen} onClose={() => setIsExitDialogOpen(false)} onConfirmExit={endSessionEarly} />
    </>
  );
}
