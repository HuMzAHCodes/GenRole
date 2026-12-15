// One ready-made, approved role play so a session can be started straight away (for the demo,
// the Before vs After page and the group's evaluation of task T3). Built from the same
// prepared templates as the wizard; the formal child line is already simplified, as a teacher
// would do in step 4.
import { generateRolePlay } from "./mockGenerator";
import { findSkill } from "./skills";

export const DEMO_ROLE_PLAY_ID = "demo-ahmed-canteen";

export function createDemoRolePlays() {
  const generatedRolePlay = generateRolePlay({
    studentId: "ahmed",
    childName: "Ahmed",
    skill: findSkill("express-requests"),
    place: "School canteen, lunch time",
    firstCharacter: "Canteen staff",
    sceneCount: 4,
    reward: "Train sticker",
  });

  const simplifiedScenes = generatedRolePlay.scenes.map((scene) => ({
    ...scene,
    lines: scene.lines.map((line) =>
      line.text.startsWith("Might I request") ? { ...line, text: line.variants[1], variantIndex: 1 } : line,
    ),
  }));

  return [
    {
      ...generatedRolePlay,
      id: DEMO_ROLE_PLAY_ID,
      scenes: simplifiedScenes,
      createdAt: "2026-12-14T09:00:00.000Z",
      approvedAt: "2026-12-14T09:10:00.000Z",
    },
  ];
}
