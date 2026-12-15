// Shared button. Renders a router Link when `to` is given, otherwise a <button>.
// Variants keep one clear primary action per area (Shneiderman: consistency).
import { Link } from "react-router-dom";

const VARIANT_CLASSES = {
  primary: "bg-primary text-on-primary border-primary hover:bg-primary-hover hover:border-primary-hover",
  secondary: "bg-surface text-ink border-control-border hover:bg-primary-soft",
  ghost: "bg-transparent text-primary border-transparent hover:bg-primary-soft",
};

// Every size is at least 44 px tall (UR1).
const SIZE_CLASSES = {
  medium: "min-h-11 px-4 text-base",
  large: "min-h-14 px-6 text-lg",
};

export default function Button({
  variant = "secondary",
  size = "medium",
  to,
  icon: IconComponent,
  className = "",
  children,
  type = "button",
  ...otherProps
}) {
  const sharedClasses = `inline-flex items-center justify-center gap-2 rounded-lg border-2 font-semibold transition-colors ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;
  const content = (
    <>
      {IconComponent && <IconComponent aria-hidden="true" className="size-5 shrink-0" />}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={sharedClasses} {...otherProps}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} className={sharedClasses} {...otherProps}>
      {content}
    </button>
  );
}
