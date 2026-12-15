// Left side of a comparison: the original GenRole screen from the paper and what is wrong with it.
import MarkedImage from "./MarkedImage";

export default function BeforePanel({ before, severity }) {
  return (
    <section aria-labelledby="before-title" className="flex flex-col gap-3 rounded-xl border border-control-border bg-surface p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="before-title" className="text-lg font-bold">
          Before: GenRole (paper, {before.figure})
        </h2>
        {severity !== null && <span className="text-sm text-ink-muted">Severity {severity} of 4</span>}
      </div>
      <MarkedImage image={before.image} alt={before.alt} markers={before.markers} />
      <ol className="flex flex-col gap-2">
        {before.markers.map((marker, markerIndex) => (
          <li key={marker.text} className="flex gap-3">
            <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary">
              {markerIndex + 1}
            </span>
            <span>{marker.text}</span>
          </li>
        ))}
      </ol>
      <p className="mt-auto text-xs text-ink-muted">Unedited screenshot from Li et al. (2026), {before.figure}, CC BY-NC-ND 4.0. The numbered markers are added by this page.</p>
    </section>
  );
}
