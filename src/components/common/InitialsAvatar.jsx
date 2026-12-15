// Circle with the child's first letter. Used instead of real photos to protect children's privacy.
const SIZE_CLASSES = {
  medium: "size-14 text-2xl",
  large: "size-24 text-4xl",
};

export default function InitialsAvatar({ name, size = "medium" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-control-border bg-primary-soft font-bold text-primary-soft-ink ${SIZE_CLASSES[size]}`}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}
