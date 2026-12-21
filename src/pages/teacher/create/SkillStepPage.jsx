// W03 Wizard step 1: choose the child and the social skill (FR6, FR7).
// Skills are grouped cards with search, and the teacher can add their own skill (D3.9, D3.10):
// - a "Suggested for <child>" card offers the child's goal from their profile in one click;
// - a group list on the left shows one group's five skills at a time, starting with the group
//   that holds the chosen skill or the child's goal;
// - while searching, the matching skills from all groups replace the group list.
import { useId, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import Card from "../../../components/common/Card";
import SearchInput from "../../../components/common/SearchInput";
import ChildSelect from "../../../components/wizard/ChildSelect";
import SkillCard from "../../../components/wizard/SkillCard";
import SkillGroupTabs from "../../../components/wizard/SkillGroupTabs";
import AddOwnSkillDialog from "../../../components/wizard/AddOwnSkillDialog";
import WizardFooter from "../../../components/wizard/WizardFooter";
import { SKILL_GROUPS, CUSTOM_SKILL_GROUP_ID, findSkill } from "../../../data/skills";
import { useAppState } from "../../../state/useAppState";
import { useCreateWizard } from "../../../state/useCreateWizard";

function filterSkillGroups(searchText) {
  const normalisedSearch = searchText.trim().toLowerCase();
  return SKILL_GROUPS.map((skillGroup) => ({
    ...skillGroup,
    skills: skillGroup.skills.filter(
      (skill) => skill.label.toLowerCase().includes(normalisedSearch) || skillGroup.label.toLowerCase().includes(normalisedSearch),
    ),
  })).filter((skillGroup) => skillGroup.skills.length > 0);
}

// The listed skill whose name matches the child's goal, if there is one (a goal typed for a new
// student may not match any card).
function findGoalSkill(goal) {
  const normalisedGoal = (goal ?? "").trim().toLowerCase();
  for (const skillGroup of SKILL_GROUPS) {
    const goalSkill = skillGroup.skills.find((skill) => skill.label.toLowerCase() === normalisedGoal);
    if (goalSkill) return { skill: goalSkill, skillGroup };
  }
  return null;
}

export default function SkillStepPage() {
  const { state } = useAppState();
  const { draft, updateDraft, resetDraft } = useCreateWizard();
  const navigate = useNavigate();
  const skillPanelId = useId();
  const [searchText, setSearchText] = useState("");
  const [pickedGroupId, setPickedGroupId] = useState(null);
  const [isOwnSkillDialogOpen, setIsOwnSkillDialogOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const chosenStudent = state.students.find((student) => student.id === draft.studentId);
  const goalMatch = chosenStudent ? findGoalSkill(chosenStudent.goal) : null;
  const groupIdWithChosenSkill = findSkill(draft.skill?.id)?.groupId;
  // The teacher's own pick wins; otherwise open the group of the chosen skill, then of the goal.
  const shownGroupId = pickedGroupId ?? groupIdWithChosenSkill ?? goalMatch?.skillGroup.id ?? SKILL_GROUPS[0].id;
  const shownGroup = SKILL_GROUPS.find((skillGroup) => skillGroup.id === shownGroupId);

  const isSearching = searchText.trim().length > 0;
  const matchingSkillGroups = isSearching ? filterSkillGroups(searchText) : [];
  const matchingSkillCount = matchingSkillGroups.reduce((total, skillGroup) => total + skillGroup.skills.length, 0);

  function chooseSkill(skill, skillGroup) {
    updateDraft({ skill: { id: skill.id, label: skill.label, groupLabel: skillGroup.label }, rolePlay: null });
    setErrors((previousErrors) => ({ ...previousErrors, skill: undefined }));
  }

  function renderSkillCard(skill, skillGroup, isCompact = false) {
    return (
      <SkillCard
        key={skill.id}
        label={skill.label}
        isSelected={draft.skill?.id === skill.id}
        onSelect={() => chooseSkill(skill, skillGroup)}
        isCompact={isCompact}
      />
    );
  }

  function handleNext() {
    const stepErrors = {};
    if (!draft.studentId) stepErrors.child = "Choose the child this role play is for.";
    if (!draft.skill) stepErrors.skill = "Choose a skill card, or add your own skill.";
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0) navigate("/create/scenes");
  }

  const hasStartedDraft = Boolean(draft.studentId || draft.skill);

  return (
    <>
      <div className="mb-4 grid gap-6 md:grid-cols-[280px_1fr]">
        <div className="flex flex-col gap-3">
          <ChildSelect
            students={state.students}
            value={draft.studentId}
            onChange={(studentId) => {
              updateDraft({ studentId, rolePlay: null });
              setPickedGroupId(null);
              setErrors((previousErrors) => ({ ...previousErrors, child: undefined }));
            }}
            error={errors.child}
          />
          {/* The child's goal as a one-click choice, right under the child it belongs to; hidden
              while searching so the results stand alone. */}
          {goalMatch && !isSearching && (
            <section aria-labelledby="suggested-skill-heading">
              <h2 id="suggested-skill-heading" className="mb-1 text-sm font-bold text-ink-muted">
                Suggested: {chosenStudent.name}'s goal
              </h2>
              {renderSkillCard(goalMatch.skill, goalMatch.skillGroup, true)}
            </section>
          )}
        </div>
        <div>
          <p className="mb-1 text-base font-bold">Social skill</p>
          <div className="flex flex-col gap-3 xl:flex-row">
            <SearchInput
              label="Search skills"
              placeholder="Search skills, for example needs"
              value={searchText}
              onChange={setSearchText}
              className="flex-1"
            />
            {/* Kept beside the search, not below the list, so it is never missed (U2). */}
            <button
              type="button"
              onClick={() => setIsOwnSkillDialogOpen(true)}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg border-2 border-dashed border-control-border bg-surface px-4 font-semibold text-ink hover:bg-primary-soft"
            >
              <Plus aria-hidden="true" className="size-5 text-primary" />
              Add your own skill
            </button>
          </div>
          {/* The live region is always present so screen readers hear the count change. */}
          <p className="mt-1 text-sm text-ink-muted" aria-live="polite">
            {isSearching && `${matchingSkillCount} ${matchingSkillCount === 1 ? "skill" : "skills"} shown`}
          </p>
        </div>
      </div>

      {draft.skill?.groupLabel === CUSTOM_SKILL_GROUP_ID && (
        <Card className="mb-6 border-2 border-primary">
          <p className="text-sm font-bold text-ink-muted uppercase">Your own skill</p>
          <SkillCard label={draft.skill.label} isSelected onSelect={() => {}} />
        </Card>
      )}

      {isSearching ? (
        <div className="flex flex-col gap-6">
          {matchingSkillGroups.map((skillGroup) => (
            <section key={skillGroup.id} aria-labelledby={`skill-results-${skillGroup.id}`}>
              <h2 id={`skill-results-${skillGroup.id}`} className="mb-2 text-lg font-bold">
                {skillGroup.label}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">{skillGroup.skills.map((skill) => renderSkillCard(skill, skillGroup))}</div>
            </section>
          ))}
          {matchingSkillGroups.length === 0 && (
            <p className="rounded-xl border-2 border-dashed border-control-border bg-surface p-6 text-center">
              No skills match "{searchText}". Try another word or add your own skill.
            </p>
          )}
        </div>
      ) : (
        <Card as="div" className="grid gap-6 p-4 md:grid-cols-[240px_1fr]">
          <SkillGroupTabs
            skillGroups={SKILL_GROUPS}
            selectedGroupId={shownGroupId}
            groupIdWithChosenSkill={groupIdWithChosenSkill}
            onSelect={setPickedGroupId}
            panelId={skillPanelId}
          />
          <div id={skillPanelId} role="tabpanel" aria-labelledby={`skill-group-tab-${shownGroupId}`}>
            <h2 className="mb-3 text-lg font-bold">{shownGroup.label}</h2>
            <div className="grid gap-3 sm:grid-cols-2">{shownGroup.skills.map((skill) => renderSkillCard(skill, shownGroup))}</div>
          </div>
        </Card>
      )}

      {errors.skill && <p className="mt-4 font-semibold text-turn-ink">{errors.skill}</p>}

      <WizardFooter nextLabel="Next: describe scenes" nextIcon={ArrowRight} onNext={handleNext}>
        {hasStartedDraft && (
          <button
            type="button"
            onClick={() => {
              resetDraft();
              setPickedGroupId(null);
            }}
            className="min-h-11 rounded-lg px-3 text-ink-muted underline underline-offset-2 hover:bg-primary-soft"
          >
            Start over
          </button>
        )}
      </WizardFooter>

      <AddOwnSkillDialog
        isOpen={isOwnSkillDialogOpen}
        onClose={() => setIsOwnSkillDialogOpen(false)}
        onAddSkill={(skillLabel) => {
          updateDraft({ skill: { id: `custom-${Date.now()}`, label: skillLabel, groupLabel: CUSTOM_SKILL_GROUP_ID }, rolePlay: null });
          setErrors((previousErrors) => ({ ...previousErrors, skill: undefined }));
        }}
      />
    </>
  );
}
