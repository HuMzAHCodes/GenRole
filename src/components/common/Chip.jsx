// Small read-only label, for example "Calm preset" or "Real photo" on a student card.
export default function Chip({ children, tone = "neutral" }) {
  const toneClasses =
    tone === "primary" ? "bg-primary text-on-primary border-primary" : "bg-primary-soft text-primary-soft-ink border-divider";
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${toneClasses}`}>
      {children}
    </span>
  );
}
