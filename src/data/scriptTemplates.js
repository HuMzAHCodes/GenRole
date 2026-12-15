// Prepared scripts that stand in for GPT-4 output (DECISIONS D0.9). Each line has alternatives
// so "Regenerate" can offer a different wording. {other} = first character, {child} = the child,
// {place} = the place the teacher typed.
//
// The first variant of some child lines is deliberately formal, as the paper reports teachers
// often had to simplify generated lines (pilot P16); the teacher can fix it in step 4.

const REQUEST_SCENES = [
  {
    title: "Arriving",
    tip: "Point to the person first. Wait for {child} to look before you start.",
    lines: [
      { speaker: "other", variants: ["Hello {child}! Welcome.", "Hi {child}, come in.", "Good afternoon, {child}."] },
      { speaker: "child", variants: ["Hello.", "Hi.", "Good afternoon."] },
    ],
  },
  {
    title: "Asking for what I need",
    tip: "Wait for {child} to start the sentence. Point to the picture if needed.",
    lines: [
      { speaker: "other", variants: ["What would you like?", "What can I get you?", "What do you need?"] },
      { speaker: "child", variants: ["Might I request a glass of water?", "Can I have water, please?", "Water, please."] },
      { speaker: "other", variants: ["Here you go.", "Of course, here it is.", "Sure, here is your water."] },
    ],
  },
  {
    title: "Saying thank you",
    tip: "Praise {child} for asking clearly.",
    lines: [
      { speaker: "child", variants: ["Thank you.", "Thanks!", "Thank you very much."] },
      { speaker: "other", variants: ["You're welcome!", "No problem.", "Happy to help."] },
    ],
  },
  {
    title: "Asking for one more thing",
    tip: "If {child} is tired, skip this scene or use Echo Mode.",
    lines: [
      { speaker: "child", variants: ["Can I have a napkin, please?", "I need a napkin, please.", "Napkin, please."] },
      { speaker: "other", variants: ["Here is a napkin.", "Sure, take one.", "Of course."] },
      { speaker: "child", variants: ["Thank you.", "Thanks.", "Thank you!"] },
    ],
  },
  {
    title: "Saying goodbye",
    tip: "Model a wave together.",
    lines: [
      { speaker: "child", variants: ["Goodbye.", "Bye!", "See you later."] },
      { speaker: "other", variants: ["Goodbye, {child}!", "Bye, see you soon!", "Have a nice day!"] },
    ],
  },
  {
    title: "Telling someone",
    tip: "Ask {child} who they could tell about it later.",
    lines: [
      { speaker: "other", variants: ["Did you get what you needed?", "Was that easy?", "Do you need anything else?"] },
      { speaker: "child", variants: ["Yes, thank you.", "Yes.", "No, thank you."] },
    ],
  },
];

const GENERAL_SCENES = [
  {
    title: "Getting ready",
    tip: "Show the picture and name the place: {place}.",
    lines: [
      { speaker: "other", variants: ["Hello {child}!", "Hi {child}, how are you?", "Good to see you, {child}."] },
      { speaker: "child", variants: ["Hello.", "Hi.", "I am fine."] },
    ],
  },
  {
    title: "Trying the skill",
    tip: "Give {child} time. Use a hint card if needed.",
    lines: [
      { speaker: "other", variants: ["What would you like to do?", "Shall we try together?", "What can you say here?"] },
      { speaker: "child", variants: ["I would like to try, please.", "Can I try?", "My turn, please."] },
      { speaker: "other", variants: ["Great idea!", "Yes, let's do it.", "Of course you can."] },
    ],
  },
  {
    title: "Practising again",
    tip: "Repeat the key sentence together once more.",
    lines: [
      { speaker: "other", variants: ["Can you say it one more time?", "Let's practise again.", "Show me again, please."] },
      { speaker: "child", variants: ["Can I try, please?", "My turn, please.", "I would like to try."] },
    ],
  },
  {
    title: "Finishing",
    tip: "Praise one specific thing {child} did well.",
    lines: [
      { speaker: "child", variants: ["Thank you.", "Thanks!", "That was fun."] },
      { speaker: "other", variants: ["Well done, {child}!", "Great job!", "You did it!"] },
    ],
  },
  {
    title: "Saying goodbye",
    tip: "Model a wave together.",
    lines: [
      { speaker: "child", variants: ["Goodbye.", "Bye!", "See you later."] },
      { speaker: "other", variants: ["Goodbye, {child}!", "See you soon!", "Have a nice day!"] },
    ],
  },
  {
    title: "Talking about it",
    tip: "Ask {child} how it felt.",
    lines: [
      { speaker: "other", variants: ["How did that feel?", "Did you like that?", "Was that easy?"] },
      { speaker: "child", variants: ["Good.", "I liked it.", "It was okay."] },
    ],
  },
];

// Skills that are about asking for things use the request script; everything else uses the general one.
const REQUEST_SKILL_IDS = ["express-requests", "ask-for-help", "say-thank-you", "lost-item", "calm-down"];

export function chooseScriptTemplate(skillId) {
  return REQUEST_SKILL_IDS.includes(skillId) ? REQUEST_SCENES : GENERAL_SCENES;
}

// Default name for the first character, matched to the place.
export const DEFAULT_FIRST_CHARACTER = {
  canteen: "Canteen staff",
  classroom: "Teacher",
  playground: "A friend",
  library: "Librarian",
  room: "A helper",
};
