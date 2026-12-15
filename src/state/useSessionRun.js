// Hook for reading the live child session from any session screen.
import { useContext } from "react";
import { SessionRunContext } from "./contexts";

export function useSessionRun() {
  const contextValue = useContext(SessionRunContext);
  if (!contextValue) {
    throw new Error("useSessionRun must be used inside SessionRunProvider");
  }
  return contextValue;
}
