// One spoken line in the role play. The child's lines sit on the right with the warm turn
// colour on their name; the other character's lines sit on the left. Text size follows the
// child's Comfort Profile (UR2: at least 20 px).
export default function SpeechBubble({ speakerName, text, isChild, isCurrentLine, fontSizePx }) {
  return (
    <div className={`max-w-[90%] ${isChild ? "self-end text-right" : "self-start"}`}>
      <p className={`text-sm font-bold ${isChild ? "text-turn-ink" : "text-ink-muted"}`}>{speakerName}</p>
      <p
        className={`rounded-xl border-2 bg-surface px-4 py-2 text-left leading-snug ${
          isChild ? "border-primary" : "border-control-border"
        } ${isCurrentLine ? "" : "opacity-80"}`}
        style={{ fontSize: `${fontSizePx}px` }}
      >
        {text}
      </p>
    </div>
  );
}
