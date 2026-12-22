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

Inspection done on 22 Dec 2026 on v1 (`v1` = `62b61c4`), at 1280 x 800, 768 x 1024 and 390 x 844. Walkthroughs T1 to T3 were completed in full. Automated checks on every screen found no control under 44 px, no text below its contrast threshold and no unnamed control; every empty-field case showed a plain-language error. 12 findings proposed. In the review (22 Dec 2026) all 12 were accepted at the proposed severity. Afterwards, while building v2, the assistant found that F02 had been described wrongly: step 2 does show a warning before a script is replaced. F02 was rewritten (the warning is passive and one click still replaces the edits) and its proposed severity lowered from 3 to 1; the reviewer looked at it again and accepted it at 1. Result: 12 proposed, 12 accepted, 0 changed, 0 rejected. Screenshots and the review workbook (`GenRolePlus_Findings_Review_v1.xlsx`, with steps to see each finding) are in `docs/figures/findings-v1/`, made by `docs/figures/_source/findings_v1.py`.

| ID | Problem | Screen | Heuristic / walkthrough question | Proposed severity | Reviewer decision | Final severity | Fix in v2? |
|---|---|---|---|---|---|---|---|
| F01 | A typed line that is not saved (Enter / "Save line") is dropped without a message when "Approve script" is clicked; the child sees the old line | W06 | H5; CW_T2 step 11 Q4 | 3 | Accepted | 3 | Yes (I1) |
| F02 | After "Back", step 2 warns that generating again replaces the edited script, but the note is passive: one click on "Generate" still replaces every edit, and it says "already edited" even with no edits (corrected description) | W04, W06 | H5 | 1 (was 3) | Accepted (second review) | 1 | No: cosmetic, future work |
| F03 | "End session" on the break screen ends at once, unlike "Exit session" which asks first; it sits beside "Go on with sound off" | W11 | H5 | 2 | Accepted | 2 | Yes (I2) |
| F04 | Sound and motion named differently on each screen (profile Low, mode picker "Sound: Low", Comfort Bar "Sound: On", "Motion: On") | W08, W09, W14 | H4; CW_T3 step 3 Q4 | 2 | Accepted | 2 | Yes (I3) |
| F05 | At 1280 x 800, "You have unsaved changes." and Save are below the window when a setting is changed | W02 | H1; CW_T1 step 3 Q4 | 2 | Accepted | 2 | Yes (I4) |
| F06 | Reward always shows a star, labelled "Train sticker" | W13 | H2 | 2 | Accepted | 2 | No: needs new reward artwork (future work) |
| F07 | "Your turn" cue looks like a button but does nothing | W09, W10 | H4 | 1 | Accepted | 1 | No: cosmetic, future work |
| F08 | Session report tiles too narrow: check-in word overflows, values wrap | W14 | C3 | 1 | Accepted | 1 | No: cosmetic, future work |
| F09 | Phone top bar takes three rows; teacher name alone on the third | D6 | H8 | 1 | Accepted | 1 | No: cosmetic, future work |
| F10 | Line buttons sit beside short lines but under long ones | W06 | H4 | 1 | Accepted | 1 | No: cosmetic, future work |
| F11 | Three-option groups wrap two plus one on the profile | W02 | H8 | 1 | Accepted | 1 | No: cosmetic, future work |
| F12 | Date-ordered reports shown in two columns; order unclear when reading down | W14 | H6 | 1 | Accepted | 1 | No: cosmetic, future work |

## Improvements in v2

Four improvements, chosen as the accepted findings with severity 2 or more that the code alone can fix (D3.14). Before pictures are in `docs/figures/findings-v1/`, after pictures in `docs/figures/improvements-v2/` (`_source/improvements_v2.py`).

| ID | Finding fixed | Change made | Before (v1) | After (v2) |
|---|---|---|---|---|
| I1 | F01 (severity 3) | A line still open when "Approve script" is clicked is saved with the approval, and the message says so ("Role play approved. The line you were editing was saved too."). An open line with no words stops the approval with a plain message. | F01a, F01b | F01a_after, F01b_after, F01c_after |
| I2 | F03 (severity 2) | "End session" on the break screen first asks "End this session?" with the same words as "Exit session"; "Keep the break" is the large, focused default, and Escape steps back. | F03 | F03_after |
| I3 | F04 (severity 2) | The Comfort Bar uses the Comfort Profile's words: "Sound: Low" / "Sound: Off", "Motion: Still" / "Motion: Gentle" instead of On / Off. | F04a, F04b | F04a_after, F04b_after |
| I4 | F05 (severity 2) | While there are unsaved changes, the save bar ("You have unsaved changes.", "Discard changes", "Save") stays at the bottom of the window. | F05 | F05_after |
