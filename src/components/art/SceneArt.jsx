// Scene picture used in the preview and in role play. Follows the child's Comfort Profile:
// visual style (cartoon, realistic drawing, simple sketch, real photo) and motion (still, gentle, full).
// "Real photo" uses public/images/<setting>.jpg; if the photo is missing it falls back to the
// realistic drawing and says so.
import { useState } from "react";
import SceneBackground from "./SceneBackground";
import CharacterFigure from "./CharacterFigure";
import { SCENE_ART_STYLES } from "./sceneArtStyles";
import { SCENE_SETTINGS } from "../../data/settings";

export default function SceneArt({ setting, visualStyle, motion = "still", showCharacters = true, description, className = "" }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const settingLabel = SCENE_SETTINGS[setting]?.label ?? "Room";
  const accessibleDescription = description ?? `${settingLabel} scene`;
  const motionClass = motion === "still" ? "" : `scene-motion-${motion}`;

  if (visualStyle === "real-photo" && !photoFailed) {
    return (
      <div className={`relative overflow-hidden rounded-xl border border-control-border bg-page ${className}`}>
        <img
          src={`/images/${setting}.jpg`}
          alt={accessibleDescription}
          onError={() => setPhotoFailed(true)}
          className="aspect-video w-full object-cover"
        />
      </div>
    );
  }

  const drawingStyleKey = visualStyle === "real-photo" ? "realistic-drawing" : visualStyle;
  const paintStyle = SCENE_ART_STYLES[drawingStyleKey] ?? SCENE_ART_STYLES.cartoon;

  return (
    <div className={`relative overflow-hidden rounded-xl border border-control-border ${className}`}>
      <svg viewBox="0 0 400 225" role="img" aria-label={accessibleDescription} className={`block aspect-video w-full ${motionClass}`}>
        <SceneBackground setting={setting} style={paintStyle} />
        {showCharacters && (
          <>
            <CharacterFigure centerX={110} role="other" style={paintStyle} />
            <CharacterFigure centerX={200} role="child" style={paintStyle} />
          </>
        )}
      </svg>
      {visualStyle === "real-photo" && (
        <p className="absolute bottom-2 left-2 rounded bg-surface px-2 py-1 text-xs text-ink-muted">Photo not added yet, showing a drawing</p>
      )}
    </div>
  );
}
