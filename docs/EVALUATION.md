# Usability evaluation (Task 3)

## Method (decided, see DECISIONS.md D0.12)

Expert-based evaluation by the 5 group members, each working alone on the deployed v1, then merged.

1. **Heuristic evaluation** (Nielsen, 1994): each evaluator walks through every screen and records problems against Nielsen's 10 heuristics plus our accessibility and autism rules (WCAG 1.4.2, 2.2.2, 1.4.3, 2.5.5; UK Home Office autism guidance). Severity 0-4 (Nielsen's scale).
2. **Cognitive walkthrough** (Wharton, Rieman, Lewis & Polson, 1994) of tasks T1, T2 and T3. At each step the evaluator answers the four standard questions:
   1. Will the user try to achieve the right effect?
   2. Will the user notice that the correct action is available?
   3. Will the user associate the correct action with the effect they want?
   4. If the correct action is performed, will the user see that progress is being made?
   The evaluator takes the persona's point of view (Sana for teacher steps; Sana and Ahmed for child-facing steps).

Evaluators are recorded as E1-E5 in public docs. The name mapping is in `private/CONTRIBUTIONS.md`.

**Rule:** every finding must come from a member's filled sheet. Nothing is invented or estimated.

## Limitation (must appear in the report)

No representative users (special-education teachers or children) took part. The group chose expert methods so as not to involve people outside the group (D3.5, confirmed 21 Dec 2026). This changes a Milestone 1 commitment: the Milestone 1 report (Section 2.1) said the prototype would be tested with special-education teachers or therapists in Islamabad or Rawalpindi, and UR5 (SUS at least 80 from teachers) cannot be measured without them. Expert methods find many interface problems but can miss problems that real teachers and children would hit. The reasons, and a plan for testing with teachers later, are in `FUTURE.md`.

## Evaluation kit

Ready (21 Dec 2026): `docs/figures/evaluation-kit/GenRolePlus_Evaluation_Kit.xlsx`, built by `docs/figures/_source/evaluation_kit.py`. One workbook with instructions, severity scale, the 16 rules (Nielsen H1-H10 plus comfort and accessibility rules C1-C6), a screen checklist, walkthrough sheets for T1-T3 with the exact action sequence, a heuristic findings log and a summary tab. Details in `docs/figures/evaluation-kit/README.md`.

### Procedure

1. Each member runs v1 locally (`git checkout v1`, `npm install`, `npm run dev`) and resets the demo data.
2. Part A: cognitive walkthroughs CW_T1, CW_T2, CW_T3, in order, without resetting in between.
3. Part B: reset the demo data again, then heuristic evaluation of every screen on the Screens tab (two passes), one problem per row in Heuristic_Log.
4. Members work alone and do not discuss findings until all five files are in.
5. Each member sends `E#_GenRolePlus_Evaluation.xlsx` and their screenshots to the evaluation coordinator.

### Merging

1. Copy every row from the five Heuristic_Log tabs and every walkthrough step marked "Yes" into one list.
2. Group rows that describe the same problem; keep the clearest wording and the screenshot.
3. For each merged problem record which evaluators found it (E1-E5) and the mean of their severity ratings.
4. Fill in the Findings table below, sorted by mean severity, then by number of evaluators.

## Findings

(To be filled after the sheets come back.)

| ID | Problem | Screen | Heuristic / walkthrough question | Found by (E1-E5) | Mean severity | Fix in v2? |
|---|---|---|---|---|---|---|

## Improvements in v2

(At least two, each with before and after screenshots.)

| ID | Finding fixed | Change made | Before (v1) | After (v2) |
|---|---|---|---|---|
