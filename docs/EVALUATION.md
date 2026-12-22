# Usability evaluation (Task 3)

## Method (decided 21 Dec 2026, see DECISIONS.md D3.13; replaces the five-member plan of D0.12)

AI-assisted expert inspection of v1, with every finding checked by a group member:
- **Inspection:** Claude (Anthropic), an AI assistant, works through the evaluation kit on v1: every screen against the 16 rules, and the T1 to T3 walkthroughs. For each problem it records the screen, the rule or walkthrough question, a proposed severity (0 to 4) and a screenshot.
- **Review:** Muhammad Hamza Haider opens every proposed finding in the prototype and marks it accepted, severity changed, or rejected. Both the proposed and the final decision are kept in the findings list.
- **Reporting:** only accepted findings go into the Findings table and the report. The report says how many were proposed, accepted, changed and rejected, and discloses the AI assistance once, in a "Use of AI tools" paragraph at the end (wording in the private `REPORT_OUTLINE.md`). The evaluation section names the method as "AI-assisted heuristic evaluation and cognitive walkthrough, with every finding checked by a group member" and never describes the inspection as done by human expert evaluators.

1. **Heuristic evaluation** (Nielsen, 1994): every screen is checked against Nielsen's 10 heuristics plus our accessibility and autism rules (WCAG 1.4.2, 2.2.2, 1.4.3, 2.5.5; UK Home Office autism guidance). Severity 0-4 (Nielsen's scale).
2. **Cognitive walkthrough** (Wharton, Rieman, Lewis & Polson, 1994) of tasks T1, T2 and T3. At each step the four standard questions are answered:
   1. Will the user try to achieve the right effect?
   2. Will the user notice that the correct action is available?
   3. Will the user associate the correct action with the effect they want?
   4. If the correct action is performed, will the user see that progress is being made?
   The inspection takes the persona's point of view (Sana for teacher steps; Sana and Ahmed for child-facing steps).

**Rule:** every finding must be something that can be seen in v1 and must be checked by the reviewer. Nothing is invented or estimated, and no finding is reported without the reviewer's decision.

## Limitation (must appear in the report)

No representative users (special-education teachers or children) took part. The group chose expert methods so as not to involve people outside the group (D3.5, confirmed 21 Dec 2026). This changes a Milestone 1 commitment: the Milestone 1 report (Section 2.1) said the prototype would be tested with special-education teachers or therapists in Islamabad or Rawalpindi, and UR5 (SUS at least 80 from teachers) cannot be measured without them. Expert methods find many interface problems but can miss problems that real teachers and children would hit. The reasons, and a plan for testing with teachers later, are in `FUTURE.md`.

## Evaluation kit

Ready (21 Dec 2026): `docs/figures/evaluation-kit/GenRolePlus_Evaluation_Kit.xlsx`, built by `docs/figures/_source/evaluation_kit.py`. One workbook with instructions, severity scale, the 16 rules (Nielsen H1-H10 plus comfort and accessibility rules C1-C6), a screen checklist, walkthrough sheets for T1-T3 with the exact action sequence, a heuristic findings log and a summary tab. Details in `docs/figures/evaluation-kit/README.md`.

### Procedure

1. Run v1 (the frozen `v1` branch) and reset the demo data.
2. Part A: cognitive walkthroughs CW_T1, CW_T2, CW_T3, in order, without resetting in between.
3. Part B: reset the demo data again, then heuristic evaluation of every screen on the Screens tab, one problem per row, with a screenshot.
4. Merge duplicates (the same problem found in a walkthrough and in the heuristic pass becomes one finding).
5. The reviewer checks each finding in the prototype and records the decision.

## Findings

(To be filled after the inspection and the review.)

| ID | Problem | Screen | Heuristic / walkthrough question | Proposed severity | Reviewer decision | Final severity | Fix in v2? |
|---|---|---|---|---|---|---|---|

## Improvements in v2

(At least two, each with before and after screenshots.)

| ID | Finding fixed | Change made | Before (v1) | After (v2) |
|---|---|---|---|---|
