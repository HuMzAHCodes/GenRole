// GenRole+ logo drawn with theme colours, so it follows any theme change in index.css.
export default function LogoMark({ className = "size-8" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
      <path d="M9 20c0-4 3-7 7-7s7 3 7 7" fill="none" stroke="var(--color-on-primary)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="9" r="3" fill="var(--color-turn)" />
    </svg>
  );
}
