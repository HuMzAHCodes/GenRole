// W06 Wizard step 4: review and edit the script as scene cards, with a child-view preview (FR8).
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { CircleCheck } from "lucide-react";
import SceneCard from "../../../components/wizard/SceneCard";
import ChildViewPreview from "../../../components/wizard/ChildViewPreview";
import WizardFooter from "../../../components/wizard/WizardFooter";
import { editLineText, regenerateLine, undoLineChange } from "../../../data/mockGenerator";
import { useAppState, useStudent } from "../../../state/useAppState";
import { useCreateWizard } from "../../../state/useCreateWizard";
import { useToast } from "../../../state/useToast";

const LINE_CHANGERS = {
  edit: (line, newText) => editLineText(line, newText),
  regenerate: (line) => regenerateLine(line),
  undo: (line) => undoLineChange(line),
};

export default function ScriptStepPage() {
  const { draft, updateDraft } = useCreateWizard();
  const { actions } = useAppState();
  const { showToast } = useToast();
  const student = useStudent(draft.studentId);
  const navigate = useNavigate();
  const rolePlay = draft.rolePlay;
  const [expandedSceneId, setExpandedSceneId] = useState(rolePlay?.scenes[0]?.id ?? null);
  // Lines open for editing but not yet saved: { [lineId]: text } (v2, finding F01).
  const [openEdits, setOpenEdits] = useState({});
  const [approveError, setApproveError] = useState("");

  if (!rolePlay || !student) {
    return <Navigate to="/create/scenes" replace />;
  }

  function changeLine(sceneId, lineId, changeType, newText) {
    const updatedScenes = rolePlay.scenes.map((scene) =>
      scene.id !== sceneId
        ? scene
        : { ...scene, lines: scene.lines.map((line) => (line.id === lineId ? LINE_CHANGERS[changeType](line, newText) : line)) },
    );
    updateDraft({ rolePlay: { ...rolePlay, scenes: updatedScenes } });
  }

  function handleOpenEditChange(lineId, openText) {
    setApproveError("");
    setOpenEdits((currentEdits) => {
      if (openText === null) {
        if (!(lineId in currentEdits)) return currentEdits;
        const { [lineId]: _closedLine, ...stillOpen } = currentEdits;
        return stillOpen;
      }
      return currentEdits[lineId] === openText ? currentEdits : { ...currentEdits, [lineId]: openText };
    });
  }

  // A line still open when "Approve script" is clicked is saved with the approval, so typed words
  // are never lost without a message. An open line with no words stops the approval instead.
  function handleApprove() {
    const openTexts = Object.values(openEdits);
    if (openTexts.some((text) => !text.trim())) {
      setApproveError("A line you are editing is empty. Type the words, or press Cancel on that line.");
      return;
    }
    const approvedScenes = rolePlay.scenes.map((scene) => ({
      ...scene,
      lines: scene.lines.map((line) => {
        const openText = openEdits[line.id]?.trim();
        return openText && openText !== line.text ? editLineText(line, openText) : line;
      }),
    }));
    const approvedRolePlay = { ...rolePlay, scenes: approvedScenes };
    actions.saveRolePlay(approvedRolePlay);
    showToast(openTexts.length > 0 ? "Role play approved. The line you were editing was saved too." : "Role play approved");
    // The approved page clears the draft once it is showing (see ApprovedPage).
    navigate(`/create/approved/${approvedRolePlay.id}`);
  }

  const previewScene = rolePlay.scenes.find((scene) => scene.id === expandedSceneId) ?? rolePlay.scenes[0];

  return (
    <>
      <p className="mb-4 text-base">
        {rolePlay.scenes.length} scenes at <span className="font-bold">{rolePlay.place}</span>. Open a scene to read, edit or preview it.
      </p>
      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-3">
          <h2 className="sr-only">Scenes</h2>
          {rolePlay.scenes.map((scene) => (
            <SceneCard
              key={scene.id}
              scene={scene}
              characters={rolePlay.characters}
              isExpanded={scene.id === expandedSceneId}
              onToggle={() => setExpandedSceneId(scene.id === expandedSceneId ? null : scene.id)}
              onLineChange={(lineId, changeType, newText) => changeLine(scene.id, lineId, changeType, newText)}
              onOpenEditChange={handleOpenEditChange}
            />
          ))}
        </div>
        <ChildViewPreview scene={previewScene} characters={rolePlay.characters} comfortProfile={student.comfortProfile} />
      </div>
      {approveError && (
        <p role="alert" className="mt-6 rounded-lg bg-turn px-4 py-3 font-semibold text-turn-ink">
          {approveError}
        </p>
      )}
      <WizardFooter onBack={() => navigate("/create/scenes")} nextLabel="Approve script" nextIcon={CircleCheck} onNext={handleApprove} />
    </>
  );
}
