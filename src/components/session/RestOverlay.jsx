// Break and pause screen (W11, FR3). Opens on top of the role play from "I need a break" or
// Pause; sound and motion stop while it is open. Built on the native <dialog>, so focus stays
// inside it. Escape works like "I'm ready". When it closes, focus goes back to the button that
// opened it (Pause or "I need a break"), so keyboard users do not lose their place.
import { useEffect, useRef } from "react";
import { Pause } from "lucide-react";
import Button from "../common/Button";

export default function RestOverlay({ restType, sceneNumber, wasSoundOn, onReady, onKeepSoundOff, onEndSession }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const openerElement = document.activeElement;
    const dialogElement = dialogRef.current;
    if (dialogElement && !dialogElement.open) dialogElement.showModal();
    return () => {
      if (dialogElement?.open) dialogElement.close();
      if (openerElement instanceof HTMLElement && openerElement.isConnected) openerElement.focus();
    };
  }, []);

  function handleCancel(cancelEvent) {
    cancelEvent.preventDefault();
    onReady();
  }

  const isBreak = restType === "break";
  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      aria-labelledby="rest-overlay-title"
      aria-describedby="rest-overlay-status"
      className="m-auto w-full max-w-md rounded-2xl border border-control-border bg-surface p-8 text-center text-ink backdrop:bg-ink/50"
    >
      <span className="mx-auto flex size-20 items-center justify-center rounded-full border-2 border-control-border text-primary">
        <Pause aria-hidden="true" className="size-10" />
      </span>
      <h2 id="rest-overlay-title" className="mt-4 text-3xl font-bold">
        {isBreak ? "Break time." : "Paused."}
      </h2>
      <p className="mt-1 text-xl">Ready when you are.</p>
      <p id="rest-overlay-status" className="mt-2 text-sm text-ink-muted">
        {isBreak ? "Break" : "Paused"} at Scene {sceneNumber}. Sound and motion are stopped.
      </p>
      <Button variant="primary" size="large" onClick={onReady} className="mt-6 min-h-16 w-full text-xl" autoFocus>
        I'm ready
      </Button>
      <div className={`mt-3 grid gap-3 ${wasSoundOn ? "grid-cols-2" : "grid-cols-1"}`}>
        {wasSoundOn && <Button onClick={onKeepSoundOff}>Go on with sound off</Button>}
        <Button onClick={onEndSession}>End session</Button>
      </div>
    </dialog>
  );
}
