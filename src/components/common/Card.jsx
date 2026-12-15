// White panel with a visible border, used to group related content (screen layout: grouping).
export default function Card({ as: Element = "section", className = "", children, ...otherProps }) {
  return (
    <Element className={`rounded-xl border border-control-border bg-surface p-6 ${className}`} {...otherProps}>
      {children}
    </Element>
  );
}
