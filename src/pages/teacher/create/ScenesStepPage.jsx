// W04 Wizard step 2: describe the place, characters, number of scenes and reward (FR9).
// Example places can be picked with one tap; Generate checks the place is filled in.
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import Card from "../../../components/common/Card";
import TextField from "../../../components/common/TextField";
import NumberStepper from "../../../components/wizard/NumberStepper";
import ComfortSummaryPanel from "../../../components/wizard/ComfortSummaryPanel";
import WizardFooter from "../../../components/wizard/WizardFooter";
import { PLACE_SUGGESTIONS, matchSceneSetting } from "../../../data/settings";
import { DEFAULT_FIRST_CHARACTER } from "../../../data/scriptTemplates";
import { useStudent } from "../../../state/useAppState";
import { useCreateWizard } from "../../../state/useCreateWizard";

export default function ScenesStepPage() {
  const { draft, updateDraft } = useCreateWizard();
  const student = useStudent(draft.studentId);
  const navigate = useNavigate();
  const [placeError, setPlaceError] = useState("");

  if (!student || !draft.skill) {
    return <Navigate to="/create/skill" replace />;
  }

  const suggestedFirstCharacter = DEFAULT_FIRST_CHARACTER[matchSceneSetting(draft.place)];

  function handleGenerate() {
    if (!draft.place.trim()) {
      setPlaceError("Describe where the role play happens, or tap one of the examples.");
      return;
    }
    updateDraft({ firstCharacter: draft.firstCharacter.trim() || suggestedFirstCharacter, rolePlay: null });
    navigate("/create/generating");
  }

  return (
    <>
      <p className="mb-6 rounded-lg bg-page text-base">
        Skill: <span className="font-bold">{draft.skill.label}</span> for <span className="font-bold">{student.name}</span>
      </p>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="flex flex-col gap-6">
          <div>
            <TextField
              label="Where does it happen?"
              value={draft.place}
              onChange={(value) => {
                updateDraft({ place: value });
                setPlaceError("");
              }}
              error={placeError}
              required
              placeholder="School canteen, lunch time"
            />
            <div className="mt-3">
              <p className="mb-2 text-sm text-ink-muted" id="place-examples-label">
                Examples (tap to use):
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="place-examples-label">
                {PLACE_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      updateDraft({ place: suggestion });
                      setPlaceError("");
                    }}
                    className="min-h-11 rounded-full border-2 border-control-border bg-surface px-4 text-sm hover:bg-primary-soft"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <TextField
              label="Character 1 (speaks first)"
              value={draft.firstCharacter}
              onChange={(value) => updateDraft({ firstCharacter: value })}
              placeholder={suggestedFirstCharacter}
              hint={`Leave empty to use "${suggestedFirstCharacter}".`}
            />
            <div>
              <p className="mb-1 text-base font-bold">Character 2 (the child)</p>
              <p className="flex min-h-12 items-center rounded-lg border-2 border-divider bg-page px-4 text-base">{student.name}</p>
              <p className="mt-1 text-sm text-ink-muted">The child always plays themselves.</p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <NumberStepper
              label="Number of scenes"
              value={draft.sceneCount}
              minimum={2}
              maximum={6}
              onChange={(value) => updateDraft({ sceneCount: value })}
              hint="Between 2 and 6. Fewer scenes suit shorter lessons."
            />
            <TextField label="Reward picture" value={draft.reward} onChange={(value) => updateDraft({ reward: value })} hint="Shown at the end, for example a train sticker." />
          </div>

          {draft.rolePlay && (
            <p className="rounded-lg bg-turn px-4 py-3 text-turn-ink">
              Generating again will replace the script you already edited.{" "}
              <button type="button" onClick={() => navigate("/create/script")} className="min-h-11 font-bold underline underline-offset-2">
                Keep the current script
              </button>
            </p>
          )}
        </Card>

        <ComfortSummaryPanel student={student} />
      </div>

      <WizardFooter onBack={() => navigate("/create/skill")} nextLabel="Generate" nextIcon={Sparkles} onNext={handleGenerate} />
    </>
  );
}
