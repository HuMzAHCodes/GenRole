// Demo students used by the prototype. All names and details are fictional.
// Ahmed matches the Milestone 1 secondary persona.

export const INITIAL_STUDENTS = [
  {
    id: "ahmed",
    name: "Ahmed",
    age: 10,
    goal: "Express own requests and needs",
    notes: ["Covers his ears at loud sounds.", "Likes trains and real photos of places he knows."],
    comfortProfile: { sound: "off", motion: "still", visualStyle: "real-photo", textSize: "large" },
  },
  {
    id: "sara",
    name: "Sara",
    age: 8,
    goal: "Greet others",
    notes: ["Enjoys bright pictures but tires quickly."],
    comfortProfile: { sound: "low", motion: "gentle", visualStyle: "cartoon", textSize: "normal" },
  },
  {
    id: "bilal",
    name: "Bilal",
    age: 12,
    goal: "Take turns in a conversation",
    notes: ["Reads well; prefers clear, short sentences."],
    comfortProfile: { sound: "normal", motion: "gentle", visualStyle: "realistic-drawing", textSize: "normal" },
  },
  {
    id: "zainab",
    name: "Zainab",
    age: 9,
    goal: "Ask for help",
    notes: ["Distracted by moving pictures."],
    comfortProfile: { sound: "low", motion: "still", visualStyle: "simple-sketch", textSize: "large" },
  },
  {
    id: "omar",
    name: "Omar",
    age: 11,
    goal: "Recognise feelings",
    notes: ["Likes cartoons and animals."],
    comfortProfile: { sound: "off", motion: "still", visualStyle: "cartoon", textSize: "normal" },
  },
];

// Past role plays shown on each profile until real ones are created in the wizard.
export const INITIAL_PAST_ROLE_PLAYS = {
  ahmed: ["Library: asking for a book"],
  sara: ["Classroom: saying good morning"],
  bilal: [],
  zainab: ["Playground: asking a friend for help"],
  omar: [],
};
