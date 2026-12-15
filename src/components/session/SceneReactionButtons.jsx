// Like / Not for me for the current scene (FR4). Tapping the chosen one again clears it.
import { ThumbsDown, ThumbsUp } from "lucide-react";

function ReactionButton({ label, Icon, isChosen, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={isChosen}
      onClick={onClick}
      className={`inline-flex min-h-12 min-w-28 items-center justify-center gap-2 rounded-lg border-2 px-4 font-semibold ${
        isChosen ? "border-primary bg-primary text-on-primary" : "border-control-border bg-surface hover:bg-primary-soft"
      }`}
    >
      <Icon aria-hidden="true" className="size-5" />
      {label}
    </button>
  );
}

export default function SceneReactionButtons({ reaction, onToggle }) {
  return (
    <div role="group" aria-label="How was this scene?" className="flex flex-wrap gap-2">
      <ReactionButton label="Like" Icon={ThumbsUp} isChosen={reaction === "like"} onClick={() => onToggle("like")} />
      <ReactionButton label="Not for me" Icon={ThumbsDown} isChosen={reaction === "not-for-me"} onClick={() => onToggle("not-for-me")} />
    </div>
  );
}
