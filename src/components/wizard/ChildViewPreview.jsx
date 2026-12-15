// Shows a scene the way the child will see it, using the child's Comfort Profile (style, text size).
import SceneArt from "../art/SceneArt";
import { SPEECH_TEXT_SIZE_PX, TEXT_SIZE_OPTIONS, VISUAL_STYLE_OPTIONS, findOptionLabel } from "../../data/comfortOptions";

// The preview panel is small, so speech text is shown at 70% of its real size.
const PREVIEW_SCALE = 0.7;

export default function ChildViewPreview({ scene, characters, comfortProfile }) {
  const firstOtherLine = scene.lines.find((line) => line.speaker === "other");
  const firstChildLine = scene.lines.find((line) => line.speaker === "child");
  const speechFontSize = `${Math.round(SPEECH_TEXT_SIZE_PX[comfortProfile.textSize] * PREVIEW_SCALE)}px`;

  return (
    <aside aria-label="Preview of the child's view" className="self-start rounded-xl border border-divider bg-page p-4">
      <h2 className="text-lg font-bold">Preview (child view)</h2>
      <p className="mb-3 text-sm text-ink-muted">
        Scene {scene.number}. Uses {characters.child}'s settings: {findOptionLabel(VISUAL_STYLE_OPTIONS, comfortProfile.visualStyle)},{" "}
        {findOptionLabel(TEXT_SIZE_OPTIONS, comfortProfile.textSize).toLowerCase()} text.
      </p>
      <SceneArt
        setting={scene.setting}
        visualStyle={comfortProfile.visualStyle}
        motion="still"
        description={`Scene ${scene.number}: ${scene.title}`}
      />
      <div className="mt-3 flex flex-col gap-2">
        {firstOtherLine && (
          <div className="max-w-[85%] self-start">
            <p className="text-xs font-bold text-ink-muted">{characters.other}</p>
            <p className="rounded-lg border-2 border-control-border bg-surface px-3 py-1 leading-snug" style={{ fontSize: speechFontSize }}>
              {firstOtherLine.text}
            </p>
          </div>
        )}
        {firstChildLine && (
          <div className="max-w-[85%] self-end text-right">
            <p className="text-xs font-bold text-turn-ink">{characters.child}</p>
            <p className="rounded-lg border-2 border-primary bg-surface px-3 py-1 text-left leading-snug" style={{ fontSize: speechFontSize }}>
              {firstChildLine.text}
            </p>
          </div>
        )}
      </div>
      <p className="mt-2 text-xs text-ink-muted">Speech is shown smaller here than in the real session. The Comfort Bar appears below the scene in the session.</p>
    </aside>
  );
}
