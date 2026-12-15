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

export function useSession(sessionId) {
  const { state } = useAppState();
  return state.sessions.find((session) => session.id === sessionId) ?? null;
}

// A child's sessions, newest first.
export function useStudentSessions(studentId) {
  const { state } = useAppState();
  return state.sessions
    .filter((session) => session.studentId === studentId)
    .sort((firstSession, secondSession) => secondSession.startedAt.localeCompare(firstSession.startedAt));
}
