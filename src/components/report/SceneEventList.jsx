// "What happened in each scene" (W14, FR5): every scene in order with its events, so the
// teacher can find the scene where the child needed a break. Scenes with a break or pause are
// outlined and labelled, not shown by colour alone (UR6).
import { groupEventsByScene } from "../../data/sessionEvents";

export default function SceneEventList({ session }) {
  const sceneRows = groupEventsByScene(session);
  return (
    <section aria-labelledby="scene-events-title">
      <h2 id="scene-events-title" className="mb-2 text-lg font-bold">
        What happened in each scene
      </h2>
      <ol className="flex flex-col gap-2">
        {sceneRows.map((sceneRow) => (
          <li
            key={sceneRow.sceneNumber}
            className={`grid grid-cols-[96px_1fr] gap-3 rounded-lg border-2 bg-surface px-4 py-3 ${
              sceneRow.hasRestEvent ? "border-primary" : "border-divider"
            }`}
          >
            <div>
              <p className="font-bold">Scene {sceneRow.sceneNumber}</p>
              {sceneRow.hasRestEvent && <p className="text-sm font-semibold text-primary">Needed a rest</p>}
            </div>
            <ul className="flex flex-col gap-1">
              {!sceneRow.reached && <li className="text-ink-muted">Not reached</li>}
              {sceneRow.reached && sceneRow.lines.length === 0 && <li className="text-ink-muted">No events</li>}
              {sceneRow.lines.map((lineText) => (
                <li key={lineText}>{lineText}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
