// The four practice modes from GenRole, in the easy-to-hard order the paper's teachers found
// logical (F6). Descriptions use plain words (UR6).

export const SESSION_MODES = [
  {
    id: "echo",
    label: "Echo",
    description: "Teacher reads, child listens and repeats",
    turnCue: "Your turn: say it after your teacher",
  },
  {
    id: "dialogue",
    label: "Dialogue",
    description: "Read the lines together, take turns",
    turnCue: "Your turn",
  },
  {
    id: "character",
    label: "Character",
    description: "Pictures and characters, no script",
    turnCue: "Your turn: what would you say?",
  },
  {
    id: "exploration",
    label: "Exploration",
    description: "Only the place. Make up what to say",
    turnCue: "Your turn: what could you say here?",
  },
];

export function findSessionMode(modeId) {
  return SESSION_MODES.find((mode) => mode.id === modeId) ?? SESSION_MODES[0];
}

// Modes this child has finished at least once (a completed session, not one ended early).
export function findCompletedModeIds(childSessions) {
  return new Set(childSessions.filter((session) => session.completed).map((session) => session.mode));
}

// Recommended next mode: the easiest mode the child has not finished yet.
// When every mode is done, Exploration (the hardest) stays recommended.
export function findRecommendedModeId(completedModeIds) {
  const nextMode = SESSION_MODES.find((mode) => !completedModeIds.has(mode.id));
  return nextMode ? nextMode.id : SESSION_MODES[SESSION_MODES.length - 1].id;
}

// Exploration Mode shows only the place; hints help the child if needed (FR10), one at a time:
// a question to look, then a sentence starter, then an example answer.
export function buildExplorationHints(scene) {
  const firstChildLine = scene.lines.find((line) => line.speaker === "child");
  const exampleAnswer = firstChildLine?.text ?? "Hello.";
  // Short answers get a one-word starter, longer ones two words; trailing punctuation is dropped.
  const answerWords = exampleAnswer.split(" ");
  const starterWords = answerWords.slice(0, answerWords.length > 3 ? 2 : 1).join(" ").replace(/[.,!?]+$/, "");
  return [
    { label: "Look", text: "Look around. What do you see? Who could you talk to here?" },
    { label: "Sentence starter", text: `You could start with: "${starterWords} ..."` },
    { label: "Example answer", text: `"${exampleAnswer}"` },
  ];
}
