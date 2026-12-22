// The Comfort Bar (FR2, UR1, UR3): always visible at the bottom of every role-play screen.
// Pause, Sound and Motion are one tap each; "I need a break" is the largest control.
// Toggles use aria-pressed and always show their state in words, not only by colour (UR6).
// The words are the Comfort Profile's own (Off / Low / Normal, Still / Gentle / Full), so the
// teacher sees the same setting here as on the profile and the mode picker (v2, finding F04).
import { CircleSlash, Hand, Pause, Volume2, VolumeX, Wind } from "lucide-react";

function ComfortToggle({ label, stateText, Icon, isPressed, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={isPressed}
      aria-label={`${label}: ${stateText}`}
      onClick={onClick}
      className={`flex min-h-16 min-w-20 flex-col items-center justify-center gap-1 rounded-lg border-2 px-3 py-1 font-semibold ${
        isPressed ? "border-primary bg-primary-soft text-primary-soft-ink" : "border-control-border bg-surface hover:bg-primary-soft"
      }`}
    >
      <Icon aria-hidden="true" className="size-7" />
      <span className="text-sm">
        {label}: {stateText}
      </span>
    </button>
  );
}

export default function ComfortBar({ isSoundOn, isMotionOn, soundLabel, motionLabel, onPause, onToggleSound, onToggleMotion, onBreak, nextAction }) {
  return (
    <section aria-label="Comfort Bar" className="sticky bottom-0 z-10 border-t border-divider bg-surface px-4 py-3">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onPause}
          className="flex min-h-16 min-w-16 flex-col items-center justify-center gap-1 rounded-lg border-2 border-control-border bg-surface px-3 font-semibold hover:bg-primary-soft"
        >
          <Pause aria-hidden="true" className="size-7" />
          <span className="text-sm">Pause</span>
        </button>
        <ComfortToggle label="Sound" stateText={soundLabel} Icon={isSoundOn ? Volume2 : VolumeX} isPressed={isSoundOn} onClick={onToggleSound} />
        <ComfortToggle label="Motion" stateText={motionLabel} Icon={isMotionOn ? Wind : CircleSlash} isPressed={isMotionOn} onClick={onToggleMotion} />
        <button
          type="button"
          onClick={onBreak}
          className="inline-flex min-h-16 min-w-64 flex-1 items-center justify-center gap-3 rounded-lg border-2 border-primary bg-primary px-6 text-xl font-bold text-on-primary hover:bg-primary-hover sm:flex-none"
        >
          <Hand aria-hidden="true" className="size-7" />I need a break
        </button>
        <div className="ml-auto">{nextAction}</div>
      </div>
    </section>
  );
}
