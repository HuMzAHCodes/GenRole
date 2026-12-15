// Provides the app's data and actions to every screen, and keeps it saved in the browser.
import { useEffect, useMemo, useReducer } from "react";
import { AppStateContext } from "./contexts";
import { ACTIONS, appReducer, createInitialState, upgradeSavedState } from "./appReducer";
import { clearSavedState, loadSavedState, saveState } from "./storage";

function loadStartingState() {
  const savedState = loadSavedState();
  return savedState ? upgradeSavedState(savedState) : createInitialState();
}

export function AppStateProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, undefined, loadStartingState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const actions = useMemo(
    () => ({
      updateComfortProfile: (studentId, comfortProfile) =>
        dispatch({ type: ACTIONS.UPDATE_COMFORT_PROFILE, studentId, comfortProfile }),
      addStudent: ({ name, age, goal }) => dispatch({ type: ACTIONS.ADD_STUDENT, name, age, goal }),
      saveRolePlay: (rolePlay) => dispatch({ type: ACTIONS.SAVE_ROLE_PLAY, rolePlay }),
      saveSession: (session) => dispatch({ type: ACTIONS.SAVE_SESSION, session }),
      resetDemoData: () => {
        clearSavedState();
        dispatch({ type: ACTIONS.RESET_DEMO_DATA });
      },
    }),
    [],
  );

  const contextValue = useMemo(() => ({ state, actions }), [state, actions]);
  return <AppStateContext.Provider value={contextValue}>{children}</AppStateContext.Provider>;
}
