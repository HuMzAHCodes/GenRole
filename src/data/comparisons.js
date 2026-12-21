// Content of the Before vs After page (W15): each usability problem U1-U10 and the two design
// gaps from the Milestone 1 analysis, shown as an unedited screenshot from the GenRole paper
// next to the matching GenRole+ screen.
//
// Paper screenshots: Li et al. (2026), CC BY-NC-ND 4.0. They are shown unchanged; the numbered
// markers are drawn on top by this page (x and y are percentages of the image size).
import { DEMO_ROLE_PLAY_ID } from "./demoRolePlays";

const DEMO_SESSION_ROUTE = `/session/${DEMO_ROLE_PLAY_ID}`;

export const PAPER_CITATION =
  "Li, Y., Zeng, K., Zong, J., Zhang, Y., Deng, H., Wang, L., & Tong, X. (2026). GenRole: Personalizing role play for educators supporting autistic students' social interaction learning. CHI '26.";
export const PAPER_DOI_URL = "https://doi.org/10.1145/3772318.3791948";
export const PAPER_LICENSE_URL = "https://creativecommons.org/licenses/by-nc-nd/4.0/";

export const COMPARISONS = [
  {
    id: "u1",
    tabLabel: "U1",
    title: "Choosing the child",
    severity: 2,
    before: {
      image: "/compare/before/paper-fig-a.png",
      figure: "Fig. 5a",
      alt: "GenRole login dialog asking the teacher to type a user ID, with Cancel, Next and New buttons.",
      markers: [
        { x: 70, y: 52, text: "The teacher must type and remember a user ID (recall, not recognition)." },
        { x: 33, y: 62, text: "Help text is only in Chinese." },
        { x: 85, y: 62, text: '"Next" and "New" look almost the same.' },
      ],
    },
    after: {
      image: "/compare/after/u1.jpg",
      alt: "GenRole+ student list with a card for each child showing name, age, goal and comfort settings.",
      fixes: ["Pick a child from cards with name, age and goal; nothing to type or remember.", "Search by name or goal, and one clear main button per card."],
      route: "/students",
    },
    requirements: ["FR6", "UR6"],
  },
  {
    id: "u2",
    tabLabel: "U2",
    title: "Choosing a social skill",
    severity: 3,
    before: {
      image: "/compare/before/paper-fig-c.png",
      figure: "Fig. 5c",
      alt: "GenRole skill page with about thirty small tiles in six coloured bands.",
      markers: [
        { x: 4, y: 38, text: "About 30 small, low-contrast tiles in six colour bands." },
        { x: 40, y: 30, text: 'The box for your own skill ("Type More...") is easy to miss.' },
      ],
    },
    after: {
      image: "/compare/after/u2.jpg",
      alt: "GenRole+ step 1 with the six skill groups listed on the left, the chosen group's five large skill cards, a search box, an Add your own skill button and a suggestion from the child's goal; the chosen card is highlighted.",
      fixes: [
        "Large skill cards in the paper's six groups: every group name stays visible and five cards are shown at a time.",
        "Search across all skills, and a one-click suggestion from the child's goal.",
        '"Add your own skill" is a visible button beside the search.',
      ],
      route: "/create?student=ahmed",
    },
    requirements: ["FR7"],
  },
  {
    id: "u3",
    tabLabel: "U3",
    title: "Knowing where you are while creating",
    severity: 2,
    before: {
      image: "/compare/before/paper-fig-e.png",
      figure: "Fig. 5e",
      alt: "GenRole visuals page with a thin step indicator at the top and generated pictures below.",
      markers: [
        { x: 38, y: 13, text: "The step indicator is tiny and faint." },
        { x: 88, y: 40, text: "Pictures appear with no progress shown while the AI works." },
      ],
    },
    after: {
      image: "/compare/after/u3.jpg",
      alt: "GenRole+ step 3 showing a large step bar, a progress bar and a checklist of what is being created.",
      fixes: ['A large step bar with "Step 3 of 4".', "A progress bar and checklist while the role play is created."],
      route: "/create?student=ahmed",
    },
    requirements: ["FR9"],
  },
  {
    id: "u4",
    tabLabel: "U4",
    title: "Reading and editing the script",
    severity: 3,
    before: {
      image: "/compare/before/paper-fig-f.png",
      figure: "Fig. 5f",
      alt: "GenRole script page with two dense columns of small text.",
      markers: [
        { x: 3, y: 50, text: "Two dense columns of small text." },
        { x: 3, y: 15, text: "No scene cards, no edit button and no preview of the child's view." },
      ],
    },
    after: {
      image: "/compare/after/u4.jpg",
      alt: "GenRole+ step 4 with one card per scene, Edit and New wording buttons on each line, and a child-view preview.",
      fixes: ["One card per scene, with a tip for the teacher.", "Edit, New wording and Undo on every line.", "A preview of the scene as the child will see it."],
      route: "/create?student=ahmed",
    },
    requirements: ["FR8"],
  },
  {
    id: "u5",
    tabLabel: "U5",
    title: "Choosing a practice mode",
    severity: 3,
    before: {
      image: "/compare/before/paper-fig-h.png",
      figure: "Fig. 5h",
      alt: "GenRole mode menu with four identical text buttons and USER ID and Sync Story buttons.",
      markers: [
        { x: 30, y: 72, text: "Four identical text buttons: no icon, description or easy-to-hard order." },
        { x: 75, y: 84, text: '"USER ID" and "Sync Story" are not explained.' },
      ],
    },
    after: {
      image: "/compare/after/u5.jpg",
      alt: "GenRole+ mode picker with four large cards, icons, descriptions, an Easier to Harder arrow and a Recommended next badge.",
      fixes: ["Four large cards with an icon and a one-line description.", 'An "Easier to Harder" arrow and a "Recommended next" mode, already selected.'],
      route: DEMO_SESSION_ROUTE,
    },
    requirements: ["F6", "UR6"],
  },
  {
    id: "u6",
    tabLabel: "U6",
    title: "Role-play controls",
    severity: 3,
    before: {
      image: "/compare/before/paper-fig-i.png",
      figure: "Fig. 5i",
      alt: "GenRole dialogue page with small Social Skill and Return buttons in the top right and Next Page in the bottom right.",
      markers: [
        { x: 82, y: 8, text: 'Tiny "Social Skill" and "Return" in one corner.' },
        { x: 78, y: 88, text: 'A small "Next Page" in the opposite corner.' },
      ],
    },
    after: {
      image: "/compare/after/u6.jpg",
      alt: "GenRole+ role-play screen with a bar of large controls along the bottom.",
      fixes: ["All controls in one bar at the bottom: at least 44 px, Pause and break 64 px.", 'Plain labels: "Next line", "Next scene", "Exit session".'],
      route: DEMO_SESSION_ROUTE,
    },
    requirements: ["FR2", "UR1", "UR6"],
  },
  {
    id: "u7",
    tabLabel: "U7",
    title: "Reading the dialogue",
    severity: 3,
    before: {
      image: "/compare/before/paper-fig-i.png",
      figure: "Fig. 5i",
      alt: "GenRole dialogue page with small speech bubbles over a busy, brightly coloured aquarium picture.",
      markers: [
        { x: 25, y: 19, text: "Small text on a busy, saturated picture." },
        { x: 58, y: 52, text: "No sign of who is speaking or whose turn it is." },
      ],
    },
    after: {
      image: "/compare/after/u7.jpg",
      alt: "GenRole+ role play with large speech bubbles beside a calm picture, each labelled with the speaker, and a Your turn cue.",
      fixes: ["Speech at 20 to 28 px (Comfort Profile) in plain bubbles beside the picture.", 'The speaker\'s name over every bubble and a "Your turn" cue.'],
      route: DEMO_SESSION_ROUTE,
    },
    requirements: ["FR10", "UR2"],
  },
  {
    id: "u8",
    tabLabel: "U8",
    title: "Knowing how much is left",
    severity: 2,
    before: {
      image: "/compare/before/paper-fig-i.png",
      figure: "Fig. 5i",
      alt: "GenRole dialogue page with the label Scene 3 at the top.",
      markers: [{ x: 36, y: 5, text: '"Scene 3" with no total, so the child cannot tell how much is left.' }],
    },
    after: {
      image: "/compare/after/u8.jpg",
      alt: "Top of the GenRole+ role-play screen showing Scene 2 of 4 with progress dots.",
      fixes: ['"Scene 2 of 4" with a row of progress dots.'],
      route: DEMO_SESSION_ROUTE,
    },
    requirements: ["FR10"],
  },
  {
    id: "u9",
    tabLabel: "U9",
    title: "Stopping sound and motion",
    severity: 4,
    before: {
      image: "/compare/before/paper-fig-i.png",
      figure: "Fig. 5i",
      alt: "GenRole dialogue page with no pause, mute or motion controls.",
      markers: [
        { x: 82, y: 8, text: "The only controls: no pause, mute or motion setting." },
        { x: 55, y: 62, text: "Sound plays and pictures move with no way to stop them." },
      ],
    },
    after: {
      image: "/compare/after/u9.jpg",
      alt: "GenRole+ break screen over the role play saying Break time, Ready when you are, with an I'm ready button.",
      fixes: ['Comfort Bar on every role-play screen: Pause, Sound, Motion and "I need a break".', "Calm preset: nothing sounds or moves until a person turns it on.", "The break screen stops sound and motion."],
      route: DEMO_SESSION_ROUTE,
    },
    requirements: ["FR2", "FR3", "UR3", "WCAG 1.4.2", "WCAG 2.2.2"],
  },
  {
    id: "u10",
    tabLabel: "U10",
    title: "Exploration Mode",
    severity: 3,
    before: {
      image: "/compare/before/paper-fig-expl.png",
      figure: "Fig. 4",
      alt: "GenRole Exploration Mode showing only a background picture and two arrows.",
      markers: [
        { x: 6, y: 41, text: "Only two arrows to move on." },
        { x: 50, y: 45, text: "A background with no prompt or hint." },
      ],
    },
    after: {
      image: "/compare/after/u10.jpg",
      alt: "GenRole+ Exploration Mode with the place picture and a hint panel showing two of three hints.",
      fixes: ["Three hints on request, one at a time: look, sentence starter, example answer.", 'A "Your turn" cue that asks what the child could say.'],
      route: DEMO_SESSION_ROUTE,
    },
    requirements: ["FR10"],
  },
  {
    id: "gap1",
    tabLabel: "Gap 1",
    title: "The child's comfort and voice",
    severity: null,
    before: {
      image: "/compare/before/paper-fig-k.png",
      figure: "Fig. 5k",
      alt: "GenRole reward page with a fish picture and the words GREAT JOB.",
      markers: [{ x: 18, y: 82, text: "The session ends with praise; the child is never asked how it felt or whether it was too much." }],
    },
    after: {
      image: "/compare/after/gap1.jpg",
      alt: "GenRole+ feelings check-in with four faces: Happy, Okay, Worried, Upset.",
      fixes: ["Like / Not for me on every scene and a four-face check-in at the end.", "Breaks and sound or motion changes go to a session report.", "The report suggests a Comfort Profile change the teacher can save in one click."],
      route: "/reports",
    },
    requirements: ["FR3", "FR4", "FR5"],
  },
  {
    id: "gap2",
    tabLabel: "Gap 2",
    title: "Picture style for each child",
    severity: null,
    before: {
      image: "/compare/before/paper-fig-e.png",
      figure: "Fig. 5e",
      alt: "GenRole visuals page with cartoon characters and Upload buttons under each picture.",
      markers: [
        { x: 27, y: 45, text: "One cartoon style for every child." },
        { x: 8, y: 72, text: "Real photos only by uploading them one picture at a time." },
      ],
    },
    after: {
      image: "/compare/after/gap2.jpg",
      alt: "GenRole+ Comfort Profile with choices for sound, motion, visual style and text size, and a preview.",
      fixes: ["A Comfort Profile for each child: real photo, realistic drawing, cartoon or simple sketch.", "Text size, sound and motion per child, with a live preview."],
      route: "/students/ahmed",
    },
    requirements: ["FR1"],
  },
];

export function findComparison(comparisonId) {
  return COMPARISONS.find((comparison) => comparison.id === comparisonId) ?? COMPARISONS[0];
}
