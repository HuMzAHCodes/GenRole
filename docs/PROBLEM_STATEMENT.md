# Problem statement

## The paper

Li, Y., Zeng, K., Zong, J., Zhang, Y., Deng, H., Wang, L., & Tong, X. (2026). *GenRole: Personalizing role play for educators supporting autistic students' social interaction learning.* CHI '26. ACM. https://doi.org/10.1145/3772318.3791948

This is the paper the group critiqued in Assignment 2. The Complex Engineering Activity (CEA) must continue from it.

## What GenRole is

A web tool that uses generative AI (GPT-4 for scripts, DALL-E 3 for images) to help special-education teachers prepare personalised role-play lessons for autistic children. Preparing such material by hand took supervisors about a week per story.

It has two stages:

- **Personalisation stage** (teacher alone, web app): enter user ID, open the student profile, pick a social skill from six categories, generate two characters, background scenes and a reward picture (or upload photos), then generate and edit a role-play script.
- **Role-play stage** (teacher and child together, Unity app): four modes from concrete to abstract. Echo Mode (teacher reads the script), Dialogue Mode (dialogue without characters), Character Mode (characters and scenes without a script), Exploration Mode (scene only; child makes up the dialogue). Each scene has a Dialogue page, Tips page and Reward page. Voices are synthesised; images can be printed as tangible cards.

Evaluation in the paper: 3 instructional supervisors (formative), 16 teachers (pilot, SUS 73.42), 11 teacher-child pairs over 33 lessons (main study, SUS 76.88; skill ratings rose from 2.18 to 3.03 out of 5).

## What is wrong with it

### Gap 1 (main gap, from our Assignment 2): the child's sensory comfort and own voice

- After the pilot, voices and background sounds were added (9 teachers asked for them). In the main study, 3 teachers asked for more dynamic scenes and video.
- There is no setting to reduce sound or motion, and the child cannot pause or signal discomfort.
- Children's needs were only collected through adults; children were never asked.
- Published research: 74% of 25,627 autistic children had documented sensory differences (Kirby et al., 2022); 95% of 281 autistic children aged 3-6 showed some sensory processing difference (Tomchek & Dunn, 2007).
- WCAG 2.2 requires a way to stop auto-playing audio (1.4.2) and to pause moving content (2.2.2).

### Gap 2: visual abstraction level per child

Cartoon style did not suit children with cognitive impairment (3 teachers); 7 wanted realistic backgrounds and 5 wanted real photos. Photo upload exists only image by image, not as a per-child setting.

### Gap 3: usability problems in the published interface (heuristic review)

| ID | Screen (paper figure) | Problem | Severity (0-4) |
|---|---|---|---|
| U1 | Login (Fig. 5a) | Typed user ID (recall); Chinese placeholder text; "Next" and "New" look alike | 2 |
| U2 | Choose skill (5c) | About 30 small, low-contrast tiles in six colour bands; custom skill box easy to miss | 3 |
| U3 | Step bar (5c, 5f) | Tiny, faint step indicator; no feedback during AI generation | 2 |
| U4 | Script (5f, 5g) | Two dense columns of text; no scene structure, edit control or preview | 3 |
| U5 | Mode menu (5h) | Four identical text buttons; no icon, description or easy-to-hard cue; "USER ID", "Sync Story" unexplained | 3 |
| U6 | Role-play controls (4, 5i) | Tiny "Social Skill", "Return", "Next Page" at the screen edges | 3 |
| U7 | Dialogue page (5i) | Small text on a busy, saturated background; no cue for who is speaking | 3 |
| U8 | All scenes | "Scene 3" with no total | 2 |
| U9 | All role-play screens | No pause, mute or motion control; sound plays automatically | 4 |
| U10 | Exploration Mode (Fig. 4) | Only a background and two arrows; no hints | 3 |

Annotated screenshots of these are in the Milestone 1 report and in `private/assets/m1/`.

## What GenRole+ changes

GenRole+ keeps GenRole's AI generation and the four progressive modes (teachers liked both) and adds:

1. **Comfort Profile** per child: sound, motion, visual style (real photo / realistic drawing / cartoon / sketch), text size. Calm preset by default.
2. **Comfort Bar** on every role-play screen: one-tap Pause, Sound, Motion, and a large "I need a break" button.
3. **Child feedback**: Like / Not for me on each scene, and a feelings check-in with picture icons at the end.
4. **Session report** for the teacher: breaks, sound changes, likes and check-ins per scene and per session, with a shortcut to update the Comfort Profile.
5. **Redesigned teacher flow**: student list instead of typed ID, skill cards with search, a 4-step wizard with progress feedback, and the script as editable scene cards with a child-view preview.
6. **Redesigned role-play screen**: large controls, "Your turn" cue, "Scene X of Y" counter, calmer layout, hint cards in Exploration Mode.

Out of scope: AI model changes, backend, database, AAC/non-speaking users, parent app, cultural adaptation, tangible card printing.
