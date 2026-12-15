// Hook for showing a short confirmation message from any screen.
import { useContext } from "react";
import { ToastContext } from "./contexts";

export function useToast() {
  const contextValue = useContext(ToastContext);
  if (!contextValue) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return contextValue;
}
