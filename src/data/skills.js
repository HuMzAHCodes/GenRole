// Social skills grouped into the six categories GenRole uses (Li et al., 2026, Sec. 3.2):
// Social Rules, Basic Communication, Social Emotion, Problem Solving, Social Conversation, Friendship Building.

export const SKILL_GROUPS = [
  {
    id: "basic-communication",
    label: "Basic Communication",
    skills: [
      { id: "greet-others", label: "Greet others" },
      { id: "ask-for-help", label: "Ask for help" },
      { id: "express-requests", label: "Express own requests and needs" },
      { id: "say-no-politely", label: "Say no politely" },
      { id: "answer-name", label: "Answer when called by name" },
    ],
  },
  {
    id: "social-conversation",
    label: "Social Conversation",
    skills: [
      { id: "take-turns-talking", label: "Take turns in a conversation" },
      { id: "answer-questions", label: "Answer simple questions" },
      { id: "ask-a-question", label: "Ask someone a question" },
      { id: "stay-on-topic", label: "Stay on the topic" },
      { id: "end-a-conversation", label: "End a conversation politely" },
    ],
  },
  {
    id: "social-emotion",
    label: "Social Emotion",
    skills: [
      { id: "recognise-feelings", label: "Recognise feelings" },
      { id: "name-own-feelings", label: "Say how I feel" },
      { id: "comfort-a-friend", label: "Comfort a friend" },
      { id: "calm-down", label: "Ask for a calm-down break" },
      { id: "accept-losing", label: "Accept losing a game" },
    ],
  },
  {
    id: "social-rules",
    label: "Social Rules",
    skills: [
      { id: "wait-in-line", label: "Wait in line" },
      { id: "use-quiet-voice", label: "Use a quiet voice indoors" },
      { id: "personal-space", label: "Keep personal space" },
      { id: "follow-instructions", label: "Follow simple instructions" },
      { id: "say-thank-you", label: "Say please and thank you" },
    ],
  },
  {
    id: "problem-solving",
    label: "Problem Solving",
    skills: [
      { id: "something-is-wrong", label: "Tell an adult something is wrong" },
      { id: "lost-item", label: "Ask for a lost item" },
      { id: "share-materials", label: "Share materials" },
      { id: "choose-between-two", label: "Choose between two options" },
      { id: "fix-a-mistake", label: "Fix a mistake and try again" },
    ],
  },
  {
    id: "friendship-building",
    label: "Friendship Building",
    skills: [
      { id: "join-a-game", label: "Ask to join a game" },
      { id: "invite-a-friend", label: "Invite a friend to play" },
      { id: "share-toys", label: "Share toys" },
      { id: "give-a-compliment", label: "Give a compliment" },
      { id: "say-sorry", label: "Say sorry" },
    ],
  },
];

export const CUSTOM_SKILL_GROUP_ID = "custom";

export function findSkill(skillId) {
  for (const skillGroup of SKILL_GROUPS) {
    const matchingSkill = skillGroup.skills.find((skill) => skill.id === skillId);
    if (matchingSkill) return { ...matchingSkill, groupId: skillGroup.id, groupLabel: skillGroup.label };
  }
  return null;
}
