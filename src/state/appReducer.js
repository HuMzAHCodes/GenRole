// All changes to the app's data go through this reducer, so state changes are easy to follow.
import { INITIAL_STUDENTS, INITIAL_PAST_ROLE_PLAYS } from "../data/students";
import { DEFAULT_COMFORT_PROFILE } from "../data/comfortOptions";

export function createInitialState() {
  return {
    students: INITIAL_STUDENTS,
    pastRolePlays: INITIAL_PAST_ROLE_PLAYS,
    rolePlays: [],
    sessions: [],
  };
}

export const ACTIONS = {
  UPDATE_COMFORT_PROFILE: "update-comfort-profile",
  ADD_STUDENT: "add-student",
  SAVE_ROLE_PLAY: "save-role-play",
  RESET_DEMO_DATA: "reset-demo-data",
};

function makeStudentId(name, existingStudents) {
  const baseId = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "student";
  let candidateId = baseId;
  let counter = 2;
  while (existingStudents.some((student) => student.id === candidateId)) {
    candidateId = `${baseId}-${counter}`;
    counter += 1;
  }
  return candidateId;
}

export function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.UPDATE_COMFORT_PROFILE:
      return {
        ...state,
        students: state.students.map((student) =>
          student.id === action.studentId ? { ...student, comfortProfile: { ...action.comfortProfile } } : student,
        ),
      };

    case ACTIONS.ADD_STUDENT: {
      const newStudent = {
        id: makeStudentId(action.name, state.students),
        name: action.name.trim(),
        age: action.age,
        goal: action.goal.trim(),
        notes: [],
        comfortProfile: { ...DEFAULT_COMFORT_PROFILE },
      };
      return {
        ...state,
        students: [...state.students, newStudent],
        pastRolePlays: { ...state.pastRolePlays, [newStudent.id]: [] },
      };
    }

    case ACTIONS.SAVE_ROLE_PLAY: {
      // Add a newly approved role play, or replace it if the teacher edited an existing one.
      const alreadySaved = state.rolePlays.some((rolePlay) => rolePlay.id === action.rolePlay.id);
      const savedRolePlay = { ...action.rolePlay, approvedAt: new Date().toISOString() };
      return {
        ...state,
        rolePlays: alreadySaved
          ? state.rolePlays.map((rolePlay) => (rolePlay.id === savedRolePlay.id ? savedRolePlay : rolePlay))
          : [savedRolePlay, ...state.rolePlays],
      };
    }

    case ACTIONS.RESET_DEMO_DATA:
      return createInitialState();

    default:
      return state;
  }
}
