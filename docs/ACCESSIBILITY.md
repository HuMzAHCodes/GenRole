# Accessibility checks

Checks run on GenRole+ v1 on 16 Dec 2026 (end of Phase 2). They support the Milestone 1 requirements UR1, UR2, UR3 and UR6 and the WCAG 2.2 criteria named below. Automated tools find only part of the problems, so these checks do not replace the group's heuristic evaluation in Phase 3.

## 1. Automated audit (axe-core 4)

Rule sets: WCAG 2.0, 2.1 and 2.2 at levels A and AA, plus axe best-practice rules. Run in Chromium at 1280 x 800 with Playwright.

Screens and states checked (19): Students, Student profile, Create step 1 to 4, generating, Approved, Mode picker, Role play (Dialogue), break screen, "End this session?" dialog, Exploration with a hint, Check-in, Reward, Reports list, Session report, Before vs After, Page not found.

| Found | Rule | Fix | Result |
|---|---|---|---|
| "Create role play" buttons on student cards were named "Create a role play for Ahmed" for screen readers | WCAG 2.5.3 Label in Name (`label-content-name-mismatch`) | Name changed to "Create role play for Ahmed", which contains the visible words | Fixed |
| Script step (W06): scene titles were h3 with no h2 before them | Heading order (best practice, WCAG 1.3.1) | Added a hidden "Scenes" h2 | Fixed |

After the fixes: 0 violations on all 19 screens.

## 2. Keyboard-only walkthrough

| Check | Result |
|---|---|
| "Skip to main content" is the first stop on teacher screens | Pass |
| Focus order follows the screen: header, then content, then Comfort Bar (role play: Exit session, Like, Not for me, Pause, Sound, Motion, I need a break, Next) | Pass |
| Every focused control shows a visible 3 px focus ring (mode cards show it on the whole card) | Pass |
| Mode cards: arrow keys move the selection; Tab reaches "Start"; Enter starts the session | Pass |
| Before vs After tabs: arrow keys, Home and End move between tabs | Pass |
| Break screen opens with focus on "I'm ready"; Escape resumes | Pass |
| Closing the break screen returns focus to the button that opened it | Failed first (focus was lost), fixed, now Pass |
| Dialogs (Add student, Leave without saving, End this session) trap focus and close with Escape | Pass (native `<dialog>`) |

## 3. Motion, sound and colour

| Check | Requirement | Result |
|---|---|---|
| With the system set to reduce motion, scene animations do not run even when Motion is on | WCAG 2.3.3, UR3 | Pass |
| Calm preset: nothing moves or sounds until a person turns it on; sound fades in, never starts suddenly | WCAG 1.4.2, 2.2.2, UR3 | Pass |
| No flashing anywhere; the reward fades in softly (not at all with Motion still) | WCAG 2.3.1, UR2 | Pass |
| Text contrast at least 4.5:1 and control borders at least 3:1 (token table in `DESIGN_SPEC.md`) | WCAG 1.4.3, 1.4.11, UR2 | Pass |
| Colour never the only signal: toggles say "On" / "Off", rest scenes say "Needed a rest", the selected mode says "Selected" to screen readers | WCAG 1.4.1, UR6 | Pass |

## 4. Size and layout

| Check | Requirement | Result |
|---|---|---|
| Every control at least 44 x 44 px on all teacher and child screens (automated check of every button, link and input) | WCAG 2.5.5, UR1 | Pass |
| Pause and "I need a break" at least 64 px tall ("I need a break" 256 x 64 px) | UR1 | Pass |
| Child speech text 20 / 24 / 28 px (Normal / Large / Extra large) | UR2 | Pass |
| At 390 px wide (phone) content reflows into one column with no sideways scrolling; the Comfort Bar stays visible | WCAG 1.4.10 | Pass |

## Not covered yet

- No test with a real screen reader (NVDA or VoiceOver). Suggested for Phase 3: one group member runs task T3 with NVDA.
- No testing with autistic children or teachers (outside the scope agreed for this milestone; see `EVALUATION.md`).
