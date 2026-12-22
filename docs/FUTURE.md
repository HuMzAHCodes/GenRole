# Future work: involving outside users

**Status (21 Dec 2026):** for Milestone 2 the group decided to do all evaluation itself. No outside people take part: no teachers, no therapists, no children, no parents. This file records why, what that costs, and how outside users could be included later if it becomes possible. The decision itself is `DECISIONS.md` D3.5.

## What the brief and Milestone 1 asked for

- The Milestone 2 brief (Task 3) asks for "usability evaluation of the developed prototype with actual users representative of the intended user group", and says to "obtain participant consent and maintain their privacy and confidentiality".
- Our Milestone 1 report (Section 2.1, Limitation) said: "In Milestone 2 we will test the prototype with special-education teachers or therapists in Islamabad or Rawalpindi."
- Milestone 1 also set UR5: "Teachers rate the prototype at least 80 on the System Usability Scale, above the original's 76.88."

## Why the group is not involving outsiders now

1. **Time.** The decision was confirmed on the deadline day (21 Dec 2026). Recruiting teachers, getting consent, running sessions and analysing them cannot be done properly in the time left.
2. **Ethics and consent.** The intended users include autistic children, who are minors and a vulnerable group. Involving them needs parental consent, school permission and ethics review (Milestone 1, Section 2.1). Teachers are less sensitive, but still need informed consent and careful handling of their data, and the group did not have a consent process ready.
3. **Access.** The group has no existing contact with a special-education centre that could provide teachers at short notice.
4. **Deployment.** Remote testing needs a public link. The group chose to deploy only once, at the end (D3.1), so there was no stable link to give outside testers during the evaluation.
5. **Evidence rule.** The project rule is that no finding, quote or score is invented. A rushed session with one or two outsiders would give weak evidence; a careful expert inspection, checked finding by finding by a group member (D3.13), gives more trustworthy findings for the time available.

## What this costs

- Task 3 is not done with "actual users representative of the intended user group", so a mark deduction is possible. The report must say this plainly.
- The Milestone 1 promise to test with teachers in Islamabad or Rawalpindi is not kept. The brief allows changes to Milestone 1 decisions if they are justified; the reasons above are that justification.
- UR5 (SUS of at least 80 from teachers) cannot be measured. UR4 (first-time teacher finishes T2 in 10 minutes or less) can only be estimated from the members' own runs, which are expert times, not first-time user times.
- Expert methods (heuristic evaluation and cognitive walkthrough) find many interface problems, but they miss problems that come from real classroom use: a teacher's real vocabulary, time pressure in a lesson, and above all how an autistic child actually reacts to sound, motion and the Comfort Bar.

## How the gap is reduced inside the group

- Two established expert methods instead of one: heuristic evaluation (Nielsen) and cognitive walkthrough (Wharton et al., 1994).
- Walkthroughs are done from the personas' point of view (Sana and Ahmed), which are built from the paper's data on 30 real educators.
- Six extra rules (C1 to C6) cover the comfort and accessibility needs of autistic children that Nielsen's heuristics do not.
- Every proposed finding was checked in the prototype by a group member (Muhammad Hamza Haider), who could accept, re-rate or reject it (D3.13).

## If outside users can be included later

### Stage 1: special-education teachers (lowest risk, highest value)
- **Who:** 3 to 5 special-education teachers or therapists, ideally in Rawalpindi or Islamabad, including at least one with less than 3 years' experience (the group that benefited most in the paper's pilot).
- **Consent:** a short written consent form: purpose, what they will do, about 30 minutes, voluntary, can stop at any time, no recording of faces, results reported only as T1 to T5 codes, data kept by the group and deleted after the course.
- **Setup:** deployed link to v2 (works remotely), "Reset demo data" before each session.
- **Tasks:** the same T1, T2 and T3 as the cognitive walkthrough, read out as scenarios, with think-aloud.
- **Measures:** task success, time, errors and help needed for each task (against the Milestone 1 success criteria), and the System Usability Scale (Brooke, 1996) at the end, to check UR4 and UR5.
- **Output:** findings merged into `EVALUATION.md` in the same format as the expert findings, marked as user-test findings.

### Stage 2: children (only with full ethics approval)
- Only with parental consent, school permission and an ethics review, and always with the child's own teacher present.
- Observe whether the child notices and uses "I need a break", Like / Not for me and the check-in faces, and whether the calm preset avoids distress. No task timing or pressure on the child.
- Stop at once if the child shows any discomfort.

### Other outside groups (later)
- Parents, for home practice (listed as out of scope in Milestone 1).
- Non-speaking children who use AAC (out of scope in Milestone 1).

## References

- Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan et al. (Eds.), Usability evaluation in industry (pp. 189-194). Taylor and Francis.
- Li, Y., Zeng, K., Zong, J., Zhang, Y., Deng, H., Wang, L., and Tong, X. (2026). GenRole: Personalizing role play for educators supporting autistic students' social interaction learning. CHI '26. https://doi.org/10.1145/3772318.3791948
- Wharton, C., Rieman, J., Lewis, C., and Polson, P. (1994). The cognitive walkthrough method: A practitioner's guide. In J. Nielsen and R. L. Mack (Eds.), Usability inspection methods. Wiley.
