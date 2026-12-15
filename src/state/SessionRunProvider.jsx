// Runs one child session for one role play. Keeps the live session in sessionStorage so a
// refresh does not lose the child's place, and saves the session to Reports as soon as it is
// finished or ended early.
import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { SessionRunContext } from "./contexts";
import { useAppState } from "./useAppState";
import { RUN_ACTIONS, RUN_STATUS, buildSessionRecord, createSessionRun, sessionRunReducer } from "./sessionRunReducer";

const RUN_STORAGE_KEY = "genrole-plus-session-run-v1";

function loadRun({ rolePlay, comfortProfile }) {
  try {
    const savedText = window.sessionStorage.getItem(RUN_STORAGE_KEY);
    const savedRun = savedText ? JSON.parse(savedText) : null;
    if (savedRun?.rolePlayId === rolePlay.id) return savedRun;
  } catch {
    // A broken saved run is ignored; the session starts fresh.
  }
  return createSessionRun(rolePlay, comfortProfile);
}

export function SessionRunProvider({ rolePlay, student, children }) {
  const comfortProfile = student.comfortProfile;
  const [run, dispatch] = useReducer(sessionRunReducer, { rolePlay, comfortProfile }, loadRun);
  const { actions: appActions } = useAppState();

  useEffect(() => {
    try {
      window.sessionStorage.setItem(RUN_STORAGE_KEY, JSON.stringify(run));
    } catch {
      // Keeping the run is a convenience only.
    }
  }, [run]);

  // Save to Reports when the child reaches the check-in, again with the check-in answer,
  // and when the session is ended early. Saving the same session id replaces the earlier copy.
  const shouldSave = run.sessionId && (run.status === RUN_STATUS.CHECK_IN || run.status === RUN_STATUS.FINISHED);
  useEffect(() => {
    if (shouldSave) appActions.saveSession(buildSessionRecord(run, rolePlay, student));
    // Only a status or check-in change should save; other run changes cannot happen after finishing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldSave, run.status, run.checkIn]);

  // "On" for sound and motion means the child's own level, or the gentlest level if the
  // Comfort Profile has it off.
  const soundOnLevel = comfortProfile.sound === "off" ? "low" : comfortProfile.sound;
  const motionOnLevel = comfortProfile.motion === "still" ? "gentle" : comfortProfile.motion;

  // Called when the session screens are left for good (Finish, or ended early). Only the saved
  // copy is removed: changing the live state here would make the open screen redirect before the
  // app has left the session. The next visit then starts fresh at the mode picker.
  const forgetRun = useCallback(() => {
    try {
      window.sessionStorage.removeItem(RUN_STORAGE_KEY);
    } catch {
      // Nothing to clear.
    }
  }, []);

  // Ending early leaves the session screens at once, so the record is built and saved here
  // straight away instead of waiting for the save effect above.
  const latestRunRef = useRef(run);
  useEffect(() => {
    latestRunRef.current = run;
  }, [run]);
  const endEarlyAndSave = useCallback(() => {
    const endedRun = sessionRunReducer(latestRunRef.current, { type: RUN_ACTIONS.END_EARLY, now: Date.now() });
    if (endedRun.sessionId) appActions.saveSession(buildSessionRecord(endedRun, rolePlay, student));
    forgetRun();
  }, [appActions, rolePlay, student, forgetRun]);

  const runActions = useMemo(
    () => ({
      start: (mode) => dispatch({ type: RUN_ACTIONS.START, mode, now: Date.now() }),
      nextLine: () => dispatch({ type: RUN_ACTIONS.NEXT_LINE }),
      nextScene: () => dispatch({ type: RUN_ACTIONS.NEXT_SCENE }),
      setSoundOn: (isOn) => dispatch({ type: RUN_ACTIONS.SET_SOUND, level: isOn ? soundOnLevel : "off", now: Date.now() }),
      setMotionOn: (isOn) => dispatch({ type: RUN_ACTIONS.SET_MOTION, level: isOn ? motionOnLevel : "still", now: Date.now() }),
      startRest: (restType) => dispatch({ type: RUN_ACTIONS.START_REST, restType, now: Date.now() }),
      endRest: (endedWith) => dispatch({ type: RUN_ACTIONS.END_REST, endedWith, now: Date.now() }),
      toggleReaction: (reaction) => dispatch({ type: RUN_ACTIONS.TOGGLE_REACTION, reaction }),
      showHint: () => dispatch({ type: RUN_ACTIONS.SHOW_HINT, now: Date.now() }),
      goToCheckIn: () => dispatch({ type: RUN_ACTIONS.GO_TO_CHECK_IN, now: Date.now() }),
      setCheckIn: (checkIn) => dispatch({ type: RUN_ACTIONS.SET_CHECK_IN, checkIn }),
      endEarlyAndSave,
      forgetRun,
    }),
    [soundOnLevel, motionOnLevel, endEarlyAndSave, forgetRun],
  );

  const contextValue = useMemo(() => ({ run, runActions, rolePlay, student }), [run, runActions, rolePlay, student]);
  return <SessionRunContext.Provider value={contextValue}>{children}</SessionRunContext.Provider>;
}
