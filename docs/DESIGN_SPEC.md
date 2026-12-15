# Design specification

Planned design for GenRole+ v1. Update this file when the design changes and record the reason in `DECISIONS.md`.

## Navigation map

```
Teacher app (top navigation: Students | Create | Reports)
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
│   ├── Report list                       /reports
│   └── Session report                    /reports/:sessionId
└── Before vs After (demo page)           /compare

Child session (full screen, no teacher navigation)
├── Mode picker                           /session/:rolePlayId
├── Role play (Echo / Dialogue / Character / Exploration)  /session/:rolePlayId/play
│   └── Break overlay (on top of the role play)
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
| 3 | Wizard step 1: skill | Step bar, child picker, search, skill cards in 6 groups, "Add your own skill" | FR7, FR9 |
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

## Design tokens (initial)

- **Colours:** muted, low saturation. Primary deep teal; neutral warm greys; soft background; one accent for "Your turn". Never rely on colour alone (icons + text labels).
- **Contrast:** all text at least 4.5:1 against its background (check with a contrast checker).
- **Type:** system sans-serif. Teacher UI base 16 px; child speech text at least 20 px (24 px for "large" text size).
- **Targets:** teacher controls at least 44 px tall; child controls at least 44 x 44 px; Pause and "I need a break" at least 64 x 64 px.
- **Motion:** none by default (calm preset); respect `prefers-reduced-motion`; no flashing.
- **Sound:** off by default (calm preset); never plays until a person turns it on.
- **Focus:** visible focus ring on every interactive element.

## Requirement traceability (fill in file names during Phase 2)

| Requirement | Screen(s) | Component file(s) |
|---|---|---|
| FR1 | 2 | |
| FR2 | 9, 10 | |
| FR3 | 11 | |
| FR4 | 9, 12 | |
| FR5 | 14 | |
| FR6 | 1 | |
| FR7 | 3 | |
| FR8 | 6 | |
| FR9 | 3-5 | |
| FR10 | 9, 10 | |
| UR1-UR3 | 9-11 | |
| UR6 | all | |
