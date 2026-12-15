// Scene picture used in the preview and in role play. Follows the child's Comfort Profile:
// visual style (cartoon, realistic drawing, simple sketch, real photo) and motion (still, gentle, full).
// "Real photo" uses public/images/<setting>.jpg with the two drawn characters standing on top,
// so the child can still see who is talking. If the photo is missing it falls back to the
// realistic drawing; the teacher preview says so, child screens can hide that note.
import { useState } from "react";
import SceneBackground from "./SceneBackground";
import CharacterFigure from "./CharacterFigure";
import { SCENE_ART_STYLES } from "./sceneArtStyles";
import { SCENE_SETTINGS } from "../../data/settings";

// On photos the empty floor is in the middle of the frame, so the characters stand closer together there.
const PHOTO_CHARACTER_POSITIONS = { other: 165, child: 235 };
const DRAWING_CHARACTER_POSITIONS = { other: 110, child: 200 };

function SceneCharacters({ positions, paintStyle, withGroundShadow }) {
  return (
    <>
      {withGroundShadow && (
        <>
          <ellipse cx={positions.other} cy="191" rx="30" ry="5" fill="var(--color-ink)" opacity="0.18" />
          <ellipse cx={positions.child} cy="191" rx="30" ry="5" fill="var(--color-ink)" opacity="0.18" />
        </>
      )}
      <CharacterFigure centerX={positions.other} role="other" style={paintStyle} />
      <CharacterFigure centerX={positions.child} role="child" style={paintStyle} />
    </>
  );
}

export default function SceneArt({
  setting,
  visualStyle,
  motion = "still",
  showCharacters = true,
  showMissingPhotoNote = true,
  description,
  className = "",
}) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const settingLabel = SCENE_SETTINGS[setting]?.label ?? "Room";
  const accessibleDescription = description ?? `${settingLabel} scene`;
  const motionClass = motion === "still" ? "" : `scene-motion-${motion}`;

  // Characters on photos are drawn in the realistic style; it sits most naturally on a photo.
  const drawingStyleKey = visualStyle === "real-photo" ? "realistic-drawing" : visualStyle;
  const paintStyle = SCENE_ART_STYLES[drawingStyleKey] ?? SCENE_ART_STYLES.cartoon;

  if (visualStyle === "real-photo" && !photoFailed) {
    return (
      <div className={`relative overflow-hidden rounded-xl border border-control-border bg-page ${className}`}>
        <img
          src={`/images/${setting}.jpg`}
          alt={accessibleDescription}
          onError={() => setPhotoFailed(true)}
          className="block aspect-video w-full object-cover"
        />
        {showCharacters && (
          <svg viewBox="0 0 400 225" aria-hidden="true" className={`absolute inset-0 h-full w-full ${motionClass}`}>
            <SceneCharacters positions={PHOTO_CHARACTER_POSITIONS} paintStyle={paintStyle} withGroundShadow />
          </svg>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-xl border border-control-border ${className}`}>
      <svg viewBox="0 0 400 225" role="img" aria-label={accessibleDescription} className={`block aspect-video w-full ${motionClass}`}>
        <SceneBackground setting={setting} style={paintStyle} />
        {showCharacters && <SceneCharacters positions={DRAWING_CHARACTER_POSITIONS} paintStyle={paintStyle} withGroundShadow={false} />}
      </svg>
      {visualStyle === "real-photo" && showMissingPhotoNote && (
        <p className="absolute bottom-2 left-2 rounded bg-surface px-2 py-1 text-xs text-ink-muted">Photo not added yet, showing a drawing</p>
      )}
    </div>
  );
}
