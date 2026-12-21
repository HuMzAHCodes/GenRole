# Evaluation kit (Milestone 2, Task 3)

`GenRolePlus_Evaluation_Kit.xlsx` is the expert evaluation workbook. Each of the five group members fills in their own copy, named `E#_GenRolePlus_Evaluation.xlsx` (for example `E3_GenRolePlus_Evaluation.xlsx`), working alone on GenRole+ v1.

## Tabs (in the order of work)

| Tab | What it is | Filled in by the evaluator? |
|---|---|---|
| Instructions | How to run v1, the order of work, rules, personas, references | Evaluator code, date, browser, app version |
| Severity | Nielsen's 0 to 4 severity scale with what each level means for GenRole+ | No |
| Heuristics | Nielsen's 10 heuristics (H1 to H10) plus 6 comfort and accessibility rules (C1 to C6) from the Milestone 1 requirements | No |
| Screens | Checklist of 15 screens and 6 dialogs or states, with how to reach each one | Checked (Y), notes |
| CW_T1, CW_T2, CW_T3 | Cognitive walkthrough of tasks T1 to T3: exact correct action sequence, the four standard questions per step | Y/N answers, failure story, severity, fix, own time |
| Heuristic_Log | One row per problem from the heuristic pass (50 rows; row 6 is a format example) | Every column except ID |
| Summary | Counts that fill themselves in (steps with problems, findings by severity and by rule) | No |

Yellow cells are for the evaluator. Grey cells are given text.

## Method

- Cognitive walkthrough: Wharton, Rieman, Lewis and Polson (1994). Personas Sana (teacher) and Ahmed (child) from Milestone 1.
- Heuristic evaluation: Nielsen (1994), severity scale 0 to 4.
- Walkthroughs are done first (fresh eyes), then the heuristic pass over every screen.

See `../../EVALUATION.md` for how the findings are merged, and `../../DECISIONS.md` (Phase 3) for why the kit is built this way.

## Regenerating

The step text matches the v1 code. If a screen or button label changes, edit `../_source/evaluation_kit.py` and run, from the repo root:

```
python docs/figures/_source/evaluation_kit.py
```

Needs Python 3 with `openpyxl`.
