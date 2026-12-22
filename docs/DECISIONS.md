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
- **Replaced on 21 Dec 2026 by D3.7 ("Forest green and ivory").** Kept here as the record of the first choice.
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
- **Chosen:** Pause, Sound and Motion are single taps, show their state in words ("Sound: On" in v1; the Comfort Profile's own words such as "Sound: Low" since v2, D3.14), and use `aria-pressed`. "I need a break" is the largest control (64 px tall, 256 px wide). Pause and "I need a break" open the same calm overlay (titles "Paused." / "Break time."); sound fades out and pictures stop while it is open. The overlay offers "I'm ready", "Go on with sound off" (only when sound was on) and "End session"; Escape works like "I'm ready". The Comfort Bar stays at the bottom of the screen at every width.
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
- **Update (21 Dec 2026):** a group member had already deployed `main` to Vercel (`gen-role.vercel.app`) without telling the group, so the live link exists now. The UI was also changed before anyone evaluated (D3.7 to D3.9), so the `v1` branch first made at commit `11fee70` is moved to the commit with the finished UI. Evaluation starts only after that move; nothing evaluated is changed afterwards except as a v2 improvement.
- **Update (21 Dec 2026, evening):** `v1` was moved to `711ebd1` (UI refresh). One more UI change is planned before the evaluation (remove the footer, move "Reset demo data" into the navigation), after which `v1` moves once more. Vercel built `711ebd1` successfully on both projects, but the live links kept serving the older build, so production has to be promoted in the Vercel dashboard (Deployments > Promote) and `main` set as the production branch.
- **Update (22 Dec 2026):** the footer change (D3.12) is done and `v1` was moved to it (`62b61c4`). `v1` is now frozen for the evaluation. After the push, both live links serve `62b61c4`.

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
- **Consequences:** browsers that already hold saved demo data keep the old value until "Reset demo data" (the kit tells evaluators to reset first). The static "After" screenshots on the Before vs After page were re-taken on 21 Dec (see D3.7) and now show Ahmed with Sound: Low.

### D3.7 Colour theme changed to "Forest green and ivory"
- **Chosen (by the group, 21 Dec 2026, before any evaluation):** primary #1F4D2B, hover #163820, soft #E6EFE6 with text #163820, ivory page #FBF7EA, white surfaces, ink #1B1F1C, muted ink #4F544F, control border #6E7F70, divider #DEDDD3; the peach turn accent #E5A982 with #4D2A14 text is kept. Full table with contrast values in `DESIGN_SPEC.md`.
- **Why:** the group found "Dusty blue" (D2.1) dull. Green and peach sit opposite each other on the colour wheel, so the "Your turn" cue stands out without a bright colour, and the warm ivory page ties both together.
- **Options considered:**
  - "Soft sage" (primary #4A6B4F, page #F4F6F1). Tried on screen and not chosen: the group preferred a deeper green with an ivory page.
  - Keep "Dusty blue". Rejected by the group.
- **Checked:** every text pair is at least 4.5:1 and every control border at least 3:1 (lowest: control border on primary-soft 3.62:1). The peach is only 1.90:1 against the page, which is acceptable because the cue always carries the words "Your turn" (colour is never the only signal, UR6). Only the THEME block in `src/index.css` changed (D2.9).
- **Consequences:** every screenshot taken before 21 Dec is out of date. The 12 "After" pictures on the Before vs After page were re-taken on 21 Dec after D3.11 with `docs/figures/_source/capture_after_screens.py` (rewritten for Windows, the side navigation, the new skill step and the themed drop-down), and the U2 text there now describes the new skill step. The report screenshots (`screens-v1/`) are re-taken once the UI is frozen.

### D3.8 Dashboard layout: side navigation on laptops
- **Chosen (by the group, 21 Dec 2026, before any evaluation):** from laptop width (1024 px) up, the teacher screens use a fixed side navigation (logo; Students, Create, Reports with an icon beside each word; Before vs After and the teacher's name at the bottom) and a main panel. Below 1024 px the top navigation stays; it is sticky on tablets (768 to 1023 px) and scrolls away on phones, where it wraps to three rows (149 px) and would cover a fifth of the screen. The child session screens are unchanged and still show no teacher navigation (D2.18).
- **Why:** the group wanted the familiar "dashboard" look of teacher tools, with the sections always in view.
- **Options considered:**
  - Keep the top bar and make it sticky (done first on 21 Dec). Replaced by the side navigation on laptops; kept for tablets.
  - Hide the navigation behind a menu button on phones. Rejected: hidden navigation is harder to discover, and there are only three sections.
- **Checked:** the navigation structure in Milestone 1 Section 3.5 (three areas, at most one level deep, a linear 4-step wizard) and the navigation map D01 are unchanged; only where the links are drawn changed. Keyboard focus is never hidden under the sticky tablet bar (`scroll-padding-top`, WCAG 2.4.11). The wireframes (W01 to W15) still show the top bar; the report presents them as the initial design and this decision as a refinement in the high-fidelity prototype.

### D3.9 Simpler skill step and plainer buttons
- **Chosen (by the group, 21 Dec 2026, before any evaluation):**
  - Skill step (W03): the seven group filter buttons ("All groups", "Basic Communication" ...) are removed, because the group headings already show the groups. The search box stays. The "N skills shown" line appears only while searching (and now says "1 skill", not "1 skills"). "Add your own skill" moves from a separate column to a button beside the search box.
  - "Create role play" buttons on the student card and the student profile: the decorative sparkle icon is removed; plain text only.
- **Why:** the group found the skill step too busy. Each removed item repeated something already on the screen.
- **Options considered:** remove the search box (the group's first idea). Rejected: Milestone 1 commits to it (FR7 "grouped cards with search", feature F3, the "Card grid with search" pattern, and Sana's scenario, where she types "needs"), and the T2 walkthrough uses it.
- **Checked:** "Add your own skill" stays visible at the top of the step, so the original GenRole problem of a hidden custom-skill box (U2) does not come back. The "Generate" button in step 2 still has its sparkle icon.

### D3.10 Skill step shows one group at a time
- **Chosen (by the group, 21 Dec 2026, before any evaluation):** on Create step 1 (W03), the six group names stay visible in a list on the left and only the chosen group's five skills are shown on the right (ARIA tabs: up and down arrows, Home, End). The list opens on the group of the chosen skill, otherwise the group of the child's goal, otherwise Basic Communication; a tick marks the group that holds the chosen skill. A "Suggested: (child)'s goal" card directly under the Child drop-down offers the child's goal from their profile in one click (shown only when the goal matches a listed skill; 44 px tall to save height). While the teacher types in the search, the matching skills from all groups replace the list. "Step X of 4" moved onto the title line, and the space under the step bar and above the Back/Next row shrank from 32 to 24 px, in all four steps to save height.
- **Why:** even after D3.9 the step showed all 30 skills and felt crowded. Now it shows five, and the whole step, including "Next", fits on a 1366 x 768 laptop screen without scrolling (measured at 1280 x 800, 1366 x 768, 1536 x 864 and 1920 x 1080).
- **Options considered:**
  - Collapsible groups (accordion). Rejected: Milestone 1 criticised GenRole for "four groups collapsed" (U2); here every group name stays visible and one click away.
  - Splitting the step into "child" and "skill" steps. Rejected: changes the 4-step wizard Milestone 1 promised and adds a click without removing anything.
  - Smaller cards with all 30 shown. Rejected: still 30 items on the screen.
- **Checked:** FR7 is still met (grouped cards, search, "Add your own skill"). The T2 walkthrough path (search "needs", pick the card, Next) works unchanged; its first expected response now mentions the suggestion and the group list. Cost: a skill in another group takes one more click, or a search.

### D3.11 Themed drop-down for choosing the child
- **Chosen (by the group, 21 Dec 2026, before any evaluation):** the Child drop-down on Create step 1 uses our own `SelectMenu` component instead of the browser's `<select>`: white list with the theme border, pale green highlight, the chosen child in bold with a tick, the same 48 px height and error style as before.
- **Why:** the browser draws the open list of a native `<select>` itself (bright system blue on Windows), which clashed with the theme and cannot be restyled with CSS in most browsers.
- **Options considered:**
  - Keep the native `<select>` (most robust, free keyboard and screen reader support). Not chosen: the group wanted the list in the theme colours.
  - Chrome's new styleable select (`appearance: base-select`). Rejected: only in recent Chrome, so Firefox and Safari users would still see the system list.
  - A drop-down library (for example Headless UI). Rejected: a new dependency for one control.
- **Checked:** follows the WAI-ARIA "select-only combobox" pattern (label, `aria-expanded`, `aria-activedescendant`, `aria-selected`): arrow keys, Home, End, Page Up/Down, Enter, Space, Escape, Tab and type-ahead letters all work, focus stays on the control, a click outside closes it, errors still set `aria-invalid` with the message linked. Tested with mouse and keyboard; no console errors.

### D3.12 No footer; "Reset demo data" in the navigation
- **Chosen (by the group, 22 Dec 2026, before any evaluation):** the teacher screens have no footer. "Reset demo data" moved into the side navigation (bottom area, between "Before vs After" and the teacher's name) and, on phones and tablets, into the top bar next to "Before vs After". The note "Demo data is stored only in this browser" moved into the reset confirmation. The side navigation's white column now runs the full page height, with its contents staying in view while scrolling.
- **Why:** the group found the footer unnecessary; it only held the prototype note and the reset link.
- **Options considered:** removing the reset completely. Rejected: the evaluation kit and the walkthroughs start from reset demo data, and a teacher trying the demo needs a way back to the starting example.
- **Checked:** at 390, 768 and 1366 px exactly one reset button is visible, the confirmation appears, Bilal's changed profile returns to the starting values, there is no sideways scrolling and no console errors. Kit instruction 4 now says where the button is.

### D3.13 Who carries out the evaluation
- **Chosen (by the user, 21 Dec 2026):** route B. Claude (Anthropic), an AI assistant, carries out the heuristic evaluation and the T1 to T3 walkthroughs on v1 with the evaluation kit and proposes findings with severities and screenshots. Muhammad Hamza Haider checks every proposed finding in the prototype and accepts, changes or rejects it. Only accepted findings are reported.
- **Why:** the group could not wait for five separate evaluations on the deadline day.
- **Options considered:**
  - Route A: a group member fills in the kit alone. Not chosen by the group.
  - The original plan (D0.12): all five members evaluate alone, then merge. Not possible in the time left.
  - Making up findings, or presenting the AI's inspection as a human expert's. Rejected: both would misrepresent the evaluation.
- **Consequences:** the report discloses the AI assistance once, in a "Use of AI tools" paragraph at the end (text agreed with the user, kept in the private `REPORT_OUTLINE.md`), and the evaluation section names its method accurately. The report states how many proposed findings were accepted, changed and rejected. This adds to the limitation in D3.5: one AI-assisted inspection with one human reviewer finds fewer problems than several independent evaluators would.

### D3.14 Which findings v2 fixes
- **Chosen (22 Dec 2026):** v2 fixes F01, F03, F04 and F05 (improvements I1 to I4 in `EVALUATION.md`), on `main`; `v1` stays at `62b61c4`.
- **Why:** these are the accepted findings rated 2 or 3 that the code alone can fix. F01 is the only accepted severity 3: the teacher's typed words were lost and the child saw the old line. F03, F04 and F05 each fail a walkthrough or error-prevention question on a main task (T3, T3, T1).
- **Not fixed:**
  - F06 (reward picture, severity 2): needs a set of reward pictures that match what teachers type; left as future work.
  - F07 to F12 (severity 1, cosmetic): low priority on Nielsen's scale; listed as future work in the report.
  - F02: during the v2 work the assistant found that its description was wrong (step 2 already shows a warning). It was rewritten, re-rated from 3 to 1 and sent back to the reviewer, who accepted it at 1; not fixed in v2 (cosmetic).
- **How each fix works:**
  - I1: an open line is saved with the approval and the message says so; an empty open line stops the approval with a plain message. Rejected: blocking approval until every line is closed (one more step for the common case where the teacher simply forgot Enter).
  - I2: the break screen asks "End this session?" in place, with "Keep the break" focused. Rejected: opening the header's separate dialog on top of the break dialog (two stacked dialogs, and focus has to come back twice).
  - I3: the Comfort Bar shows the Comfort Profile's level words. Rejected: changing the profile to On / Off (it would lose Low and Gentle, which the profile needs).
  - I4: the save bar sticks to the bottom of the window only while there are unsaved changes. Rejected: saving each change at once (the profile is a draft by design so a teacher can discard, D2 error prevention).
- **Checked:** at 1280 x 800 and 390 x 844: open-line approval and empty-line stop, Cancel leaves nothing pending, the session shows the edited line; break confirmation with Escape and "Keep the break"; Comfort Bar labels after each toggle; save bar in view after a change and back in place after Save; no console errors.


---

## Phase 4 · Report and presentation

### D4.1 No browser pop-ups: "Reset demo data" uses the toast
- **Chosen (by the user, 23 Dec 2026, on `main` only):** the app shows no browser alert, confirm or prompt. The only one was the `window.confirm` before "Reset demo data" (D3.12). It was removed: the reset happens on the click and the shared toast says "Demo data reset to the starting example (stored only in this browser)". No new component; `showToast` is reused. `v1` keeps the confirmation, so the evaluation kit's "press OK" still matches the version it was written for.
- **Why:** browser pop-ups do not follow the app's look or wording, and the user asked for the existing toast to be used everywhere.
- **Trade-off:** the confirmation step is gone, so a stray click resets the demo data at once, with no undo. The data is only demo data in this browser, and the button sits apart from the main sections at the bottom of the navigation. Not chosen for now: an Undo button in the toast (the toast would need a button and a longer visible time).
- **Checked:** see `PROGRESS_LOG.md` (23 Dec 2026).
