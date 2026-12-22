// Comfort Profile panel (W02, FR1): four settings, a calm preset, live preview, Save and Cancel.
// Changes are kept as a draft until Save, so the teacher can undo by cancelling (easy reversal).
import { Wind } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
import Chip from "../common/Chip";
import SegmentedControl from "../common/SegmentedControl";
import ComfortPreview from "./ComfortPreview";
import {
  CALM_PRESET,
  MOTION_OPTIONS,
  SOUND_OPTIONS,
  TEXT_SIZE_OPTIONS,
  VISUAL_STYLE_OPTIONS,
  isCalmPresetActive,
} from "../../data/comfortOptions";

export default function ComfortProfileForm({ childName, draftProfile, onDraftChange, hasUnsavedChanges, onSave, onCancel }) {
  function updateSetting(settingName, settingValue) {
    onDraftChange({ ...draftProfile, [settingName]: settingValue });
  }

  return (
    <Card as="section" aria-labelledby="comfort-profile-heading">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id="comfort-profile-heading" className="text-2xl font-bold">
            Comfort Profile
          </h2>
          <p className="text-ink-muted">These settings apply to every role play for {childName}.</p>
        </div>
        <div className="flex items-center gap-3">
          {isCalmPresetActive(draftProfile) && <Chip tone="primary">Calm preset on</Chip>}
          <Button icon={Wind} onClick={() => onDraftChange({ ...draftProfile, ...CALM_PRESET })}>
            Apply calm preset
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
        <div className="flex flex-col gap-6">
          <SegmentedControl
            label="Sound"
            description="Voices and background sounds in the role play."
            options={SOUND_OPTIONS}
            value={draftProfile.sound}
            onChange={(value) => updateSetting("sound", value)}
          />
          <SegmentedControl
            label="Motion"
            description="Moving scenes and animated characters."
            options={MOTION_OPTIONS}
            value={draftProfile.motion}
            onChange={(value) => updateSetting("motion", value)}
          />
          <SegmentedControl
            label="Visual style"
            description="How scene pictures and characters are drawn."
            options={VISUAL_STYLE_OPTIONS}
            value={draftProfile.visualStyle}
            onChange={(value) => updateSetting("visualStyle", value)}
          />
          <SegmentedControl
            label="Text size"
            description="Size of the speech bubbles the child reads."
            options={TEXT_SIZE_OPTIONS}
            value={draftProfile.textSize}
            onChange={(value) => updateSetting("textSize", value)}
          />
          <p className="text-sm text-ink-muted">Calm preset means sound off and no movement. Nothing plays until someone turns it on.</p>
        </div>
        <ComfortPreview comfortProfile={draftProfile} childName={childName} />
      </div>

      {/* While there are unsaved changes the save bar stays at the bottom of the window, so the
          message and Save are in view next to the setting just changed (v2, finding F05). */}
      <div
        className={`mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-divider pt-5 ${
          hasUnsavedChanges ? "sticky bottom-0 z-10 -mx-6 -mb-6 rounded-b-xl bg-surface px-6 pb-5 shadow-[0_-6px_12px_-8px_rgb(0_0_0/0.25)]" : ""
        }`}
      >
        {hasUnsavedChanges && (
          <p role="status" className="mr-auto font-semibold text-turn-ink">
            You have unsaved changes.
          </p>
        )}
        <Button onClick={onCancel}>{hasUnsavedChanges ? "Discard changes" : "Back to students"}</Button>
        <Button variant="primary" onClick={onSave} className="min-w-32">
          Save
        </Button>
      </div>
    </Card>
  );
}
