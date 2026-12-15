// An unedited paper screenshot with numbered markers drawn on top by the page (not on the image),
// so the original figure stays unchanged as its licence requires (CC BY-NC-ND 4.0).
// The markers repeat the numbers of the list under the image and are hidden from screen readers.
export default function MarkedImage({ image, alt, markers }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-divider bg-page">
      <img src={image} alt={alt} className="block w-full" />
      {markers.map((marker, markerIndex) => (
        <span
          key={marker.text}
          aria-hidden="true"
          className="absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-surface bg-primary text-sm font-bold text-on-primary shadow"
          style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
        >
          {markerIndex + 1}
        </span>
      ))}
    </div>
  );
}
