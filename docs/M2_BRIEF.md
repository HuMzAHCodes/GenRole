# Milestone 2 brief and submission checklist

**Course:** CS-261 Human and Computer Interaction, Military College of Signals, NUST (BESE 29 ABC)
**Activity:** Complex Engineering Activity, "Research-Informed Design and Evaluation of an Interactive System"
**Milestone 2:** Interactive Interface Development and Evaluation
**CLO 4 (P4):** Produce interfaces of interactive systems using HCI principles and tools. **PLO 5:** Modern Tool Usage. **Total marks:** 20
**Due:** Monday, 21 December 2026 (deadline will not be changed). Copied reports get zero.

The instructor confirmed that the prototype can be either a Figma prototype or a basic React frontend web app. We chose React (see `DECISIONS.md`).

## Tasks (paraphrased from the brief)

### Task 1: Navigation design and initial prototyping
- Design the navigation structure and interaction flows for the major user tasks from Milestone 1.
- Make initial wireframes or sketches with a suitable prototyping technique and justify it.

### Task 2: Interactive interface development
Turn the initial design into a high-fidelity interactive prototype. It must:
- have meaningful screens with good layout, information organisation and components;
- support interactive completion of the major user tasks (T1-T3);
- implement the usability principles, design rules and patterns adopted in Milestone 1;
- address accessibility and the needs of diverse users;
- show meaningful interaction, not a collection of static screens.

Also compare the new interface with the existing system in the paper, showing how the changes address the research gap or usability limitation.

### Task 3: Usability evaluation and iterative improvement
- Evaluate the prototype with actual users representative of the intended user group, using suitable techniques. (Our approach: see `EVALUATION.md` and `DECISIONS.md` Phase 3.)
- Document findings and justify the techniques.
- Implement at least two interface improvements based on the findings, with before-and-after comparisons.

## Important instructions
- Continue the proposed system from Milestone 1; justify any change to requirements or design decisions.
- Any interface design or prototyping tool is allowed.
- Full app development, backend and database integration are not required.
- Findings must be supported by evidence; get participant consent and keep privacy and confidentiality.
- Reimplementing the paper's system is not required; figures and screenshots from the paper may be used for the comparison.
- Cite all sources.

## Final presentation and demonstration
- Demonstrate the final interactive prototype, explain how it addresses the gap in the existing system, and present the improvements made after evaluation.
- All group members must take part and justify their individual contributions.

## Submission checklist (single PDF report)

| # | Item | Where it comes from | Status |
|---|---|---|---|
| 1 | Navigation structure and interaction flows | `docs/figures/diagrams/` D01-D04, `DESIGN_SPEC.md` | Done (Figma file shared) |
| 2 | Initial wireframes and justification of the prototyping technique | `docs/figures/wireframes/` W01-W15, `DECISIONS.md` D1.1 | Done (Figma file shared) |
| 3 | Final high-fidelity prototype screenshots and an accessible link | Vercel deployment of v2 | Not started |
| 4 | Evidence of the Milestone 1 principles, rules and patterns | Annotated screenshots, traceability table in `DESIGN_SPEC.md`, `ACCESSIBILITY.md` | Traceability and accessibility checks done; report section to write |
| 5 | Comparison of the existing system and GenRole+ | Paper screenshots (U1-U10) vs new screens; in-app "Before vs After" page | App page done (`/compare`); report section to write |
| 6 | Usability evaluation techniques, justification and findings | `EVALUATION.md`, `figures/evaluation-kit/` | Kit ready; sheets to be filled by E1-E5 |
| 7 | Before-and-after comparisons of at least 2 improvements | v1 and v2 deployments, `EVALUATION.md` | Not started |
| 8 | Individual contribution of each member | `private/CONTRIBUTIONS.md` | Not started |
| 9 | Presentation and live demo | Slides (optional), stable deployment | Not started |
