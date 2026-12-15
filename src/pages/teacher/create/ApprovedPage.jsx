// W07 Approved: closure for task T2 and the way into the child session.
import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CircleCheck, Pencil, Play, Users } from "lucide-react";
import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";
import NotFoundPage from "../../shared/NotFoundPage";
import { useRolePlay, useStudent } from "../../../state/useAppState";
import { useCreateWizard } from "../../../state/useCreateWizard";
import { MOTION_OPTIONS, SOUND_OPTIONS, TEXT_SIZE_OPTIONS, VISUAL_STYLE_OPTIONS, findOptionLabel } from "../../../data/comfortOptions";

export default function ApprovedPage() {
  const { rolePlayId } = useParams();
  const rolePlay = useRolePlay(rolePlayId);
  const student = useStudent(rolePlay?.studentId);
  const { draft, resetDraft } = useCreateWizard();
  const navigate = useNavigate();

  // The role play is saved, so clear the wizard draft once when this page opens; the next
  // "Create" starts fresh. Only once: "Edit script" below puts the role play back into the draft.
  const hasClearedDraftRef = useRef(false);
  const draftIsThisRolePlay = draft.rolePlay?.id === rolePlayId;
  useEffect(() => {
    if (hasClearedDraftRef.current) return;
    hasClearedDraftRef.current = true;
    if (draftIsThisRolePlay) resetDraft();
  }, [draftIsThisRolePlay, resetDraft]);

  if (!rolePlay || !student) {
    return <NotFoundPage message="We couldn't find that role play." />;
  }

  function editScript() {
    resetDraft({
      studentId: rolePlay.studentId,
      skill: { id: rolePlay.skillId, label: rolePlay.skillLabel },
      place: rolePlay.place,
      firstCharacter: rolePlay.characters.other,
      sceneCount: rolePlay.scenes.length,
      reward: rolePlay.reward,
      rolePlay,
    });
    navigate("/create/script");
  }

  const profile = student.comfortProfile;
  const summaryRows = [
    ["Child", student.name],
    ["Skill", rolePlay.skillLabel],
    ["Scenes", `${rolePlay.scenes.length} (${rolePlay.place})`],
    ["Style", `${findOptionLabel(VISUAL_STYLE_OPTIONS, profile.visualStyle)}, ${findOptionLabel(TEXT_SIZE_OPTIONS, profile.textSize).toLowerCase()} text`],
    ["Comfort", `Sound ${findOptionLabel(SOUND_OPTIONS, profile.sound).toLowerCase()}, motion ${findOptionLabel(MOTION_OPTIONS, profile.motion).toLowerCase()}`],
    ["Reward", rolePlay.reward],
  ];

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-primary text-on-primary">
        <CircleCheck aria-hidden="true" className="size-10" />
      </span>
      <div>
        <h1 className="text-3xl font-bold">Role play approved</h1>
        <p className="text-ink-muted">Saved to {student.name}'s profile. You can start it now or later.</p>
      </div>

      <Card className="w-full text-left">
        <dl className="grid grid-cols-[110px_1fr] gap-x-4 gap-y-2">
          {summaryRows.map(([rowLabel, rowValue]) => (
            <div key={rowLabel} className="contents">
              <dt className="font-semibold text-ink-muted">{rowLabel}</dt>
              <dd>{rowValue}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Button to={`/session/${rolePlay.id}`} variant="primary" size="large" icon={Play} className="w-full">
        Start session with {student.name}
      </Button>
      <div className="grid w-full gap-3 sm:grid-cols-2">
        <Button icon={Pencil} onClick={editScript}>
          Edit script
        </Button>
        <Button to="/students" icon={Users}>
          Back to students
        </Button>
      </div>
    </div>
  );
}
