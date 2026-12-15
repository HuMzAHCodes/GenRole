// Hooks for reading the app's data and actions from any screen.
import { useContext } from "react";
import { AppStateContext } from "./contexts";

export function useAppState() {
  const contextValue = useContext(AppStateContext);
  if (!contextValue) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }
  return contextValue;
}

export function useStudent(studentId) {
  const { state } = useAppState();
  return state.students.find((student) => student.id === studentId) ?? null;
}

export function useRolePlay(rolePlayId) {
  const { state } = useAppState();
  return state.rolePlays.find((rolePlay) => rolePlay.id === rolePlayId) ?? null;
}
