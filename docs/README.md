# GenRole+ documentation

These docs hold the full context of the GenRole+ project (CS-261 HCI, Complex Engineering Activity, Milestone 2). They exist so the work can continue from any new chat or by any group member without the original conversation.

## Read order for a new chat or a new team member

1. `private/RESUME_HERE.md` (private repo): where the work stands and the exact next step. Start here if you have access.
2. `PROBLEM_STATEMENT.md`: what GenRole is, what is wrong with it, and what GenRole+ changes.
3. `M1_SUMMARY.md`: the requirements, users, tasks, principles and patterns fixed in Milestone 1. Milestone 2 must follow these.
4. `M2_BRIEF.md`: what Milestone 2 asks for, with a checklist of every submission item.
5. `PLAN.md`: phases, tasks and their status.
6. `DECISIONS.md`: every decision with the options considered and why the others were rejected.
7. `DESIGN_SPEC.md`: navigation map, interaction flows, screens, design tokens and requirement traceability.
8. `FILE_TREE.md`: the app's folder structure and what each file does.
9. `EVALUATION.md`: the usability evaluation method, findings and the v1 to v2 improvements.
10. `PHOTO_CREDITS.md`: where the scene photos come from (AI-generated, no real people).
11. `ACCESSIBILITY.md`: accessibility checks (automated audit, keyboard, motion, sizes) and their results.
12. `FUTURE.md`: why no outside users took part in Milestone 2, what that costs, and how teachers (and later children) could be included.

## Public and private docs

| Location | Git repo | Visibility | Contents |
|---|---|---|---|
| `docs/` | `HuMzAHCodes/GenRole` | Public | Design and decision docs that are safe to share |
| `docs/private/` | `HuMzAHCodes/GenRole_Docs` | Private | Status, group details, contributions, progress log, report notes, Milestone 1 report source and assets |

`docs/private/` is listed in the app's `.gitignore`, so it never reaches the public repo. It is its own git repo and is pushed only to `GenRole_Docs`.

## Keeping the docs current

- After every finished step, update `private/RESUME_HERE.md` (status and next step) and add a line to `private/PROGRESS_LOG.md`.
- Every new decision goes into `DECISIONS.md` under its phase, with the options considered.
- When a submission item is done, tick it in `M2_BRIEF.md`.
