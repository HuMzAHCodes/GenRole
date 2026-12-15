// One confirmation message. Shown and hidden by ToastProvider.
import { CircleCheck } from "lucide-react";

export default function Toast({ message }) {
  return (
    <div
      role="status"
      className="soft-fade-in flex items-center gap-3 rounded-lg bg-primary-hover px-5 py-3 text-base font-medium text-on-primary"
    >
      <CircleCheck aria-hidden="true" className="size-5" />
      {message}
    </div>
  );
}
