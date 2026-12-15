// Short confirmation messages ("Comfort Profile saved") shown at the top right (feedback, closure).
import { useCallback, useMemo, useRef, useState } from "react";
import { ToastContext } from "./contexts";
import Toast from "../components/common/Toast";

const TOAST_VISIBLE_MS = 3500;

export function ToastProvider({ children }) {
  const [currentToast, setCurrentToast] = useState(null);
  const hideTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    window.clearTimeout(hideTimerRef.current);
    setCurrentToast({ message, key: Date.now() });
    hideTimerRef.current = window.setTimeout(() => setCurrentToast(null), TOAST_VISIBLE_MS);
  }, []);

  const contextValue = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      {/* Live region so screen readers announce the message too. */}
      <div aria-live="polite" className="pointer-events-none fixed top-20 right-6 z-50">
        {currentToast && <Toast key={currentToast.key} message={currentToast.message} />}
      </div>
    </ToastContext.Provider>
  );
}
