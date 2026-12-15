// "Scene 2 of 4" with a row of dots, so the child knows how much is left (FR10, U8).
// The dots repeat the words for sighted users and are hidden from screen readers.
export default function SceneCounter({ sceneNumber, sceneCount }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <p className="text-lg font-bold" aria-live="polite">
        Scene {sceneNumber} of {sceneCount}
      </p>
      <div aria-hidden="true" className="flex gap-2">
        {Array.from({ length: sceneCount }, (_, dotIndex) => (
          <span
            key={dotIndex}
            className={`size-3 rounded-full border-2 border-primary ${dotIndex < sceneNumber ? "bg-primary" : "bg-surface"}`}
          />
        ))}
      </div>
    </div>
  );
}
