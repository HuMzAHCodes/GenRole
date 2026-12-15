// The reward picture (W13, UR2): a calm sticker in the theme colours, with no flashing.
// The reward's name from the role play is written under the picture.
export default function RewardSticker({ rewardLabel }) {
  return (
    <figure className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 200 200" role="img" aria-label={`Reward: ${rewardLabel}`} className="size-56">
        <circle cx="100" cy="100" r="92" fill="var(--color-primary-soft)" stroke="var(--color-primary)" strokeWidth="6" />
        <circle cx="100" cy="100" r="74" fill="var(--color-surface)" stroke="var(--color-control-border)" strokeWidth="2" strokeDasharray="6 6" />
        <path
          d="M100 42 L116 80 L157 83 L126 109 L136 149 L100 127 L64 149 L74 109 L43 83 L84 80 Z"
          fill="var(--color-turn)"
          stroke="var(--color-turn-ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <figcaption className="rounded-full border border-divider bg-surface px-4 py-1 text-lg font-semibold">{rewardLabel}</figcaption>
    </figure>
  );
}
