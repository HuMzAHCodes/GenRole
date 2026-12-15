# Milestone 1 summary (source of truth for Milestone 2)

Milestone 1 ("User-Centered Design and Adoption of HCI Design Patterns") was submitted on 7 December 2026. Milestone 2 must continue this design. Any change to the items below must be justified in the Milestone 2 report and recorded in `DECISIONS.md`.

## Users

- **Primary:** special-education teachers and therapists who run social-skills lessons, including junior teachers with little autism training (in the pilot, less-experienced teachers rated GenRole higher: SUS 78.33 vs 65).
- **Secondary:** verbal autistic children, about 6 to 15 years old, using role play with a teacher, especially children sensitive to sound, light or motion.
- **Out of scope:** parents; non-speaking children who use AAC.

## Personas (composites from the paper's data and published research)

- **Sana Rehman** (primary), 27, special-education teacher at an autism centre in Rawalpindi, 3 years' experience, little formal autism training, about 10 minutes to prepare each lesson. Frustrations: slow preparation, generated text too formal, can't always tell why a child is upset. Goals: quick personalised lessons, editable content, a record of what works per child.
- **Ahmed** (secondary), 10, verbal autistic boy in Sana's class. Goal: expressing needs and requests. Covers his ears at loud sounds; looks away from busy screens; likes trains and real photos of known places; cannot say "stop" when a scene is too much.

## Scenarios (written as paragraphs in the report)

1. Sunday evening: Sana prepares a canteen role play ("Express own requests and needs") for Ahmed. Picks Ahmed from the list, switches his visual style to Real photo, searches "needs", describes "school canteen, lunch time", sees "Creating scene 2 of 4...", edits "Might I request a glass of water?" to "Can I have water, please?", previews, approves. Under ten minutes.
2. Monday lesson: crowd noise in scene 2 of 4 (another teacher left the sound on). Ahmed covers his ears and taps "I need a break". Scene freezes, sound stops, calm break screen. Sana taps Sound to Off. "Your turn" glow helps Ahmed answer. He taps the smiling face at check-in. Next day Sana reads the session report and saves "Sound: off" to his Comfort Profile.

## Features

| ID | Feature | What it does |
|---|---|---|
| F1 | Student list | Pick a child by name and photo; no typed ID |
| F2 | Comfort Profile | Per-child sound (off/low/normal), motion (still/gentle/full), visual style, text size; calm preset default |
| F3 | Skill cards with search | Six groups, search box, "Add your own skill" card |
| F4 | Guided generation | Step bar and progress messages while content is generated |
| F5 | Scene-card script editor | One card per scene; edit, regenerate or preview any line |
| F6 | Mode picker | Four modes with icons, one-line descriptions, easy-to-hard order, recommended next mode highlighted |
| F7 | Comfort Bar | Pause, Sound on/off, Motion on/off, "I need a break", always visible in role play |
| F8 | Child feedback | Like / Not for me per scene; feelings check-in with 4 picture icons |
| F9 | Role-play cues | "Your turn" highlight, "Scene X of Y" counter, optional hint cards in Exploration Mode |
| F10 | Session report | Timeline of breaks, sound changes, likes, check-ins; link to update the Comfort Profile |

## Functional requirements

| ID | Requirement | Based on |
|---|---|---|
| FR1 | Teacher sets a Comfort Profile per child (sound, motion, visual style, text size); calm preset default | Gaps 1 and 2 |
| FR2 | Comfort Bar on every role-play screen: Pause, Sound on/off, Motion on/off, each one tap | U9; WCAG 1.4.2, 2.2.2 |
| FR3 | "I need a break" button pauses the scene and shows a calm break screen | Gap 1 |
| FR4 | Like / Not for me per scene; feelings check-in with 4 picture icons at the end | Gap 1 |
| FR5 | Record comfort events, likes and check-ins; show them as a session report linked to scenes | New need |
| FR6 | Choose a child from a list with name and photo | U1 |
| FR7 | Skills as grouped cards with search and "Add your own skill" | U2 |
| FR8 | Script as one card per scene with in-place editing, single-line regeneration and child-view preview | U4 |
| FR9 | Step bar during creation and progress messages during generation | U3 |
| FR10 | "Your turn" cue, "Scene X of Y" counter, optional hint cards in Exploration Mode | U7, U8, U10 |

## Usability requirements (measurable)

| ID | Target |
|---|---|
| UR1 | Child-facing controls at least 44 x 44 px; Pause and "I need a break" at least 64 x 64 px (WCAG 2.5.5) |
| UR2 | Text contrast at least 4.5:1; child speech text at least 20 px; no flashing; no saturated background behind text |
| UR3 | Child can pause in one tap within 3 seconds from any role-play screen; with calm preset, nothing moves or sounds until started |
| UR4 | First-time teacher creates a personalised role play (child to approved script) in 10 minutes or less without help |
| UR5 | SUS at least 80 (original 76.88) |
| UR6 | Every icon has a text label; plain words ("Pause", "Next scene"), not system terms ("Sync Story") |

## Major user tasks (Milestone 2 prototype and evaluation must support these)

| Task | Steps | Covers | Success criterion |
|---|---|---|---|
| T1 Set up a child's Comfort Profile | Pick child, set sound, motion, visual style, text size, save | FR1, FR6, UR6 | Saved without help in under 2 minutes |
| T2 Create and edit a personalised role play | Choose skill, describe scenes, generate, edit one line, approve | FR7, FR8, FR9, UR4 | Approved script in 10 minutes or less, at most one error |
| T3 Run a session and review feedback | Start a mode, use Comfort Bar or break, finish check-in, find the paused scene in the report | FR2-FR5, FR10, UR1-UR3 | Pause in one tap; teacher finds the paused scene without help |

## Principles and rules adopted

- **Norman:** gulfs of execution and evaluation; discoverability, feedback, conceptual model (easy-to-hard mode path), affordances (editable cards), signifiers (labelled icons), mapping (controls near what they affect), constraints (calm preset). Slips prevented by larger, separated targets.
- **Shneiderman's 8 golden rules:** consistency (Comfort Bar in the same place), universal usability (per-child settings), informative feedback, closure (approved screen, check-in), error prevention, easy reversal (undo, restore line, resume), user control, reduced memory load (list, search, report).
- **Accessibility:** WCAG 1.4.2, 2.2.2, 2.3.1, 1.4.3, 2.5.5; UK Home Office autism poster (simple colours, simple layouts, descriptive buttons, plain language).
- **Navigation:** four golden rules (Where am I? What can I do? Where am I going? Where have I been?); wide, shallow structure (Students, Create, Reports); linear 4-step wizard.
- **Screen layout:** grouping, task order, white space between child controls, colour never used alone.

## Design patterns adopted

| Pattern | Applied to |
|---|---|
| Wizard with step indicator | 4-step creation flow |
| Card grid with search | Skill selection |
| Inline editing with preview | Script scene cards |
| Progress indicator | AI generation |
| Good defaults | Calm preset |
| Preferences panel | Comfort Profile |
| Escape hatch | "I need a break" and Pause |
| Persistent toolbar | Comfort Bar |
| Visual status cue | "Your turn" glow |
| Progressive hints | Exploration Mode hint cards |
| Simple rating | Like / Not for me, four-face check-in |
| Dashboard | Session report |
| List-detail | Student list to profile |

## Requirement gathering used in Milestone 1

No interviews were run. Milestone 1 used: (1) document analysis of the paper's published user data from 30 educators, (2) heuristic evaluation of the paper's screenshots (U1-U10), (3) secondary data on autism sensory processing and accessibility guidelines. The report states that no new data was collected from Pakistani teachers.
