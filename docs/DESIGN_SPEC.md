# Design specification

Planned design for GenRole+ v1. Update this file when the design changes and record the reason in `DECISIONS.md`.

## Navigation map

```
Teacher app (side navigation on laptops, top navigation on phones and tablets: Students | Create | Reports; D3.8)
├── Students
│   ├── Student list                      /students
│   └── Student profile + Comfort Profile /students/:studentId
├── Create (4-step wizard)                /create
│   ├── Step 1  Choose child and skill    /create/skill
│   ├── Step 2  Describe the scenes       /create/scenes
│   ├── Step 3  Generating (progress)     /create/generating
│   ├── Step 4  Script editor + preview   /create/script
│   └── Approved                          /create/approved
├── Reports
│   ├── Report list (filter by child)     /reports  (?student=<id> from a profile)
│   └── Session report                    /reports/:sessionId
└── Before vs After (demo page)           /compare

Child session (full screen, no teacher navigation)
├── Mode picker                           /session/:rolePlayId
├── Role play (Echo / Dialogue / Character / Exploration)  /session/:rolePlayId/play
│   └── Break / pause overlay (on top of the role play)
├── Feelings check-in                     /session/:rolePlayId/check-in
└── Reward                                /session/:rolePlayId/reward
```

Wide and shallow: three teacher sections, each at most one level deep; the wizard is linear.

## Interaction flows (to be drawn as diagrams for the report)

- **T1 Comfort Profile:** Students → tap child card → Comfort Profile panel → change sound / motion / visual style / text size (or tap "Calm preset") → Save → "Saved" confirmation.
- **T2 Create role play:** Create → Step 1 pick child, search skill, pick card → Step 2 type scene description (examples shown) → Generate → Step 3 progress "Creating scene 2 of 4..." → Step 4 scene cards → tap a line, edit or regenerate → Preview (child view, uses the child's Comfort Profile) → Approve → Approved screen with "Start session".
- **T3 Session and report:** Start session → mode picker (recommended mode highlighted) → role play → Comfort Bar: Pause / Sound / Motion, or "I need a break" → break overlay → Resume → "Your turn" cue → Like / Not for me → last scene → check-in (4 faces) → reward → teacher opens Reports → session report shows the break at its scene → "Update Comfort Profile".

## Wireframes and diagrams

Low-fidelity wireframes W01-W15 and diagrams D01-D04 are in `docs/figures/` (index in `docs/figures/README.md`). Screen numbers below match the wireframe IDs (screen 1 = W01, and so on; role play Dialogue = W09, Exploration = W10, break = W11, check-in = W12, reward = W13, report = W14, Before vs After = W15). Screen 8 (mode picker) = W08; screen 7 (approved) = W07.

## Screens (v1)

| # | Screen | Main components | Requirements |
|---|---|---|---|
| 1 | Student list | Student cards (photo, name, goal), search | FR6 |
| 2 | Student profile + Comfort Profile | Segmented controls for sound, motion, visual style, text size; Calm preset button; Save | FR1 |
| 3 | Wizard step 1: skill | Step bar, child picker, search with "Add your own skill" beside it, "Suggested: (child)'s goal" card under the child picker, group list on the left with one group's 5 skill cards on the right; while searching, matches from all groups (D3.9, D3.10) | FR7, FR9 |
| 4 | Wizard step 2: scenes | Scene description inputs with examples, character names, number of scenes | FR9 |
| 5 | Wizard step 3: generating | Progress bar and messages | FR9 |
| 6 | Wizard step 4: script editor | Scene cards, inline edit, regenerate line, undo, preview drawer | FR8 |
| 7 | Approved | Summary, "Start session", "Back to students" | Closure |
| 8 | Mode picker | Four mode cards with icons, descriptions, difficulty path | F6 |
| 9 | Role play: Dialogue / Echo / Character | Scene image, speech bubbles, "Your turn" cue, scene counter, Like / Not for me, Comfort Bar, Next scene | FR2, FR4, FR10 |
| 10 | Role play: Exploration | Scene image, hint cards revealed one at a time, Comfort Bar | FR10 |
| 11 | Break overlay | Calm message, Resume, Sound off shortcut | FR3 |
| 12 | Check-in | Four faces with labels | FR4 |
| 13 | Reward | Calm reward picture (no flashing) | UR2 |
| 14 | Report list + session report | Timeline of events per scene, check-in result, "Update Comfort Profile" | FR5 |
| 15 | Before vs After | Paper screenshot vs new screen per problem U1-U10 | Comparison item |

## Design tokens: "Forest green and ivory" theme (chosen 21 Dec 2026, D3.7; replaced "Dusty blue" of 16 Dec)

| Token | Hex | Use | Contrast checked |
|---|---|---|---|
| `primary` | #1F4D2B | Main buttons, selected states, links, "I need a break" | white text 9.75:1; as text on page 9.09:1, on primary-soft 8.29:1 |
| `primary-hover` | #163820 | Hover / pressed primary | white text 12.96:1 |
| `on-primary` | #FFFFFF | Text and icons on primary | |
| `primary-soft` | #E6EFE6 | Selected card background, info panels, chips | |
| `primary-soft-ink` | #163820 | Text on primary-soft | 11.02:1 |
| `page` | #FBF7EA | App background (ivory) | |
| `surface` | #FFFFFF | Cards, panels, inputs, navigation | |
| `ink` | #1B1F1C | Body and headings | 15.56:1 on page, 16.68:1 on surface |
| `ink-muted` | #4F544F | Hints, captions, secondary text | 7.22:1 on page, 7.74:1 on surface, 6.58:1 on primary-soft |
| `control-border` | #6E7F70 | Borders of buttons, inputs, cards that must be seen | 3.97:1 on page, 4.26:1 on white, 3.62:1 on primary-soft (WCAG 1.4.11 needs 3:1) |
| `divider` | #DEDDD3 | Decorative lines only | not relied on |
| `turn` | #E5A982 | "Your turn" cue only (the one warm accent) | 1.90:1 against the page, so it is never the only signal: the cue always carries the words |
| `turn-ink` | #4D2A14 | Text on the accent, error messages | 6.23:1 on turn |

Where the theme lives: all tokens are defined once in the THEME block of `src/index.css` (D2.9). `on-primary` (#FFFFFF) is the text colour on primary. To change the theme, edit only that block, then re-check contrast.

Rules:
- One warm accent only, kept for the "Your turn" cue so it stands out without bright colour.
- Colour is never the only signal: every state also has a text label or icon (UR6).
- Type: system sans-serif. Teacher UI base 16 px; child speech text at least 20 px (24 px for Large, 28 px for Extra large).
- Targets: teacher controls at least 44 px tall; child controls at least 44 x 44 px; Pause and "I need a break" at least 64 x 64 px.
- Motion: none by default (calm preset); respect `prefers-reduced-motion`; no flashing.
- Sound: off by default; never plays until a person turns it on.
- Focus: visible 3 px `primary` focus ring with a white gap on every interactive element.

## Requirement traceability (fill in file names during Phase 2)

| Requirement | Screen(s) | Component file(s) |
|---|---|---|
| FR1 | 2 | `pages/teacher/StudentProfilePage.jsx`, `components/teacher/ComfortProfileForm.jsx`, `ComfortPreview.jsx`, `data/comfortOptions.js` |
| FR2 | 9, 10 | `components/session/ComfortBar.jsx`, `pages/child/RolePlayPage.jsx`, `audio/ambientSound.js`, `hooks/useAmbientSound.js` |
| FR3 | 11 | `components/session/RestOverlay.jsx`, `state/sessionRunReducer.js` (START_REST / END_REST) |
| FR4 | 9, 12 | `components/session/SceneReactionButtons.jsx`, `pages/child/CheckInPage.jsx`, `components/session/FeelingFace.jsx`, `data/checkInOptions.js` |
| FR5 | 14 | `pages/teacher/reports/ReportListPage.jsx`, `SessionReportPage.jsx`, `components/report/*`, `data/sessionEvents.js`, `state/SessionRunProvider.jsx` |
| FR6 | 1 | `pages/teacher/StudentListPage.jsx`, `components/teacher/StudentCard.jsx` |
| FR7 | 3 | `pages/teacher/create/SkillStepPage.jsx`, `components/wizard/SkillCard.jsx`, `AddOwnSkillDialog.jsx`, `data/skills.js` |
| FR8 | 6 | `pages/teacher/create/ScriptStepPage.jsx`, `components/wizard/SceneCard.jsx`, `ScriptLine.jsx`, `ChildViewPreview.jsx`, `data/mockGenerator.js` |
| FR9 | 3-5 | `components/wizard/StepBar.jsx`, `GenerationProgress.jsx`, `pages/teacher/create/GeneratingStepPage.jsx` |
| F6 (mode picker) | 8 | `pages/child/ModePickerPage.jsx`, `components/session/ModeCard.jsx`, `data/sessionModes.js` |
| FR10 | 9, 10 | `components/session/TurnCue.jsx`, `SceneCounter.jsx`, `HintPanel.jsx`, `data/sessionModes.js` |
| UR1-UR3 | 9-11 | `ComfortBar.jsx` (Pause and break 64 px tall), `SpeechBubble.jsx` (text 20-28 px), `RewardSticker.jsx` (no flashing), calm preset respected at session start |
| Comparison (M2 item 5) | 15 | `pages/compare/BeforeAfterPage.jsx`, `components/compare/*`, `data/comparisons.js`, `public/compare/` |
| UR6 | all | plain labels everywhere; `SegmentedControl` (text options), icons always beside text |
