// One scene of the script as an expandable card (inline editing pattern, FR8).
// Opening a card also shows that scene in the child-view preview.
import { ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import ScriptLine from "./ScriptLine";

export default function SceneCard({ scene, characters, isExpanded, onToggle, onLineChange, onOpenEditChange }) {
  const panelId = `scene-panel-${scene.id}`;
  const ToggleIcon = isExpanded ? ChevronUp : ChevronDown;

  return (
    <section className={`rounded-xl border-2 bg-surface ${isExpanded ? "border-primary" : "border-control-border"}`}>
      <h3>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-14 w-full items-center gap-4 px-5 text-left"
        >
          <span className="text-base font-bold">Scene {scene.number}</span>
          <span className="flex-1 text-base text-ink-muted">{scene.title}</span>
          <ToggleIcon aria-hidden="true" className="size-5" />
        </button>
      </h3>
      {isExpanded && (
        <div id={panelId} className="px-5 pb-4">
          <ul>
            {scene.lines.map((line) => (
              <ScriptLine
                key={line.id}
                line={line}
                speakerName={line.speaker === "child" ? characters.child : characters.other}
                isChildLine={line.speaker === "child"}
                onSaveEdit={(newText) => onLineChange(line.id, "edit", newText)}
                onRegenerate={() => onLineChange(line.id, "regenerate")}
                onUndo={() => onLineChange(line.id, "undo")}
                onOpenEditChange={(openText) => onOpenEditChange(line.id, openText)}
              />
            ))}
          </ul>
          <p className="mt-2 flex items-start gap-2 rounded-lg bg-page px-3 py-2 text-sm text-ink-muted">
            <Lightbulb aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              <span className="font-semibold">Tip for the teacher:</span> {scene.tip}
            </span>
          </p>
        </div>
      )}
    </section>
  );
}
