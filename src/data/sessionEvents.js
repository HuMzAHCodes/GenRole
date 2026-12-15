// Helpers that turn a recorded session into the plain-language session report (FR5, W14).
// A session stores events such as breaks, pauses and sound or motion changes, each with the
// scene it happened in and the time since the session started.
import { MOTION_OPTIONS, SOUND_OPTIONS, findOptionLabel } from "./comfortOptions";
import { findCheckInLabel } from "./checkInOptions";

export const EVENT_TYPES = {
  BREAK: "break",
  PAUSE: "pause",
  SOUND_ON: "sound-on",
  SOUND_OFF: "sound-off",
  MOTION_ON: "motion-on",
  MOTION_OFF: "motion-off",
  HINT: "hint",
  ENDED_EARLY: "ended-early",
};

// 134000 ms -> "2:14"
export function formatElapsedTime(elapsedMs) {
  const totalSeconds = Math.max(0, Math.round(elapsedMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function formatDuration(durationMs) {
  const minutes = Math.round(durationMs / 60000);
  return minutes < 1 ? "< 1 min" : `${minutes} min`;
}

export function formatSessionDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function describeRestEnding(event) {
  if (event.endedWith === "keep-sound-off") return `, back after ${formatElapsedTime(event.durationMs)} with sound off`;
  if (event.endedWith === "ended") return ", then the session was ended";
  if (event.durationMs !== undefined) return `, back after ${formatElapsedTime(event.durationMs)}`;
  return "";
}

// One plain sentence per event for the "What happened in each scene" list.
export function describeEvent(event) {
  const timeText = formatElapsedTime(event.atMs);
  const settingsText = event.soundWasOn ? " while sound was on" : event.motionWasOn ? " while pictures were moving" : "";
  switch (event.type) {
    case EVENT_TYPES.BREAK:
      return `Break at ${timeText} ("I need a break")${settingsText}${describeRestEnding(event)}`;
    case EVENT_TYPES.PAUSE:
      return `Paused at ${timeText}${settingsText}${describeRestEnding(event)}`;
    case EVENT_TYPES.SOUND_ON:
      return `Sound turned on at ${timeText}`;
    case EVENT_TYPES.SOUND_OFF:
      return `Sound turned off at ${timeText}`;
    case EVENT_TYPES.MOTION_ON:
      return `Moving pictures turned on at ${timeText}`;
    case EVENT_TYPES.MOTION_OFF:
      return `Moving pictures turned off at ${timeText}`;
    case EVENT_TYPES.HINT:
      return `Hint ${event.hintNumber} shown at ${timeText}`;
    case EVENT_TYPES.ENDED_EARLY:
      return `Session ended here at ${timeText}`;
    default:
      return `Event at ${timeText}`;
  }
}

function isRestEvent(event) {
  return event.type === EVENT_TYPES.BREAK || event.type === EVENT_TYPES.PAUSE;
}

// Numbers for the four summary tiles.
export function summarizeSession(session) {
  const breakCount = session.events.filter((event) => event.type === EVENT_TYPES.BREAK).length;
  const pauseCount = session.events.filter((event) => event.type === EVENT_TYPES.PAUSE).length;
  const likedCount = Object.values(session.reactions).filter((reaction) => reaction === "like").length;
  return {
    durationText: formatDuration(session.durationMs),
    breakCount,
    pauseCount,
    likedText: `${likedCount} of ${session.sceneCount}`,
    checkInText: findCheckInLabel(session.checkIn),
  };
}

// Events and the child's reaction for every scene, including scenes where nothing happened.
export function groupEventsByScene(session) {
  return Array.from({ length: session.sceneCount }, (_, sceneIndex) => {
    const sceneNumber = sceneIndex + 1;
    const reaction = session.reactions[sceneNumber] ?? null;
    const sceneEvents = session.events.filter((event) => event.sceneNumber === sceneNumber);
    return {
      sceneNumber,
      reached: sceneNumber <= session.scenesReached,
      hasRestEvent: sceneEvents.some(isRestEvent),
      lines: [...sceneEvents.map(describeEvent), ...(reaction === "like" ? ["Liked"] : []), ...(reaction === "not-for-me" ? ["Marked 'Not for me'"] : [])],
    };
  });
}

// Suggests Comfort Profile changes from what happened (W14 "Suggestion" panel). Only changes
// that differ from the child's current profile are offered, so the button never repeats itself.
export function buildComfortSuggestion(session, currentProfile) {
  const reasons = [];
  const suggestedChanges = {};
  const childName = session.childName;

  const firstSoundRest = session.events.find((event) => isRestEvent(event) && event.soundWasOn);
  const firstSoundOff = session.events.find((event) => event.type === EVENT_TYPES.SOUND_OFF);
  if (firstSoundRest) {
    reasons.push(`${childName} needed a ${firstSoundRest.type === EVENT_TYPES.BREAK ? "break" : "pause"} in Scene ${firstSoundRest.sceneNumber} while sound was on.`);
    suggestedChanges.sound = "off";
  } else if (firstSoundOff) {
    reasons.push(`Sound was turned off in Scene ${firstSoundOff.sceneNumber}.`);
    suggestedChanges.sound = "off";
  }

  const firstMotionRest = session.events.find((event) => isRestEvent(event) && event.motionWasOn);
  const firstMotionOff = session.events.find((event) => event.type === EVENT_TYPES.MOTION_OFF);
  if (firstMotionRest) {
    reasons.push(`${childName} needed a ${firstMotionRest.type === EVENT_TYPES.BREAK ? "break" : "pause"} in Scene ${firstMotionRest.sceneNumber} while pictures were moving.`);
    suggestedChanges.motion = "still";
  } else if (firstMotionOff) {
    reasons.push(`Moving pictures were turned off in Scene ${firstMotionOff.sceneNumber}.`);
    suggestedChanges.motion = "still";
  }

  const pendingChanges = Object.fromEntries(Object.entries(suggestedChanges).filter(([settingName, value]) => currentProfile[settingName] !== value));
  const changeLabels = Object.entries(pendingChanges).map(([settingName, value]) =>
    settingName === "sound" ? `Sound: ${findOptionLabel(SOUND_OPTIONS, value)}` : `Motion: ${findOptionLabel(MOTION_OPTIONS, value)}`,
  );
  return { reasons, suggestedChanges, pendingChanges, changeLabels };
}
