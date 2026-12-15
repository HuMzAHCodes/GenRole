// W03 Wizard step 1: choose the child and the social skill (FR6, FR7).
// Skills are grouped cards with search and group filters; the teacher can add their own skill.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import Card from "../../../components/common/Card";
import SearchInput from "../../../components/common/SearchInput";
import ChildSelect from "../../../components/wizard/ChildSelect";
import FilterChips from "../../../components/wizard/FilterChips";
import SkillCard from "../../../components/wizard/SkillCard";
import AddOwnSkillDialog from "../../../components/wizard/AddOwnSkillDialog";
import WizardFooter from "../../../components/wizard/WizardFooter";
import { SKILL_GROUPS, CUSTOM_SKILL_GROUP_ID } from "../../../data/skills";
import { useAppState } from "../../../state/useAppState";
import { useCreateWizard } from "../../../state/useCreateWizard";

const ALL_GROUPS_VALUE = "all";
const GROUP_FILTER_OPTIONS = [
  { value: ALL_GROUPS_VALUE, label: "All groups" },
  ...SKILL_GROUPS.map((skillGroup) => ({ value: skillGroup.id, label: skillGroup.label })),
];

function filterSkillGroups(searchText, selectedGroupId) {
  const normalisedSearch = searchText.trim().toLowerCase();
  return SKILL_GROUPS.filter((skillGroup) => selectedGroupId === ALL_GROUPS_VALUE || skillGroup.id === selectedGroupId)
    .map((skillGroup) => ({
      ...skillGroup,
      skills: skillGroup.skills.filter(
        (skill) => !normalisedSearch || skill.label.toLowerCase().includes(normalisedSearch) || skillGroup.label.toLowerCase().includes(normalisedSearch),
      ),
    }))
    .filter((skillGroup) => skillGroup.skills.length > 0);
}

export default function SkillStepPage() {
  const { state } = useAppState();
  const { draft, updateDraft, resetDraft } = useCreateWizard();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState(ALL_GROUPS_VALUE);
  const [isOwnSkillDialogOpen, setIsOwnSkillDialogOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const visibleSkillGroups = filterSkillGroups(searchText, selectedGroupId);
  const visibleSkillCount = visibleSkillGroups.reduce((total, skillGroup) => total + skillGroup.skills.length, 0);

  function chooseSkill(skill, skillGroup) {
    updateDraft({ skill: { id: skill.id, label: skill.label, groupLabel: skillGroup.label }, rolePlay: null });
    setErrors((previousErrors) => ({ ...previousErrors, skill: undefined }));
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
      <div className="mb-6 grid gap-6 md:grid-cols-[280px_1fr]">
        <ChildSelect
          students={state.students}
          value={draft.studentId}
          onChange={(studentId) => {
            updateDraft({ studentId, rolePlay: null });
            setErrors((previousErrors) => ({ ...previousErrors, child: undefined }));
          }}
          error={errors.child}
        />
        <div>
          <p className="mb-1 text-base font-bold">Social skill</p>
          <SearchInput label="Search skills" placeholder="Search skills, for example needs" value={searchText} onChange={setSearchText} />
          <p className="mt-1 text-sm text-ink-muted" aria-live="polite">
            {visibleSkillCount} skills shown
          </p>
        </div>
      </div>

      <div className="mb-6">
        <FilterChips label="Skill groups" options={GROUP_FILTER_OPTIONS} selectedValue={selectedGroupId} onSelect={setSelectedGroupId} />
      </div>

      {draft.skill?.groupLabel === CUSTOM_SKILL_GROUP_ID && (
        <Card className="mb-6 border-2 border-primary">
          <p className="text-sm font-bold text-ink-muted uppercase">Your own skill</p>
          <SkillCard label={draft.skill.label} isSelected onSelect={() => {}} />
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
        <div className="flex flex-col gap-6">
          {visibleSkillGroups.map((skillGroup) => (
            <section key={skillGroup.id} aria-labelledby={`skill-group-${skillGroup.id}`}>
              <h2 id={`skill-group-${skillGroup.id}`} className="mb-2 text-lg font-bold">
                {skillGroup.label}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {skillGroup.skills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    label={skill.label}
                    isSelected={draft.skill?.id === skill.id}
                    onSelect={() => chooseSkill(skill, skillGroup)}
                  />
                ))}
              </div>
            </section>
          ))}
          {visibleSkillGroups.length === 0 && (
            <p className="rounded-xl border-2 border-dashed border-control-border bg-surface p-6 text-center">
              No skills match "{searchText}". Try another word or add your own skill.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsOwnSkillDialogOpen(true)}
          className="flex min-h-40 flex-col items-center justify-center gap-2 self-start rounded-xl border-2 border-dashed border-control-border bg-surface p-6 text-center hover:bg-primary-soft"
        >
          <Plus aria-hidden="true" className="size-7 text-primary" />
          <span className="text-lg font-bold">Add your own skill</span>
          <span className="text-sm text-ink-muted">Describe one that is not listed</span>
        </button>
      </div>

      {errors.skill && <p className="mt-4 font-semibold text-turn-ink">{errors.skill}</p>}

      <WizardFooter nextLabel="Next: describe scenes" nextIcon={ArrowRight} onNext={handleNext}>
        {hasStartedDraft && (
          <button type="button" onClick={() => resetDraft()} className="min-h-11 rounded-lg px-3 text-ink-muted underline underline-offset-2 hover:bg-primary-soft">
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
