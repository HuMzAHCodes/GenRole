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

### D1.1 Prototyping technique for initial design (planned)
- **Planned:** digital low-fidelity greyscale wireframes (boxes, labels, no colour), exported as images.
- **Options to weigh in the report:** paper sketches (fastest, but hard to keep consistent and share), Balsamiq / Figma wireframe kits (industry standard for low-fi), digital low-fi wireframes.
- **Reason:** quick and cheap to change, keeps attention on layout and flow before visual design, easy to place in the report next to the final screens.

---

## Phase 2 · Interactive prototype

(Add decisions here as they are made.)

---

## Phase 3 · Evaluation and v2

(Add decisions here: which problems were fixed, and why others were not.)

---

## Phase 4 · Report and presentation

(Add decisions here.)
