// Simple line-drawn faces for the feelings check-in (W12). Decorative: the word under each face
// carries the meaning (UR6).
const MOUTH_PATHS = {
  happy: "M30 60 Q48 76 66 60",
  okay: "M32 64 L64 64",
  worried: "M32 68 Q48 58 64 68",
  upset: "M30 72 Q48 54 66 72",
};

export default function FeelingFace({ feeling }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className="size-24">
      <circle cx="48" cy="48" r="44" fill="var(--color-surface)" stroke="var(--color-ink-muted)" strokeWidth="3" />
      <circle cx="34" cy="38" r="4.5" fill="var(--color-ink)" />
      <circle cx="62" cy="38" r="4.5" fill="var(--color-ink)" />
      {feeling === "worried" && <path d="M26 31 L40 26 M70 31 L56 26" stroke="var(--color-ink-muted)" strokeWidth="3" strokeLinecap="round" />}
      <path d={MOUTH_PATHS[feeling]} fill="none" stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
