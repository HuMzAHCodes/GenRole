// Reminds the teacher which Comfort Profile the generated content will use (wizard step 2).
import { Settings2 } from "lucide-react";
import Button from "../common/Button";
import {
  MOTION_OPTIONS,
  SOUND_OPTIONS,
  TEXT_SIZE_OPTIONS,
  VISUAL_STYLE_OPTIONS,
  findOptionLabel,
} from "../../data/comfortOptions";

export default function ComfortSummaryPanel({ student }) {
  if (!student) {
    return (
      <aside className="self-start rounded-xl border border-divider bg-primary-soft p-5 text-primary-soft-ink">
        Choose a child in step 1 to see their comfort settings here.
      </aside>
    );
  }
  const profile = student.comfortProfile;
  return (
    <aside aria-label={`${student.name}'s comfort settings`} className="self-start rounded-xl border border-divider bg-primary-soft p-5 text-primary-soft-ink">
      <h2 className="mb-3 text-lg font-bold">{student.name}'s settings will be used</h2>
      <dl className="mb-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="font-semibold">Visual style</dt>
        <dd>{findOptionLabel(VISUAL_STYLE_OPTIONS, profile.visualStyle)}</dd>
        <dt className="font-semibold">Sound</dt>
        <dd>{findOptionLabel(SOUND_OPTIONS, profile.sound)}</dd>
        <dt className="font-semibold">Motion</dt>
        <dd>{findOptionLabel(MOTION_OPTIONS, profile.motion)}</dd>
        <dt className="font-semibold">Text size</dt>
        <dd>{findOptionLabel(TEXT_SIZE_OPTIONS, profile.textSize)}</dd>
      </dl>
      <Button to={`/students/${student.id}`} icon={Settings2}>
        Change Comfort Profile
      </Button>
      <p className="mt-2 text-sm">Your answers here are kept while you are away.</p>
    </aside>
  );
}
