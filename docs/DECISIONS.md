# Decisions log

Organised by phase. Each decision lists the options considered (always including the industry-standard option), the choice, and why each alternative was not used. Decisions carried over from Milestone 1 are under Phase 0.

---

## Phase 0 · Project direction and setup

### D0.1 Which research paper to use
- **Chosen:** keep GenRole (CHI '26).
- **Options considered:**
  - Switch to a new paper. Rejected: the CEA brief requires continuing from the Assignment 2 paper, and Milestone 1 was already due the next day.
  - Keep GenRole. Chosen: it was the Assignment 2 paper, its screenshots show clear HCI problems for a before/after comparison, and it has rich published user data.

### D0.2 Main research gap
- **Chosen:** the child's sensory comfort and own voice (from Assignment 2), plus per-child visual style and the interface problems U1-U10.
- **Options considered:**
  - Visual realism only. Rejected as the main gap: smaller in scope and the paper already lists it as future work; kept as secondary gap 2.
  - Support for non-speaking (AAC) children. Rejected: needs specialist AAC design knowledge and is far wider than one milestone.
  - Home practice with parents. Rejected: adds a third user group and a separate app.
  - Sensory comfort and child voice. Chosen: carried over from Assignment 2, supported by published prevalence data and WCAG 1.4.2 / 2.2.2, and it shows up clearly as interface changes.

### D0.3 Requirement gathering in Milestone 1
- **Chosen:** document analysis of the paper's published user data + heuristic evaluation of its screenshots + secondary research.
- **Options considered:**
  - Semi-structured interviews with special-education teachers (industry standard). Rejected for Milestone 1: no access to teachers within one day; stated as a limitation.
  - Observation of children. Rejected: vulnerable group, needs parental consent and ethics review.
  - Chosen combination: uses real first-hand data from 30 educators collected under ethics approval, plus a standard discount method for interface problems.

### D0.4 Prototype technology
- **Chosen:** React web app (instructor allowed Figma or a basic React frontend).
- **Options considered:**
  - Figma interactive prototype (industry standard for design prototyping). Rejected: toggles, text editing, search and saved state can only be faked with many duplicate frames; the brief warns against "static screens".
  - Figma + ProtoPie / Framer. Rejected: extra tools to learn, paid features.
  - Plain HTML/JS. Rejected: harder to keep 20+ screens consistent and componentised.
  - React. Chosen: real interactions and state, one shareable link that works on laptop and tablet, matches the group's skills, components map well to design patterns.

### D0.5 Build tool and framework
- **Chosen:** Vite + React (JavaScript, single-page app).
- **Options considered:**
  - Next.js (industry standard for production React). Rejected: server rendering, API routes and file routing are not needed for a frontend-only prototype; more setup.
  - Create React App. Rejected: deprecated and slow.
  - TypeScript. Rejected for now: adds type overhead under a 6-day deadline; JavaScript with clear names and comments is enough for a prototype.

### D0.6 Styling
- **Chosen:** Tailwind CSS with custom design tokens (muted palette, large targets).
- **Options considered:**
  - Component library such as MUI or shadcn/ui (industry standard for fast UIs). Rejected: their default look and dense controls would need heavy overriding to meet the autism-friendly rules (UR1, UR2); setup time.
  - CSS Modules / plain CSS. Rejected: slower to keep spacing and colours consistent.
  - Tailwind. Chosen: tokens defined once in config, consistent spacing and colour, fast to build.

### D0.7 Navigation and routing
- **Chosen:** React Router with one URL per screen.
- **Options considered:**
  - Single state variable switching screens. Rejected: no back button, no deep links.
  - React Router. Chosen: browser back works, each screen has its own URL for evaluation tasks and report screenshots.

### D0.8 State and persistence
- **Chosen:** React Context + localStorage, with a "Reset demo data" action.
- **Options considered:**
  - Backend database (Firebase / Supabase, industry standard for persisted apps). Rejected: the brief says backend and database are not required; adds accounts and setup.
  - Redux / Zustand (industry-standard state libraries). Rejected: more than this app needs.
  - Context + localStorage. Chosen: Comfort Profiles and session logs survive a reload, so the session report shows real events from the evaluator's own session.

### D0.9 AI generation
- **Chosen:** mocked generation: pre-written scenes and scripts returned after a short simulated delay with progress messages.
- **Options considered:**
  - Real GPT / image API calls (what GenRole does). Rejected: an API key in a public frontend would leak; cost; unpredictable output would make evaluation tasks inconsistent.
  - Mock. Chosen: the milestone is about the interface, not the AI; the delay still lets us show the progress pattern (FR9).

### D0.10 Visual assets in the app
- **Chosen:** our own SVG illustrations (cartoon and sketch versions) + free-licence stock photos for "Real photo".
- **Options considered:**
  - Reuse GenRole's images from the paper. Rejected: copyright, and the brief says reimplementing the paper's system is not required. Paper screenshots are used only in the report and the "Before vs After" page, with citation.
  - AI-generated images. Rejected: time, and hard to keep characters consistent across styles.

### D0.11 Hosting
- **Chosen:** Vercel, connected to the public GitHub repo (user sets it up).
- **Options considered:** Netlify (equivalent, not chosen by the user); GitHub Pages (needs extra SPA routing workarounds).

### D0.12 Usability evaluation approach (Task 3)
- **Chosen (by the group):** expert-based evaluation by the 5 group members: heuristic evaluation + cognitive walkthrough of T1-T3, done independently and then merged.
- **Options considered:**
  - Moderated task-based testing with 5 special-education teachers + think-aloud + SUS (industry standard and what the brief asks: "actual users representative of the intended user group"). Not chosen: the group decided not to involve people outside the group.
  - Remote unmoderated testing (link + Google Form with tasks and SUS) with teachers. Not chosen: same reason.
  - Proxy users (parents, education students). Not chosen: same reason.
  - Expert-based evaluation. Chosen: established, citable methods (Nielsen; Wharton et al. cognitive walkthrough) that the group can do itself.
- **Consequences:** the report must say clearly that no representative users were tested, why, and that user testing is future work. Expect a possible mark deduction on Task 3. No participant data may be invented: every finding must come from the members' filled sheets.

### D0.13 Where project docs live
- **Chosen:** public docs in `docs/` (repo `GenRole`); private docs in `docs/private/` as a separate git repo pushed to the private repo `GenRole_Docs`, and ignored by the public repo.
- **Options considered:**
  - Make the app repo private. Rejected: the user wanted the app repo public.
  - Only `.gitignore` the private docs. Rejected: no backup; not reachable from another device.

### D0.14 Git workflow
- **Chosen:** the assistant writes files; the user runs git commit and push in PowerShell. Commit messages have no co-author or attribution lines.
- **Reason:** pushing needs the user's GitHub login; the user's standing rule forbids attribution lines in commits.

### D0.15 Before/after versions for Task 3
- **Chosen:** freeze v1 on a `v1` branch (own Vercel preview URL) before making improvements on `main` (v2).
- **Options considered:**
  - Screenshots only. Rejected: weaker evidence; the demo can show both live.
  - Feature flags inside one build. Rejected: more code complexity than needed.

---

## Phase 1 · Navigation design and wireframes

### D1.1 Prototyping technique for the initial design
- **Chosen:** digital low-fidelity wireframes (greyscale boxes, labels and placeholder images, no colour), drawn as SVG files and imported into Figma as editable layers; PNG copies for the report.
- **Options considered:**
  - Paper sketches. Rejected: fastest to start, but hard to keep 15 screens consistent, hard to edit after feedback and to share.
  - Wireframes drawn in Figma by the assistant through the Figma connector (industry-standard tool). Rejected: the account is on the free Starter plan with a View seat, which allows only about 6 connector calls a month; 15 screens and 4 diagrams need far more.
  - Balsamiq or a Figma wireframe kit drawn by hand by the group (industry standard for low-fi). Rejected: takes the group many hours for 15 screens under a 6-day deadline.
  - Generated SVG wireframes imported into Figma. Chosen: consistent and quick, still produce a real Figma file with named layers that members can edit and share, and the scripts can regenerate a screen in seconds after a design change.
- **Why low fidelity at this stage:** cheap to change, keeps attention on layout, grouping and flow instead of colour and style, and suits a quick check against the Milestone 1 tasks before building the high-fidelity React version.

### D1.2 Frame size
- **Chosen:** every screen at 1280 x 800 (tablet landscape).
- **Reason:** the child uses the role play on a tablet with the teacher; the teacher screens also fit a laptop. One size keeps the set consistent.
- **Alternatives:** separate desktop (1440 x 900) and tablet sizes. Rejected: double the work, and the teacher app layout works at 1280 wide.

### D1.3 Navigation structure
- **Chosen:** three teacher sections (Students, Create, Reports), each at most one level deep; a linear 4-step wizard for creation; a separate full-screen child session with no teacher navigation; a Before vs After page reachable for the demo.
- **Options considered:**
  - Single long page with everything. Rejected: overloads beginners and mixes the child's and teacher's screens.
  - Deep menus (e.g. Students > Ahmed > Role plays > Canteen > Settings). Rejected: breaks the "wide and shallow" rule adopted in Milestone 1 and hides the Comfort Profile.
  - Child session inside the teacher layout. Rejected: the child could tap into teacher settings; a separate full-screen session acts as a constraint (Norman) and keeps the screen calm.
- **Links added between sections:** "Create role play" on a student card jumps to wizard step 1 with that child chosen; "Update Comfort Profile" on the session report jumps to W02; "Start session" on the approved screen opens the child session.

### D1.4 Screen content decisions made while wireframing
- Skill cards were widened (300 px) so the longest skill name, "Express own requests and needs", fits with its tick mark.
- Comfort Bar toggles show their current state in the label ("Sound: Off", "Motion: Still") so the state is visible without colour.
- The break overlay offers "I'm ready" as the main action, plus "Keep sound off" and "End session".
- The session report suggests a Comfort Profile change based on where the break happened, instead of changing it automatically (teacher stays in control).

---

## Phase 2 · Interactive prototype

### D2.1 Colour theme
- **Chosen (by the group):** "Dusty blue": primary #3E5C76 on a #F4F6F9 page, white surfaces, dark slate text #1E2833, one soft peach accent #E9AE88 for the "Your turn" cue. Full token table in `DESIGN_SPEC.md`.
- **Options considered:**
  - Calm teal (primary #2F6F6B, amber accent). Not chosen: also suitable; the group preferred blue.
  - Soft sage (primary #4F6F52, terracotta accent). Not chosen: very gentle but lower separation between buttons and page.
  - Warm neutral (charcoal #4A4540, lavender accent). Not chosen: lowest stimulation but close to greyscale, so selected states are harder to tell apart.
  - A bright, saturated "child app" palette (common in commercial children's apps). Rejected: conflicts with the UK Home Office autism guidance ("use simple colours", avoid bright contrasting colours) adopted in Milestone 1.
- **Why dusty blue:** muted and low in saturation, feels familiar and school-like, and every text pair passes WCAG AA with room to spare (lowest text pair 6.47:1; control borders 3.2:1 for non-text contrast).

### D2.2 Tailwind CSS version and where tokens live
- **Chosen:** Tailwind CSS v4 with its Vite plugin; theme tokens declared once in `src/index.css` under `@theme` (for example `bg-primary`, `text-ink-muted`, `border-control-border`).
- **Options considered:** Tailwind v3 with `tailwind.config.js` (older setup the plan first assumed; rejected because v4 is the current release and needs no extra config file); plain CSS variables without Tailwind (rejected, see D0.6).

### D2.3 Router type
- **Chosen:** React Router 7 data router (`createBrowserRouter`).
- **Options considered:** `<BrowserRouter>` (simpler, industry-common). Rejected: it cannot block navigation, and the Comfort Profile needs a "Leave without saving?" warning (`useBlocker`), which only works with a data router.

### D2.4 Pictures of children
- **Chosen:** a circle with the child's first letter (`InitialsAvatar`) instead of photos.
- **Options considered:** stock photos of children (rejected: real children's faces in a public demo raise privacy concerns and are not needed for the tasks); generic silhouette icons (rejected: all cards look identical, weaker recognition than a letter).
- **Change from wireframe W01/W02:** the wireframes showed a photo placeholder; replaced for the privacy reason above.

### D2.5 Comfort Profile editing model
- **Chosen:** edits are a draft until Save. The page shows "You have unsaved changes", Cancel becomes "Discard changes", and leaving the page asks "Leave without saving?" with "Save and leave" / "Leave without saving". A live preview shows the speech text size, sound and motion before saving.
- **Options considered:** save instantly on every tap (common in mobile settings screens). Rejected: Milestone 1 promised Save plus a "saved" confirmation (task T1 success criterion) and easy reversal; instant saving would also change a child's live settings while the teacher is still deciding.
- **Small changes made during the build:** option buttons switch state instantly instead of fading (calmer, and no half-selected look); the preview panel no longer stretches to the full column height.

### D2.6 Adding a student
- **Chosen:** an "Add student" dialog (first name, age, goal) with inline validation; new students start with the calm preset.
- **Reason:** not listed in the Milestone 1 features, but the "+ Add student" control appears in wireframe W01 and an empty list would block every task. Kept minimal (no editing or deleting) because student management is outside the research gap.

### D2.7 Icons
- **Chosen:** lucide-react (open-source icon set, MIT licence). Every icon is decorative (`aria-hidden`) and sits next to a text label (UR6).
- **Options considered:** hand-drawn SVG icons (rejected: slower, inconsistent); emoji (rejected: render differently per device and are often read aloud oddly by screen readers).

### D2.9 One file for the whole colour theme
- **Chosen (requested by the user):** every colour is a token in the THEME block at the top of `src/index.css`; components use only token classes (`bg-primary`, `text-on-primary`, `border-control-border`...). The logo is an inline SVG (`LogoMark.jsx`) filled with the tokens, and the browser-tab icon is generated from the same tokens at start-up (`src/theme/applyThemedFavicon.js`), so `public/favicon.svg` was removed. A new token `--color-on-primary` replaced Tailwind's built-in `text-white`.
- **Verified:** overriding the tokens with the teal theme in the browser recoloured the logo, navigation, chips and avatars with no other change.
- **Options considered:** a JavaScript theme object passed through React context (rejected: every component would need to read it; CSS variables already reach everything, including SVG art); Tailwind's default palette classes such as `bg-blue-700` (rejected: changing the theme would mean editing every component).
- **Rule for later chunks:** scene art and new components must use `var(--color-...)` or token classes, never hex values.

### D2.10 Skill list content
- **Chosen:** 30 skills in the six groups GenRole itself uses (Social Rules, Basic Communication, Social Emotion, Problem Solving, Social Conversation, Friendship Building; Li et al., 2026, Sec. 3.2), five per group, plus "Add your own skill".
- **Reason:** keeps the redesign comparable with the original (same content, better presentation, U2). The paper does not list every skill, so skills inside each group were written by us from common social-skills goals.

### D2.11 Wizard draft and navigation
- **Chosen:** the draft role play is kept in a wizard context and saved to sessionStorage, so going to the Comfort Profile from step 2 ("Change Comfort Profile") or refreshing does not lose work. "Create role play" on a student card starts a fresh draft for that child; the plain Create tab continues an unfinished draft. "Start over" clears it. Opening a later step without the earlier answers sends the teacher back to step 1.
- **Options considered:** keep the draft only in memory (rejected: lost on refresh or when visiting the Comfort Profile); save drafts into localStorage with the approved role plays (rejected: half-finished drafts would appear as real role plays).

### D2.12 Validation instead of disabled buttons
- **Chosen:** Next and Generate are always enabled; pressing them with missing answers shows a plain message next to the field ("Choose a skill card, or add your own skill", "Describe where the role play happens, or tap one of the examples").
- **Change from wireframe W04:** the wireframe note said Generate stays disabled until the place is filled in. Changed because a disabled button cannot tell the user why it does nothing (poor feedback, low-contrast state), while an inline message explains the problem and how to fix it (Nielsen: help users recognise, diagnose and recover from errors).

### D2.13 Simulated generation
- **Chosen:** prepared scripts (two templates: a "request" script for asking skills and a general one), with three wordings per line; 650 ms per progress item, then the script opens by itself. Place text is matched by keywords to one of five scene settings (canteen, classroom, playground, library, room).
- **Deliberate detail:** Ahmed's first child line is generated in a formal wording ("Might I request a glass of water?") so task T2's "edit one line" step matches the Milestone 1 scenario and the paper's finding that teachers simplified formal lines (pilot P16).
- **Options considered:** instant generation (rejected: would hide the progress pattern, FR9); a real AI call (rejected, D0.9).

### D2.14 Script editing
- **Chosen:** each line has Edit (Enter saves, Escape cancels), New wording (cycles to another prepared wording) and Undo (appears after a change, steps back one change at a time). Empty lines are refused with a message. The preview shows the open scene with the child's Comfort Profile.
- **Change during the build:** the preview first placed both speech bubbles on top of the picture; they overlapped each other and hid the scene, so they were moved under the picture with the speaker's name (teacher's character left, child right).

### D2.15 Scene art
- **Chosen:** our own SVG drawings of five places and two simple characters, painted only with theme colours (D2.9) in three styles: cartoon (bold outlines, soft fills), realistic drawing (thin lines, shadows), simple sketch (lines only). "Real photo" loads `public/images/<place>.jpg` and falls back to the realistic drawing with a visible note when the photo is missing. Motion "Gentle" drifts background details slowly; "Full" adds faster drift and character bobbing; "Still" and the system reduced-motion setting stop all movement. The child's character always wears the accent colour so the child can find themselves.
- **Options considered:** reuse GenRole's images (rejected, D0.10: licence is CC BY-NC-ND and reuse would be reimplementation); stock illustrations (rejected: hard to match four styles and the theme).

### D2.16 Approve and edit again
- **Chosen:** Approve saves the role play to the child's profile and opens W07, which clears the draft once; "Edit script" on W07 reloads the saved role play into step 4, and approving again replaces it instead of making a copy.
- **Bug found by testing and fixed:** W07 first cleared the draft every time it changed, so "Edit script" opened an empty editor and bounced back to step 1. It now clears the draft only once, when the page first opens.

### D2.17 Scene photos
- **Chosen:** AI-generated photos (Leonardo.ai) of empty places, prompted for calm muted colours, no people, no text and empty floor at child height (prompts in `docs/figures/_source/leonardo_prompts.md`, credits in `docs/PHOTO_CREDITS.md`). The two drawn characters (realistic style, with a soft ground shadow) stand on top of the photo, closer to the centre than in the drawings, so the child always sees who is talking.
- **Options considered:** stock photos from Pexels (rejected: hard to find five matching, people-free, low-contrast school photos); photos without characters (rejected: the child loses the "who is speaking / which one is me" cue the other styles give).

### D2.18 Child session as its own full-screen layout
- **Chosen:** the session (`/session/:rolePlayId`, `/play`, `/check-in`, `/reward`) sits outside the teacher layout: no teacher navigation, only the mode or title, the scene counter and "Exit session". Teacher messages (toasts) are cleared when it opens. "Exit session" asks for confirmation; ending early is saved to Reports.
- **Reason:** fewer things on screen for the child (U5, calm design); the child cannot wander into teacher screens; a stray tap does not end the session (error prevention).

### D2.19 How the four modes behave
- **Chosen:** Echo shows every line at once and the cue "Your turn: say it after your teacher". Dialogue reveals lines one at a time with "Next line"; "Your turn" appears on the child's line. Character shows the other character's lines but replaces the child's with "(Say it in your own words)". Exploration shows only the place (no characters, no lines) and three hints on request: look, sentence starter, example answer.
- **Recommended mode:** the easiest mode the child has not finished yet, taken from their past sessions, and selected by default so "Start" is one tap. Modes finished before are marked "Done before".
- **Reason:** follows the paper's easy-to-hard progression (Sec. 5) and makes it visible (U6); hints only on request keep Exploration open-ended (U10).

### D2.20 Comfort Bar and breaks
- **Chosen:** Pause, Sound and Motion are single taps, show their state in words ("Sound: On"), and use `aria-pressed`. "I need a break" is the largest control (64 px tall, 256 px wide). Pause and "I need a break" open the same calm overlay (titles "Paused." / "Break time."); sound fades out and pictures stop while it is open. The overlay offers "I'm ready", "Go on with sound off" (only when sound was on) and "End session"; Escape works like "I'm ready". The Comfort Bar stays at the bottom of the screen at every width.
- **Sound:** a soft hum made in the browser (Web Audio), quiet and fading in and out; it never starts until a person turns sound on (calm preset). Turning sound on uses the child's own level, or "Low" if the profile has sound off; motion on uses the child's level, or "Gentle".
- **Change from W11:** the wireframe's "Keep sound off" was renamed "Go on with sound off" because it also resumes the session.

### D2.21 Session events and the report
- **Chosen:** each break or pause is stored with its scene, time since start, how long it lasted, how it ended, and whether sound or moving pictures were on at that moment; sound and motion changes, hints and ending early are stored too. Like / Not for me is stored per scene. The report lists every scene in order; scenes with a break or pause get a thicker outline and the words "Needed a rest". The suggestion panel proposes Sound: Off when a break happened with sound on (or sound was turned off), and Motion: Still likewise; it only offers changes that differ from the current Comfort Profile, so after "Update Comfort Profile" it says the profile already has them.
- **Demo data:** four fictional past sessions (Ahmed x2, Sara, Zainab) so Reports is not empty; saved data from earlier builds gets them added on load without losing the teacher's changes.
- **Reason:** FR5 and task T3 ("find the paused scene"): the scene is named in words, not only marked by colour (UR6).

### D2.22 Leaving the session
- **Bug found by testing and fixed:** "Finish" on the reward screen first reset the live session, which made the screen jump back to the mode picker instead of the student list. Leaving a session now only forgets the saved copy of the live session; the next visit starts fresh at the mode picker.

### D2.23 Before vs After page
- **Chosen:** one tab per problem (U1-U10) and per gap (Gap 1 child's comfort and voice, Gap 2 picture style), following the ARIA tabs pattern; the chosen tab is kept in the address (`/compare?item=u9`) so the report and the demo can link to one comparison. Left: the paper screenshot, unchanged, with numbered markers drawn by the page beside each problem and a numbered list under it. Right: a screenshot of the matching GenRole+ screen, what changed, and "Open this screen". Requirement chips and the paper's citation and licence are shown on the page.
- **Why markers are drawn by the page:** the paper is CC BY-NC-ND 4.0, which allows sharing the figures (also in part) with credit but not sharing changed versions, so the images stay unedited and the markers are a separate layer. The annotated images from Milestone 1 stay in the private repo.
- **Why static "After" screenshots:** they show exactly the state that fixes the problem (for example the break screen open) without setting anything up; "Open this screen" leads to the live screen. They are re-taken with `docs/figures/_source/capture_after_screens.py` when screens change (v2).
- **Demo role play:** a ready-made, approved canteen role play for Ahmed (`demo-ahmed-canteen`, reward "Train sticker", formal line already simplified) so the session screens can be opened straight away from this page, from Ahmed's profile, and in the group's evaluation.

### D2.24 Accessibility pass
- **Chosen:** automated audit with axe-core (WCAG 2.0-2.2 A and AA rules plus best practice) on 19 screens and states, a keyboard-only walkthrough, a reduced-motion check and the earlier touch-target check. Two problems found and fixed: the "Create role play" buttons had a screen-reader name that did not contain their visible words (WCAG 2.5.3 Label in Name), and the script step jumped from h1 to h3 (heading order). The keyboard walkthrough found that closing the break screen lost keyboard focus; focus now returns to the button that opened it. Details in `ACCESSIBILITY.md`.

### D2.8 Touch target check
- An automated check (Playwright) measured every visible button, link and input on W01 and W02. Three were under 44 px tall (student-name links, the logo link, the breadcrumb link). The name links were removed (the "Open profile" button does the same job) and the other two were enlarged to 44 px. Only the hidden "Skip to main content" link remains small, which is expected until it receives keyboard focus.

---

## Phase 3 · Evaluation and v2

### D3.1 Deployment timing
- **Chosen (by the group, 21 Dec 2026):** deploy to Vercel at the end, after v2 is done. Before any v2 change, freeze v1 as the `v1` git branch so both versions can still be deployed and shown.
- **Options considered:**
  - Deploy v1 first and evaluate the live link (the original plan in D0.15). Not chosen: the group wanted to deploy once, at the end.
  - Screenshots of v1 only. Rejected: the `v1` branch costs nothing and keeps a live before version possible.
- **Consequences:** each evaluator runs v1 locally (`git checkout v1`, `npm install`, `npm run dev`); the kit's instructions say how.

### D3.2 Format of the evaluation kit
- **Chosen:** one Excel workbook (`docs/figures/evaluation-kit/GenRolePlus_Evaluation_Kit.xlsx`), one copy per evaluator, generated by a script so the walkthrough steps match the v1 code.
- **Options considered:**
  - Word or PDF sheets (common in coursework). Not chosen: five free-text documents are slow to merge on the deadline day.
  - Google Form. Not chosen: hard to fit a step-by-step walkthrough with four questions per step, and the answers leave the group's own files.
  - Excel workbook. Chosen: drop-downs keep answers consistent (Y/N, 0 to 4, rule IDs), the Summary tab counts automatically, and rows from five files can be pasted into one list.

### D3.3 Rules used in the heuristic evaluation
- **Chosen:** Nielsen's 10 heuristics plus six comfort and accessibility rules (C1 sensory control, C2 calm screens, C3 readable text, C4 target size, C5 plain words and labels, C6 keyboard and screen reader), taken from the Milestone 1 requirements (FR2, UR1 to UR3, UR6) and WCAG 2.2.
- **Options considered:**
  - Nielsen's 10 only (industry standard). Not chosen alone: it does not cover the sensory needs that are the project's main research gap.
  - Shneiderman's 8 golden rules. Not chosen: they overlap Nielsen's heuristics heavily, and Nielsen's set has the standard severity scale.
- **Consequences:** findings can be traced back to the Milestone 1 requirements in the report.

### D3.4 Walkthrough tasks and order
- **Chosen:** the three Milestone 1 tasks with concrete goals: T1 changes Bilal's profile (every setting differs from his current one, so each control is used), T2 is Sana's canteen role play for Ahmed from the Milestone 1 scenario, T3 runs the ready-made canteen role play with a break in Scene 2 while sound is on, then finds that scene in the report. Walkthroughs come before the heuristic pass, so evaluators meet each task with fresh eyes.

### D3.5 No outside participants in Milestone 2
- **Chosen (by the group, confirmed 21 Dec 2026):** all evaluation is done by the five members (D0.12). No teachers, therapists, children or parents take part, not even a small remote test.
- **Options considered:**
  - Test with 3 to 5 special-education teachers in Rawalpindi or Islamabad, with consent, think-aloud and SUS (what the brief asks for and what Milestone 1 Section 2.1 promised). Not chosen: no time on the deadline day, no consent process ready, no contact with a centre, and no deployed link yet.
  - A middle option: 1 to 3 teachers do T1 to T3 remotely and fill in SUS. Not chosen: same reasons; too little evidence to be worth the risk.
- **Consequences:** the report states that the Milestone 1 promise was not kept and why; UR5 (SUS at least 80) cannot be measured; a possible mark deduction on Task 3. The full reasoning and a plan for including outside users later are in `FUTURE.md`.

### D3.6 Ahmed's demo sound starts at Low
- **Chosen:** in the demo data Ahmed's Comfort Profile has Sound: Low instead of Off (`src/data/students.js`). This change is part of v1 (made before the `v1` branch), because the evaluators' T3 walkthrough depends on it.
- **Why:** with Sound: Off the Milestone 1 scenario 2 could not be played in full: the break happened with sound off, so the session report had nothing to suggest and "Update Comfort Profile" never appeared. With Low, a break in Scene 2 happens while sound is on, the report suggests "Sound: Off", and the teacher saves it in one click, as in the scenario.
- **Options considered:** keep Off and ask the evaluator to turn sound on first (rejected: an extra, unnatural step and the "Update Comfort Profile" step still could not be tested); add a second demo child (rejected: more data to explain for no gain).
- **Consequences:** browsers that already hold saved demo data keep the old value until "Reset demo data" (the kit tells evaluators to reset first). The static "After" screenshots on the Before vs After page still show Ahmed with sound off; re-take them with `capture_after_screens.py` in the final v2 pass.

(Add decisions here: which problems were fixed, and why others were not.)

---

## Phase 4 · Report and presentation

(Add decisions here.)
