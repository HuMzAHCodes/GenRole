# GenRole+

A comfort-aware redesign of GenRole, a generative-AI tool that helps special-education teachers prepare personalised role-play lessons for autistic children.

GenRole+ is the interactive prototype for Milestone 2 of the CS-261 Human and Computer Interaction Complex Engineering Activity (Military College of Signals, NUST). It builds on:

> Li, Y., Zeng, K., Zong, J., Zhang, Y., Deng, H., Wang, L., & Tong, X. (2026). GenRole: Personalizing role play for educators supporting autistic students' social interaction learning. CHI '26. https://doi.org/10.1145/3772318.3791948

## What GenRole+ adds

- A Comfort Profile for each child (sound, motion, visual style, text size) with a calm preset by default
- A Comfort Bar on every role-play screen (Pause, Sound, Motion, "I need a break")
- Child feedback: Like / Not for me on each scene and a feelings check-in
- A session report for the teacher
- A redesigned teacher flow: student list, skill cards with search, a 4-step wizard, and the script as editable scene cards

This is a frontend-only prototype. AI generation is simulated with prepared content, and data is stored in the browser (use "Reset demo data" in the footer to start again).

## Build status

| Chunk | Screens | Status |
|---|---|---|
| A | Students (W01), Student profile + Comfort Profile (W02) | Done |
| B | Create wizard (W03-W07) | Done |
| C | Child session (W08-W13) and session report (W14) | Done |
| D | Before vs After (W15), accessibility pass | Done |

## Run locally

Needs Node.js 20 or newer.

```powershell
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

Other commands: `npm run build` (production build into `dist/`), `npm run preview` (serve the build), `npm run lint`.

## Before vs After page

`/compare` shows each problem found in GenRole (U1-U10, Gap 1, Gap 2) as an unedited screenshot from the paper (Li et al., 2026, CC BY-NC-ND 4.0, in `public/compare/before/`) next to the GenRole+ screen that fixes it (`public/compare/after/`). The "After" screenshots can be re-taken with `docs/figures/_source/capture_after_screens.py`.

## Scene photos

The "Real photo" visual style uses `public/images/canteen.jpg`, `classroom.jpg`, `playground.jpg`, `library.jpg` and `room.jpg` (AI-generated, no real people; see `docs/PHOTO_CREDITS.md`). If a photo is missing, that scene shows the realistic drawing instead.

## Tech

Vite, React 19, React Router 7, Tailwind CSS 4, lucide-react icons. `vercel.json` sends every path to `index.html` so deep links work on Vercel.

## Live demo

Link will be added after deployment to Vercel.

## Documentation

See [`docs/README.md`](docs/README.md).
