// Accessible modal built on the native <dialog> element: it traps focus, closes with Escape,
// and returns focus to the button that opened it.
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function ModalDialog({ isOpen, title, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialogElement = dialogRef.current;
    if (!dialogElement) return;
    if (isOpen && !dialogElement.open) {
      dialogElement.showModal();
    } else if (!isOpen && dialogElement.open) {
      dialogElement.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="modal-dialog-title"
      className="m-auto w-full max-w-lg rounded-xl border border-control-border bg-surface p-0 text-ink backdrop:bg-ink/40"
    >
      <div className="flex items-center justify-between border-b border-divider px-6 py-4">
        <h2 id="modal-dialog-title" className="text-xl font-bold">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="inline-flex size-11 items-center justify-center rounded-lg text-ink-muted hover:bg-primary-soft"
        >
          <X aria-hidden="true" className="size-6" />
        </button>
      </div>
      <div className="px-6 py-5">{children}</div>
    </dialog>
  );
}
