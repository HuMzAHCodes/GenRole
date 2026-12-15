// The live child session (W08-W13): which mode and scene the child is on, the Comfort Bar
// settings, breaks, Like / Not for me and the check-in. Every comfort action is recorded as an
// event so the teacher's session report (W14) can show what happened in each scene (FR5).
// The current time is passed in with each action (`now`), which keeps this reducer pure.
import { EVENT_TYPES } from "../data/sessionEvents";

export const RUN_STATUS = {
  CHOOSING: "choosing",
  PLAYING: "playing",
  CHECK_IN: "check-in",
  FINISHED: "finished",
};

export const RUN_ACTIONS = {
  START: "start",
  NEXT_LINE: "next-line",
  NEXT_SCENE: "next-scene",
  SET_SOUND: "set-sound",
  SET_MOTION: "set-motion",
  START_REST: "start-rest",
  END_REST: "end-rest",
  TOGGLE_REACTION: "toggle-reaction",
  SHOW_HINT: "show-hint",
  GO_TO_CHECK_IN: "go-to-check-in",
  SET_CHECK_IN: "set-check-in",
  END_EARLY: "end-early",
};

// Before a mode is chosen the session uses the child's Comfort Profile (calm preset by default).
export function createSessionRun(rolePlay, comfortProfile) {
  return {
    rolePlayId: rolePlay.id,
    studentId: rolePlay.studentId,
    sessionId: null,
    status: RUN_STATUS.CHOOSING,
    mode: null,
    startedAtMs: null,
    finishedAtMs: null,
    sceneIndex: 0,
    lineIndex: 0,
    scenesReached: 0,
    sound: comfortProfile.sound,
    motion: comfortProfile.motion,
    startSettings: { sound: comfortProfile.sound, motion: comfortProfile.motion },
    rest: null,
    reactions: {},
    hintsShown: {},
    events: [],
    checkIn: null,
    completed: false,
  };
}

function addEvent(run, eventType, now, extraDetails = {}) {
  const newEvent = {
    id: `${eventType}-${run.events.length + 1}`,
    type: eventType,
    sceneNumber: run.sceneIndex + 1,
    atMs: now - run.startedAtMs,
    ...extraDetails,
  };
  return { ...run, events: [...run.events, newEvent] };
}

// Closes an open pause or break: records how long it lasted and how it ended.
function closeRest(run, endedWith, now) {
  if (!run.rest) return run;
  const closedEvents = run.events.map((event) =>
    event.id === run.rest.eventId ? { ...event, durationMs: now - run.rest.startedAtMs, endedWith } : event,
  );
  return { ...run, events: closedEvents, rest: null };
}

export function sessionRunReducer(run, action) {
  switch (action.type) {
    case RUN_ACTIONS.START:
      return {
        ...run,
        sessionId: `session-${action.now}`,
        status: RUN_STATUS.PLAYING,
        mode: action.mode,
        startedAtMs: action.now,
        finishedAtMs: null,
        sceneIndex: 0,
        lineIndex: 0,
        scenesReached: 1,
        startSettings: { sound: run.sound, motion: run.motion },
        rest: null,
        reactions: {},
        hintsShown: {},
        events: [],
        checkIn: null,
        completed: false,
      };

    case RUN_ACTIONS.NEXT_LINE:
      return { ...run, lineIndex: run.lineIndex + 1 };

    case RUN_ACTIONS.NEXT_SCENE: {
      const nextSceneIndex = run.sceneIndex + 1;
      return { ...run, sceneIndex: nextSceneIndex, lineIndex: 0, scenesReached: Math.max(run.scenesReached, nextSceneIndex + 1) };
    }

    case RUN_ACTIONS.SET_SOUND: {
      // Before the session starts this only changes the setting; during play it is also recorded.
      const updatedRun = { ...run, sound: action.level };
      if (run.status !== RUN_STATUS.PLAYING) return updatedRun;
      return addEvent(updatedRun, action.level === "off" ? EVENT_TYPES.SOUND_OFF : EVENT_TYPES.SOUND_ON, action.now);
    }

    case RUN_ACTIONS.SET_MOTION: {
      const updatedRun = { ...run, motion: action.level };
      if (run.status !== RUN_STATUS.PLAYING) return updatedRun;
      return addEvent(updatedRun, action.level === "still" ? EVENT_TYPES.MOTION_OFF : EVENT_TYPES.MOTION_ON, action.now);
    }

    case RUN_ACTIONS.START_REST: {
      if (run.rest) return run;
      const runWithEvent = addEvent(run, action.restType, action.now, {
        soundWasOn: run.sound !== "off",
        motionWasOn: run.motion !== "still",
      });
      const restEvent = runWithEvent.events[runWithEvent.events.length - 1];
      return { ...runWithEvent, rest: { type: action.restType, eventId: restEvent.id, startedAtMs: action.now } };
    }

    case RUN_ACTIONS.END_REST: {
      const closedRun = closeRest(run, action.endedWith, action.now);
      return action.endedWith === "keep-sound-off" ? { ...closedRun, sound: "off" } : closedRun;
    }

    case RUN_ACTIONS.TOGGLE_REACTION: {
      // Tapping the chosen reaction again clears it.
      const sceneNumber = run.sceneIndex + 1;
      const updatedReactions = { ...run.reactions };
      if (updatedReactions[sceneNumber] === action.reaction) {
        delete updatedReactions[sceneNumber];
      } else {
        updatedReactions[sceneNumber] = action.reaction;
      }
      return { ...run, reactions: updatedReactions };
    }

    case RUN_ACTIONS.SHOW_HINT: {
      const shownCount = (run.hintsShown[run.sceneIndex] ?? 0) + 1;
      const updatedRun = { ...run, hintsShown: { ...run.hintsShown, [run.sceneIndex]: shownCount } };
      return addEvent(updatedRun, EVENT_TYPES.HINT, action.now, { hintNumber: shownCount });
    }

    case RUN_ACTIONS.GO_TO_CHECK_IN:
      return { ...closeRest(run, "ready", action.now), status: RUN_STATUS.CHECK_IN, finishedAtMs: action.now, completed: true };

    case RUN_ACTIONS.SET_CHECK_IN:
      return { ...run, checkIn: action.checkIn, status: RUN_STATUS.FINISHED };

    case RUN_ACTIONS.END_EARLY: {
      const closedRun = closeRest(run, "ended", action.now);
      return { ...addEvent(closedRun, EVENT_TYPES.ENDED_EARLY, action.now), status: RUN_STATUS.FINISHED, finishedAtMs: action.now, completed: false };
    }

    default:
      return run;
  }
}

// The record kept in Reports once the session is finished or ended early.
export function buildSessionRecord(run, rolePlay, student) {
  return {
    id: run.sessionId,
    rolePlayId: rolePlay.id,
    studentId: student.id,
    childName: student.name,
    rolePlayTitle: rolePlay.title,
    setting: rolePlay.setting,
    mode: run.mode,
    sceneCount: rolePlay.scenes.length,
    scenesReached: run.scenesReached,
    startedAt: new Date(run.startedAtMs).toISOString(),
    durationMs: (run.finishedAtMs ?? run.startedAtMs) - run.startedAtMs,
    completed: run.completed,
    startSettings: run.startSettings,
    events: run.events,
    reactions: run.reactions,
    checkIn: run.checkIn,
  };
}
