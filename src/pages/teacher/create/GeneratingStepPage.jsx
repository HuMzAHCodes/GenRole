// W05 Wizard step 3: simulated AI generation with visible progress (FR9).
// Each item takes a moment; when all are done the script opens automatically.
import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import GenerationProgress from "../../../components/wizard/GenerationProgress";
import WizardFooter from "../../../components/wizard/WizardFooter";
import { generateRolePlay, listGenerationSteps } from "../../../data/mockGenerator";
import { useStudent } from "../../../state/useAppState";
import { useCreateWizard } from "../../../state/useCreateWizard";

const MILLISECONDS_PER_ITEM = 650;
const PAUSE_BEFORE_OPENING_SCRIPT_MS = 600;

export default function GeneratingStepPage() {
  const { draft, updateDraft } = useCreateWizard();
  const student = useStudent(draft.studentId);
  const navigate = useNavigate();
  const [completedCount, setCompletedCount] = useState(0);
  const hasGeneratedRef = useRef(false);

  const generationSteps = useMemo(() => listGenerationSteps(draft.sceneCount), [draft.sceneCount]);
  const isReady = Boolean(student && draft.skill && draft.place);

  useEffect(() => {
    if (!isReady || completedCount >= generationSteps.length) return undefined;
    const timerId = window.setTimeout(() => setCompletedCount((count) => count + 1), MILLISECONDS_PER_ITEM);
    return () => window.clearTimeout(timerId);
  }, [completedCount, generationSteps.length, isReady]);

  const allStepsDone = completedCount >= generationSteps.length;

  // When every item is done, build the role play once.
  useEffect(() => {
    if (!isReady || !allStepsDone || draft.rolePlay || hasGeneratedRef.current) return;
    hasGeneratedRef.current = true;
    const generatedRolePlay = generateRolePlay({
      studentId: student.id,
      childName: student.name,
      skill: draft.skill,
      place: draft.place.trim(),
      firstCharacter: draft.firstCharacter,
      sceneCount: draft.sceneCount,
      reward: draft.reward.trim() || "Star sticker",
    });
    updateDraft({ rolePlay: generatedRolePlay });
  }, [allStepsDone, draft, isReady, student, updateDraft]);

  // Once the role play exists, pause briefly on "All done" and open the script.
  useEffect(() => {
    if (!allStepsDone || !draft.rolePlay) return undefined;
    const timerId = window.setTimeout(() => navigate("/create/script", { replace: true }), PAUSE_BEFORE_OPENING_SCRIPT_MS);
    return () => window.clearTimeout(timerId);
  }, [allStepsDone, draft.rolePlay, navigate]);

  if (!isReady) {
    return <Navigate to="/create/skill" replace />;
  }

  return (
    <>
      <GenerationProgress steps={generationSteps} completedCount={completedCount} />
      <WizardFooter backLabel="Cancel" onBack={() => navigate("/create/scenes")} />
    </>
  );
}
