// A small labelled number at the top of the session report (W14).
export default function SummaryTile({ label, value }) {
  return (
    <div className="rounded-lg border border-control-border bg-surface px-4 py-3">
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="text-2xl font-bold">{value}</dd>
    </div>
  );
}
