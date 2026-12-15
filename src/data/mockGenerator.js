// Simulated AI generation. Builds a role play from the prepared templates so the interface
// (progress, editing, preview) behaves like GenRole without calling an AI service (D0.9).
import { chooseScriptTemplate } from "./scriptTemplates";
import { matchSceneSetting } from "./settings";

function fillPlaceholders(templateText, names) {
  return templateText.replaceAll("{child}", names.child).replaceAll("{other}", names.other).replaceAll("{place}", names.place);
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

// Returns the list of generation steps shown on the progress screen (W05).
export function listGenerationSteps(sceneCount) {
  const sceneSteps = Array.from({ length: sceneCount }, (_, sceneIndex) => `Scene ${sceneIndex + 1} picture and lines`);
  return ["Characters", ...sceneSteps, "Reward picture"];
}

export function generateRolePlay({ studentId, childName, skill, place, firstCharacter, sceneCount, reward }) {
  const names = { child: childName, other: firstCharacter, place };
  const template = chooseScriptTemplate(skill.id);
  const setting = matchSceneSetting(place);

  const scenes = template.slice(0, sceneCount).map((sceneTemplate, sceneIndex) => ({
    id: makeId("scene"),
    number: sceneIndex + 1,
    title: sceneTemplate.title,
    tip: fillPlaceholders(sceneTemplate.tip, names),
    setting,
    lines: sceneTemplate.lines.map((lineTemplate) => {
      const variants = lineTemplate.variants.map((variant) => fillPlaceholders(variant, names));
      return {
        id: makeId("line"),
        speaker: lineTemplate.speaker,
        text: variants[0],
        variants,
        variantIndex: 0,
        history: [],
      };
    }),
  }));

  return {
    id: makeId("roleplay"),
    studentId,
    skillId: skill.id,
    skillLabel: skill.label,
    title: `${place}: ${skill.label.toLowerCase()}`,
    place,
    setting,
    characters: { other: firstCharacter, child: childName },
    reward,
    scenes,
    createdAt: new Date().toISOString(),
  };
}

// Picks the next wording for one line ("Regenerate") and remembers the old one for Undo.
export function regenerateLine(line) {
  const nextVariantIndex = (line.variantIndex + 1) % line.variants.length;
  return {
    ...line,
    text: line.variants[nextVariantIndex],
    variantIndex: nextVariantIndex,
    history: [...line.history, line.text],
  };
}

export function editLineText(line, newText) {
  return { ...line, text: newText, history: [...line.history, line.text] };
}

export function undoLineChange(line) {
  if (line.history.length === 0) return line;
  const previousText = line.history[line.history.length - 1];
  return { ...line, text: previousText, history: line.history.slice(0, -1) };
}
