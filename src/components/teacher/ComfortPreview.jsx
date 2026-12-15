// Live preview of how a role-play line will look and behave with the current settings,
// so the teacher sees the effect before saving (visibility of system status).
import { Move, Pause, Volume1, Volume2, VolumeX } from "lucide-react";
import {
  MOTION_OPTIONS,
  SOUND_OPTIONS,
  SPEECH_TEXT_SIZE_PX,
  VISUAL_STYLE_OPTIONS,
  findOptionLabel,
} from "../../data/comfortOptions";

const SOUND_ICONS = { off: VolumeX, low: Volume1, normal: Volume2 };

export default function ComfortPreview({ comfortProfile, childName }) {
  const SoundIcon = SOUND_ICONS[comfortProfile.sound];
  const MotionIcon = comfortProfile.motion === "still" ? Pause : Move;

  return (
    <div className="self-start rounded-xl border border-divider bg-page p-4" aria-label="Preview of these settings">
      <p className="mb-3 text-sm font-bold text-ink-muted uppercase">Preview for {childName}</p>
      <div className="mb-3 rounded-lg border border-control-border bg-surface px-4 py-3" style={{ fontSize: `${SPEECH_TEXT_SIZE_PX[comfortProfile.textSize]}px` }}>
        "Can I have water, please?"
      </div>
      <ul className="flex flex-col gap-2 text-base">
        <li className="flex items-center gap-2">
          <SoundIcon aria-hidden="true" className="size-5 text-primary" />
          Sound: {findOptionLabel(SOUND_OPTIONS, comfortProfile.sound)}
        </li>
        <li className="flex items-center gap-2">
          <MotionIcon aria-hidden="true" className="size-5 text-primary" />
          Motion: {findOptionLabel(MOTION_OPTIONS, comfortProfile.motion)}
        </li>
        <li>Scene pictures: {findOptionLabel(VISUAL_STYLE_OPTIONS, comfortProfile.visualStyle)}</li>
      </ul>
    </div>
  );
}
