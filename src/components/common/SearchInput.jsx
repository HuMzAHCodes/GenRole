// Text box with a search icon. The visible label stays for screen readers (recognition over recall).
import { Search } from "lucide-react";

export default function SearchInput({ label, value, onChange, placeholder, className = "" }) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">{label}</span>
      <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-muted" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-12 w-full rounded-lg border-2 border-control-border bg-surface pr-4 pl-12 text-base text-ink placeholder:text-ink-muted"
      />
    </label>
  );
}
