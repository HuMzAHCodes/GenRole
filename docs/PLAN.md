# Plan

Deadline: Monday 21 December 2026. Status markers: `[ ]` not started, `[~]` in progress, `[x]` done.

## Phase 0: Project setup and context docs
- [x] Decide prototype technology (React + Vite + Tailwind, hosted on Vercel)
- [x] Decide evaluation approach (expert-based, option 3)
- [x] Create GitHub repos: `HuMzAHCodes/GenRole` (public, app + public docs) and `HuMzAHCodes/GenRole_Docs` (private, `docs/private/`)
- [x] Write public and private docs
- [x] User connects both folders to GitHub and pushes (commands in `private/RESUME_HERE.md`)

## Phase 1: Navigation design and low-fidelity wireframes (Task 1)
- [x] Navigation map (D01)
- [x] Interaction flow diagrams for T1, T2, T3 (D02-D04)
- [x] Low-fidelity greyscale wireframes W01-W15 (SVG + PNG in `docs/figures/wireframes/`)
- [x] Justification of the prototyping technique (`DECISIONS.md` D1.1)
- [x] All SVGs pasted into the Figma file "GenRole+ Wireframes" (link in `private/RESUME_HERE.md` and `figures/README.md`)

## Phase 2: Interactive prototype v1 (Task 2)
- [x] Scaffold Vite + React + Tailwind project; design tokens; shared state with localStorage (chunk A)
- [x] Mock data: students, skills, generated scenes, scripts
- [x] Scene art: own SVG illustrations in cartoon, realistic and sketch styles, plus AI-generated photos for "Real photo" (D2.17)
- [x] Teacher screens: student list and Comfort Profile (chunk A), the 4-step wizard + approved screen (chunk B), report list + session report (chunk C)
- [x] Child screens: mode picker, role play (Dialogue, Echo, Character, Exploration), Comfort Bar, break screen, Like / Not for me, check-in, reward (chunk C)
- [x] "Before vs After" comparison page (paper screenshots vs new screens) (chunk D)
- [x] Accessibility pass: contrast, target sizes, labels, focus states, reduced motion (chunk D, `ACCESSIBILITY.md`)
- [x] Ahmed's demo sound set to Low so scenario 2 plays in full (D3.6; part of v1)
- [x] UI refresh before evaluation: theme, side navigation, simpler skill step, themed drop-down, new After pictures (D3.7-D3.11)
- [x] Last UI change: teacher footer removed, "Reset demo data" moved into the navigation, kit wording updated (D3.12)
- [x] Freeze v1 as the `v1` branch before any v2 change (`v1` = `62b61c4`, frozen 22 Dec 2026, see `DECISIONS.md` D3.1)
- [x] Report screenshots of v1: 33 PNGs in `docs/figures/screens-v1/` (`capture_report_screens.py`)

## Phase 3: Expert usability evaluation and v2 (Task 3)
- [x] Evaluation kit: heuristic evaluation sheet + cognitive walkthrough sheet for T1-T3 (`docs/figures/evaluation-kit/`)
- [x] Decide on outside participants: none in Milestone 2 (D3.5, reasoning and later plan in `FUTURE.md`)
- [x] Inspection of v1, route B (D3.13): T1-T3 walkthroughs, 16 rules on every screen, automated checks; 12 findings proposed (`EVALUATION.md`, `docs/figures/findings-v1/`)
- [x] Review of the 12 findings: all accepted at the proposed severity (22 Dec 2026), recorded in `EVALUATION.md`
- [x] F02 re-review: description corrected and re-rated 3 to 1; accepted at 1 in the second review
- [x] Four improvements on `main` (v2): I1-I4 for F01, F03, F04, F05 (D3.14)
- [x] Before/after screenshots for each improvement (`findings-v1/`, `improvements-v2/`)

## Phase 4: Report and presentation
- [ ] Report in the Milestone 1 template (cover, Times New Roman, page border), all 9 checklist items in `M2_BRIEF.md`
- [ ] Humanizer pass over the report text
- [ ] Save .docx and .pdf to the CEA folder
- [~] Deploy v2 (`main`) and v1 (`v1` branch) to Vercel; add the links to the README and the report (`main` is live at `gen-role.vercel.app` and serves `62b61c4` since 22 Dec)
- [ ] Optional demo slides; freeze a stable deployment before the demo
