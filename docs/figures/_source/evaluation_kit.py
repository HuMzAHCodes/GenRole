"""Builds the GenRole+ expert evaluation kit (Milestone 2, Task 3) as one Excel workbook.

Each group member fills in a copy (E1 to E5). The workbook holds:
  Instructions   how to run v1, the rules, the personas and the order of work
  Severity       Nielsen's 0 to 4 severity scale
  Heuristics     Nielsen's 10 heuristics plus 6 comfort and accessibility rules (C1 to C6)
  Screens        checklist of every screen and dialog with how to reach it
  CW_T1..CW_T3   cognitive walkthrough sheets with the exact correct action sequence for each task
  Heuristic_Log  one row per problem found in the heuristic pass
  Summary        counts that update as the sheets are filled in (used when merging)

The action steps match the v1 code (src/pages, src/components). If a screen or button label
changes, update the step text here and run the script again:

    python docs/figures/_source/evaluation_kit.py
"""

import math
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUTPUT_PATH = Path(__file__).resolve().parents[1] / "evaluation-kit" / "GenRolePlus_Evaluation_Kit.xlsx"

# ---------------------------------------------------------------------------
# Styles
# ---------------------------------------------------------------------------
FONT_NAME = "Arial"
BODY_FONT = Font(name=FONT_NAME, size=10)
BOLD_FONT = Font(name=FONT_NAME, size=10, bold=True)
TITLE_FONT = Font(name=FONT_NAME, size=16, bold=True)
SECTION_FONT = Font(name=FONT_NAME, size=12, bold=True, color="FFFFFF")
HEADER_FONT = Font(name=FONT_NAME, size=10, bold=True, color="FFFFFF")
EXAMPLE_FONT = Font(name=FONT_NAME, size=10, italic=True, color="595959")

HEADER_FILL = PatternFill("solid", fgColor="44546A")
SECTION_FILL = PatternFill("solid", fgColor="5B7A99")
INPUT_FILL = PatternFill("solid", fgColor="FFF2CC")
GIVEN_FILL = PatternFill("solid", fgColor="F2F2F2")
EXAMPLE_FILL = PatternFill("solid", fgColor="E7E6E6")

THIN_SIDE = Side(style="thin", color="7F7F7F")
CELL_BORDER = Border(left=THIN_SIDE, right=THIN_SIDE, top=THIN_SIDE, bottom=THIN_SIDE)

WRAP_TOP = Alignment(wrap_text=True, vertical="top")
WRAP_CENTER = Alignment(wrap_text=True, vertical="top", horizontal="center")

LINE_HEIGHT_POINTS = 13.5
CHARACTERS_PER_WIDTH_UNIT = 1.05

# ---------------------------------------------------------------------------
# Content
# ---------------------------------------------------------------------------
EVALUATOR_CODES = ["E1", "E2", "E3", "E4", "E5"]
YES_NO = ["Y", "N"]
SEVERITY_VALUES = ["0", "1", "2", "3", "4"]

WALKTHROUGH_QUESTIONS = [
    ("Q1", "Will the user try to achieve the right effect? (Do they know this step is needed?)"),
    ("Q2", "Will the user notice that the correct action is available? (Can they see the button or field?)"),
    ("Q3", "Will the user associate the correct action with the effect they want? (Does the label match their goal?)"),
    ("Q4", "If the correct action is performed, will the user see that progress is being made? (Is there clear feedback?)"),
]

SEVERITY_SCALE = [
    ("0", "Not a usability problem", "I do not agree that this is a usability problem at all.", "Use it to record that you looked at something and decided it is fine."),
    ("1", "Cosmetic problem only", "Need not be fixed unless extra time is available.", "A label is slightly unclear but nobody would act wrongly because of it."),
    ("2", "Minor usability problem", "Fixing this should be given low priority.", "Sana hesitates or needs a second look, then succeeds."),
    ("3", "Major usability problem", "Important to fix, so should be given high priority.", "Sana makes an error, loses work, or needs help to finish the task; or Ahmed is likely to be upset by something on screen."),
    ("4", "Usability catastrophe", "Imperative to fix this before the product can be released.", "The task cannot be finished, or a child cannot stop sound or motion that distresses them."),
]

SEVERITY_FACTORS = [
    ("Frequency", "Is it common or rare? Does it happen on many screens or once?"),
    ("Impact", "Will it be easy or hard for the user to overcome?"),
    ("Persistence", "Is it a one-time problem the user learns to avoid, or will it bother them every time?"),
]

HEURISTICS = [
    ("H1", "Visibility of system status", "The design keeps users informed about what is going on, through appropriate feedback within a reasonable time.",
     "Do you always know which wizard step you are on, whether generation is working, whether a setting was saved, whether sound is on, which scene the child is in?",
     "Nielsen (1994)"),
    ("H2", "Match between system and the real world", "The design speaks the users' language, with words, phrases and concepts familiar to the user, not system terms.",
     "Would a special-education teacher use these words? Are skills, modes and places named the way a teacher thinks about a lesson?",
     "Nielsen (1994)"),
    ("H3", "User control and freedom", "Users often act by mistake and need a clearly marked way out: undo, cancel, back, exit.",
     "Can Sana undo a line edit, discard profile changes, go back a wizard step, cancel generation, leave a session, resume after a break?",
     "Nielsen (1994)"),
    ("H4", "Consistency and standards", "Users should not have to wonder whether different words, situations or actions mean the same thing. Follow platform conventions.",
     "Are buttons, labels, colours and placements the same across screens? Is the Comfort Bar always in the same place?",
     "Nielsen (1994)"),
    ("H5", "Error prevention", "Good design prevents problems from happening in the first place, for example with constraints and confirmations.",
     "Is Sana warned before losing unsaved changes or replacing an edited script? Are dangerous actions (End session) separated from common ones?",
     "Nielsen (1994)"),
    ("H6", "Recognition rather than recall", "Make elements, actions and options visible so the user does not have to remember information from one part of the interface to another.",
     "Does Sana have to remember a child's settings, a skill name or a session date, or is it shown where she needs it?",
     "Nielsen (1994)"),
    ("H7", "Flexibility and efficiency of use", "Shortcuts and good defaults speed up frequent users without getting in the way of new ones.",
     "Example places, recommended mode, calm preset, search, keyboard use. Can a teacher who does this daily move fast?",
     "Nielsen (1994)"),
    ("H8", "Aesthetic and minimalist design", "Interfaces should not contain information that is irrelevant or rarely needed; every extra unit of information competes with the relevant ones.",
     "Is any screen crowded? Especially child screens: is anything there that Ahmed does not need?",
     "Nielsen (1994)"),
    ("H9", "Help users recognise, diagnose and recover from errors", "Error messages should be in plain language, state the problem precisely and suggest a solution.",
     "Try leaving fields empty, saving an empty line, searching for a skill that does not exist, opening a wrong address.",
     "Nielsen (1994)"),
    ("H10", "Help and documentation", "It is best if the system needs no extra explanation, but help may be needed to understand how to complete tasks.",
     "Hints in field labels, scene tips, mode descriptions. Is there anything a first-time teacher cannot work out alone?",
     "Nielsen (1994)"),
    ("C1", "Sensory control (sound and motion)", "Nothing moves or makes sound until a person turns it on; sound and motion can be stopped in one tap from any role-play screen.",
     "Calm preset, Comfort Bar toggles, break screen stops sound and motion, sound fades in, reduced-motion setting respected.",
     "WCAG 2.2 SC 1.4.2, 2.2.2, 2.3.3; Milestone 1 FR2, UR3"),
    ("C2", "Calm screens, no flashing", "No flashing content; simple colours and simple layouts on child screens; no saturated colour behind text.",
     "Reward screen, generation progress, scene pictures, break screen. Would a child sensitive to light or busy screens cope?",
     "WCAG 2.2 SC 2.3.1; UK Home Office (2016) autism poster"),
    ("C3", "Readable text and contrast", "Text contrast at least 4.5:1, control borders at least 3:1; child speech text at least 20 px; text size follows the Comfort Profile.",
     "Grey hint text, chips, disabled buttons, speech bubbles at Normal / Large / Extra large.",
     "WCAG 2.2 SC 1.4.3, 1.4.11; Milestone 1 UR2"),
    ("C4", "Large, separated targets", "Every control at least 44 x 44 px; Pause and 'I need a break' at least 64 px; enough space between child controls to avoid slips.",
     "Comfort Bar, Like / Not for me, check-in faces, small Edit / New wording / Undo buttons in the script.",
     "WCAG 2.2 SC 2.5.5; Milestone 1 UR1"),
    ("C5", "Plain words and labelled icons", "Every icon has a text label; buttons describe what they do; plain words ('Pause', 'Next scene'), not system terms.",
     "Any icon without words, any button label that is vague, any long or formal sentence shown to the child.",
     "Milestone 1 UR6; UK Home Office (2016) autism poster"),
    ("C6", "Keyboard and screen reader access", "Everything works with the keyboard alone, focus is always visible and in a sensible order, controls have names that match their visible label.",
     "Press Tab through each screen; use Enter, Space, Escape and the arrow keys on mode cards and tabs.",
     "WCAG 2.2 SC 2.1.1, 2.4.3, 2.4.7, 2.5.3, 4.1.2"),
]

SCREENS = [
    ("W01", "Students", "Open the app, or click 'Students' in the navigation on the left", "/students"),
    ("W02", "Student profile and Comfort Profile", "Students > 'Open profile' on any card", "/students/ahmed"),
    ("W03", "Create step 1: Choose skill", "'Create role play' on a student card, or 'Create' in the navigation on the left", "/create/skill"),
    ("W04", "Create step 2: Describe scenes", "Step 1 > 'Next: describe scenes'", "/create/scenes"),
    ("W05", "Create step 3: Generating", "Step 2 > 'Generate' (lasts about 4 seconds; 'Cancel' returns to step 2 so you can watch it again)", "/create/generating"),
    ("W06", "Create step 4: Review script", "Opens by itself after generating", "/create/script"),
    ("W07", "Role play approved", "Step 4 > 'Approve script'", "/create/approved/..."),
    ("W08", "Mode picker (child session)", "Ahmed's profile > 'Start session', or W07 > 'Start session with Ahmed'", "/session/demo-ahmed-canteen"),
    ("W09", "Role play: Echo, Dialogue and Character modes", "Mode picker > choose a mode > 'Start ...' (look at all three modes)", "/session/demo-ahmed-canteen/play"),
    ("W10", "Role play: Exploration mode with hints", "Mode picker > Exploration > 'Start Exploration' > 'Show hint 1 of 3'", "/session/demo-ahmed-canteen/play"),
    ("W11", "Break and pause screen", "In a role play: 'I need a break' or 'Pause' (try once with Sound on and once with Sound off)", "Overlay on the role play"),
    ("W12", "Feelings check-in", "Last scene > 'Finish'", "/session/.../check-in"),
    ("W13", "Reward", "Check-in > pick a face or 'Skip'", "/session/.../reward"),
    ("W14", "Session reports list and session report", "'Reports' in the navigation on the left > open a session (look at Ahmed 8 Dec and Zainab 11 Dec)", "/reports and /reports/demo-ahmed-1"),
    ("W15", "Before vs After", "'Before vs After' at the bottom of the navigation on the left", "/compare"),
    ("D1", "Add student dialog", "Students > 'Add student' (also try saving with an empty name)", "Dialog"),
    ("D2", "Leave without saving dialog", "Change a Comfort Profile setting, then click 'Students' in the navigation on the left", "Dialog"),
    ("D3", "Add your own skill dialog", "Create step 1 > 'Add your own skill'", "Dialog"),
    ("D4", "End this session dialog", "In a role play: 'Exit session'", "Dialog"),
    ("D5", "Page not found", "Type a wrong address, for example localhost:5173/abc", "/abc"),
    ("D6", "Phone width (about 390 px)", "Narrow the browser window, or use DevTools device mode, and look at W01, W06 and W09", "Any"),
]

# Cognitive walkthrough tasks. Each step: (screen, correct action, expected system response).
WALKTHROUGH_TASKS = [
    {
        "sheet": "CW_T1",
        "title": "Task T1: Set up a child's Comfort Profile",
        "persona": "Sana Rehman (teacher). First time using GenRole+.",
        "start": "Demo data has just been reset. The Students page (/students) is open.",
        "goal": "Bilal was bothered by the sound and moving pictures last lesson. Change Bilal's Comfort Profile to: Sound Low, Motion Still, Visual style Real photo, Text size Large, and save it.",
        "success": "Profile saved without help in under 2 minutes (Milestone 1, task T1).",
        "steps": [
            ("W01", "Find Bilal: scroll the list or type 'Bilal' in the search box.", "Only Bilal's card is shown when searching; his card shows his current settings as chips."),
            ("W01", "Click 'Open profile' on Bilal's card.", "Bilal's profile opens: name, goal, notes, past role plays and the Comfort Profile panel with a preview."),
            ("W02", "Under Sound, click 'Low'.", "Low is selected; 'You have unsaved changes.' appears at the bottom; the Cancel button changes to 'Discard changes'."),
            ("W02", "Under Motion, click 'Still'.", "Still is selected; the preview stops moving."),
            ("W02", "Under Visual style, click 'Real photo'.", "Real photo is selected; the preview shows a photo."),
            ("W02", "Under Text size, click 'Large'.", "Large is selected; the preview text gets bigger."),
            ("W02", "Click 'Save'.", "Message 'Comfort Profile saved'; the unsaved-changes line disappears."),
            ("W01", "Click 'Students' in the navigation on the left and look at Bilal's card.", "Bilal's card shows 'Sound: Low', 'Motion: Still', 'Real photo' and 'Large text'."),
        ],
    },
    {
        "sheet": "CW_T2",
        "title": "Task T2: Create and edit a personalised role play",
        "persona": "Sana Rehman (teacher), preparing Monday's lesson on Sunday evening.",
        "start": "Continue straight after T1 (do not reset). The Students page (/students) is open.",
        "goal": "Make a role play for Ahmed to practise 'Express own requests and needs' in the school canteen at lunch time, with a train sticker as the reward. Change the formal line 'Might I request a glass of water?' to 'Can I have water, please?' and approve the script.",
        "success": "Approved script in 10 minutes or less with at most one error (Milestone 1, task T2 and UR4).",
        "steps": [
            ("W01", "On Ahmed's card, click 'Create role play'.", "Create step 1 opens: 'Step 1 of 4' beside the title; the Child box already shows 'Ahmed, 10'; 'Suggested: Ahmed's goal' under the Child box offers 'Express own requests and needs'; the group list on the left starts on Basic Communication."),
            ("W03", "Type 'needs' in the 'Search skills' box.", "Only 'Express own requests and needs' is left; the line under the box says '1 skill shown'."),
            ("W03", "Click the 'Express own requests and needs' card.", "The card is marked as selected."),
            ("W03", "Click 'Next: describe scenes'.", "Step 2 opens ('Step 2 of 4') and shows 'Skill: Express own requests and needs for Ahmed'; Ahmed's comfort settings are shown on the right."),
            ("W04", "Click the example 'School canteen, lunch time' (or type it in 'Where does it happen?').", "The place box is filled; Character 1 suggests 'Canteen staff'."),
            ("W04", "Leave Character 1 and Number of scenes (4) as they are. Replace 'Star sticker' with 'Train sticker' in 'Reward picture'.", "The reward box shows 'Train sticker'."),
            ("W04", "Click 'Generate'.", "Step 3 opens: progress bar, 'Creating ...' message and a checklist of characters, scenes and reward picture."),
            ("W05", "Wait. No action is needed.", "Items are ticked one by one; 'All done. Opening the script...' and step 4 opens by itself."),
            ("W06", "Click 'Scene 2  Asking for what I need' to open it.", "Scene 2 opens and Scene 1 closes; the preview on the right shows Scene 2."),
            ("W06", "On Ahmed's line 'Might I request a glass of water?', click 'Edit'.", "The line turns into a text box with 'Save line' and 'Cancel'."),
            ("W06", "Replace the text with 'Can I have water, please?' and press Enter (or click 'Save line').", "The new line is shown; an 'Undo' button appears next to it; the preview shows the new line."),
            ("W06", "Check the child-view preview on the right.", "Preview says it uses Ahmed's settings: Real photo, large text, and shows the canteen photo with the new line."),
            ("W06", "Click 'Approve script'.", "'Role play approved' page with a summary (child, skill, scenes, style, comfort, reward) and 'Start session with Ahmed'."),
        ],
    },
    {
        "sheet": "CW_T3",
        "title": "Task T3: Run a session and review feedback",
        "persona": "Steps 1 to 10: Ahmed (child) with Sana beside him in the lesson. Steps 11 to 15: Sana the next day.",
        "start": "Continue after T2 (do not reset). Click 'Students' in the navigation on the left first.",
        "goal": "Run the canteen role play with Ahmed in his recommended mode. His profile still has sound on Low. In Scene 2 the canteen sound is too much and Ahmed covers his ears, so he takes a break and the lesson goes on with sound off. Finish with the check-in. The next day, find the scene where Ahmed needed a break in the session report and save the suggested change to his Comfort Profile.",
        "success": "Break or pause reached in one tap; teacher finds the scene with the break without help (Milestone 1, task T3).",
        "steps": [
            ("W01", "On Ahmed's card, click 'Open profile'.", "Ahmed's profile opens; his Comfort Profile shows Sound: Low."),
            ("W02", "Under 'Past role plays', click 'Start session' next to 'School canteen, lunch time: express own requests and needs'.", "Mode picker opens: 'Choose how to practise'; Dialogue is marked as recommended and already selected; chips show 'Sound: Low' and 'Motion: Still'."),
            ("W08", "Click 'Start Dialogue'.", "Scene 1 of 4 opens with the first line; a soft background sound fades in; the Comfort Bar at the bottom shows 'Sound: On'."),
            ("W09", "Click 'Next line'. When the button says 'Next scene', click it.", "Ahmed's line appears with the 'Your turn' cue; then 'Scene 2 of 4'."),
            ("W09", "Ahmed covers his ears: click 'I need a break'.", "Break screen 'Break time.' opens; it says sound and motion are stopped; 'I'm ready' is focused."),
            ("W11", "Click 'Go on with sound off'.", "Back in Scene 2; the Comfort Bar shows 'Sound: Off'."),
            ("W09", "Ahmed likes this scene: click 'Like'.", "The Like button is shown as chosen."),
            ("W09", "Keep clicking 'Next line' / 'Next scene' until the button says 'Finish', then click 'Finish'.", "The check-in screen opens: 'How did you feel?' with four faces."),
            ("W12", "Ahmed taps the 'Happy' face.", "The reward screen opens: 'Well done, Ahmed!' with the train sticker."),
            ("W13", "Click 'Finish'.", "Back on the Students page with the message 'Session saved. You can see it in Reports.'"),
            ("W01", "(Next day, Sana.) Click 'Reports' in the navigation on the left.", "Session reports list, newest first, with a filter by child."),
            ("W14", "Click today's session 'Ahmed: (today's date) - School canteen, lunch time: ...'.", "The session report opens with tiles for duration, breaks, liked scenes and check-in."),
            ("W14", "Find the scene where Ahmed needed a break.", "Scene 2 is outlined and labelled 'Needed a rest', with 'Break at m:ss (\"I need a break\") while sound was on, back after m:ss with sound off'."),
            ("W14", "Read the Suggestion panel and click 'Update Comfort Profile'.", "The panel says Ahmed needed a break in Scene 2 while sound was on and offers to save 'Sound: Off'; after the click, the message 'Ahmed's Comfort Profile updated: Sound: Off' appears and the panel says his profile already has these settings."),
            ("W02", "Click 'Open Ahmed's Comfort Profile' and check the Sound setting.", "Ahmed's profile opens with Sound set to Off."),
        ],
    },
]

INSTRUCTION_SECTIONS = [
    ("What this is", [
        "An expert usability evaluation of the GenRole+ v1 prototype for CS-261 Milestone 2, Task 3. Each of the 5 group members evaluates alone, then the files are merged.",
        "Part A: cognitive walkthrough of the three main tasks T1, T2 and T3 (Wharton, Rieman, Lewis and Polson, 1994). Part B: heuristic evaluation of every screen (Nielsen, 1994).",
        "Time needed: about 60 to 75 minutes in total.",
        "Colours in this file: yellow cells are for you to fill in. Grey cells are given text or examples; do not change them.",
    ]),
    ("Before you start", [
        "1. Get v1 running on your laptop (needs Node.js 20 or newer): git clone https://github.com/HuMzAHCodes/GenRole.git, then cd GenRole, then git checkout v1, then npm install, then npm run dev. Open the address it prints (usually http://localhost:5173) in Chrome or Edge.",
        "2. If the v1 branch does not exist yet, stay on main. Either way, run git log -1 --oneline and write the result in cell C6.",
        "3. Use the browser full screen on a normal laptop (at least 1280 px wide), zoom 100%.",
        "4. Click 'Reset demo data' at the bottom of the navigation on the left (on a phone: in the top bar) and press OK. This puts all children, role plays and reports back to the starting example.",
        "5. Fill in cells C3 to C6 above.",
        "6. Have a screenshot tool ready (Windows: Win + Shift + S). Save a screenshot of each problem in a folder named after your code (for example E3_screens). Name files after the row, for example E3-H05.png or E3-T2-S10.png.",
    ]),
    ("Part A: Cognitive walkthroughs (about 30 minutes, do this first)", [
        "Do the walkthroughs first, while the app is still new to you. Do CW_T1, then CW_T2, then CW_T3 in that order without resetting in between (T2 and T3 continue from the state the earlier task leaves).",
        "On each sheet, read the persona, the starting point and the goal. Then do each step in the app exactly as written in 'Correct action'.",
        "For every step, answer the four questions with Y or N from the persona's point of view (Sana, a teacher who is not technical; or Ahmed with Sana beside him), not from your own view as someone who built or knows the app.",
        "If any answer is N: write what goes wrong in 'What goes wrong' (what the persona would think or do instead), give a severity from 0 to 4 and suggest a fix. The 'Problem at this step?' column fills itself in.",
        "Fill in 'Your own run' at the top of each sheet. These are your own numbers as an expert, not user data, and the report will say so.",
    ]),
    ("Part B: Heuristic evaluation (about 30 to 40 minutes)", [
        "Click 'Reset demo data' again before you start Part B.",
        "Go through every screen and dialog on the Screens tab. Nielsen suggests two passes: the first to get a feel for the flow, the second to look closely at each element. Put Y in 'Checked' for each one you looked at.",
        "Compare what you see with the 16 rules on the Heuristics tab (H1 to H10 from Nielsen, C1 to C6 from our Milestone 1 comfort and accessibility requirements).",
        "Write each problem in its own row of Heuristic_Log. If the same problem appears on several screens, write it once and list the screens. If it breaks more than one rule, choose the main one and name the others in the problem text.",
        "You may log a problem from Part A again here if it also breaks a heuristic; duplicates are removed when the files are merged.",
        "Describe the problem (what you saw and why it is a problem), not only the fix.",
    ]),
    ("Rules", [
        "Work alone. Do not discuss problems with other members until everyone has sent their file. Independent evaluators find more, and different, problems.",
        "Write only what you actually saw in the app. No guessed numbers, no invented quotes, no problems you did not check.",
        "Only your evaluator code (E1 to E5) goes in this file, not your name. The list of who has which code is kept privately by the group.",
    ]),
    ("When you finish", [
        "Check the Summary tab to see that your counts look right.",
        "Save the file as E#_GenRolePlus_Evaluation.xlsx with your code (for example E3_GenRolePlus_Evaluation.xlsx) and send it, with your screenshot folder, to the evaluation coordinator.",
    ]),
    ("Personas (from Milestone 1)", [
        "Sana Rehman (primary user): 27, special-education teacher at an autism centre in Rawalpindi, 3 years' experience, little formal autism training, about 10 minutes to prepare each lesson. Not technical. Wants quick, personalised, editable lessons and a record of what works for each child.",
        "Ahmed (secondary user): 10, verbal autistic boy in Sana's class, working on expressing his needs. Covers his ears at loud sounds, looks away from busy screens, likes trains and real photos of places he knows, cannot say 'stop' when a scene is too much. On child screens Sana sits beside him and may tap for him.",
    ]),
    ("References", [
        "Nielsen, J. (2024). 10 usability heuristics for user interface design (originally published 1994). Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/",
        "Nielsen, J. (1994). Severity ratings for usability problems. Nielsen Norman Group. https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/",
        "Wharton, C., Rieman, J., Lewis, C., and Polson, P. (1994). The cognitive walkthrough method: A practitioner's guide. In J. Nielsen and R. L. Mack (Eds.), Usability Inspection Methods. John Wiley and Sons.",
        "W3C (2023). Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/",
        "Home Office Digital (2016). Dos and don'ts on designing for accessibility: Designing for users on the autistic spectrum. UK Government. https://ukhomeoffice.github.io/accessibility-posters/autism",
        "Li, Y., Zeng, K., Zong, J., Zhang, Y., Deng, H., Wang, L., and Tong, X. (2026). GenRole: Personalizing role play for educators supporting autistic students' social interaction learning. CHI '26. ACM. https://doi.org/10.1145/3772318.3791948",
    ]),
]

HEURISTIC_LOG_ROWS = 50
HEURISTIC_LOG_FIRST_ROW = 7


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def heuristic_label(heuristic):
    return f"{heuristic[0]} {heuristic[1]}"


def screen_label(screen):
    return f"{screen[0]} {screen[1]}"


def style_cell(cell, font=BODY_FONT, fill=None, alignment=WRAP_TOP, border=CELL_BORDER):
    cell.font = font
    cell.alignment = alignment
    if fill is not None:
        cell.fill = fill
    if border is not None:
        cell.border = border


def write_header_row(sheet, row_number, headers):
    for column_index, header_text in enumerate(headers, start=1):
        cell = sheet.cell(row=row_number, column=column_index, value=header_text)
        style_cell(cell, font=HEADER_FONT, fill=HEADER_FILL, alignment=WRAP_CENTER)


def write_section_title(sheet, row_number, text, last_column):
    sheet.merge_cells(start_row=row_number, start_column=1, end_row=row_number, end_column=last_column)
    cell = sheet.cell(row=row_number, column=1, value=text)
    style_cell(cell, font=SECTION_FONT, fill=SECTION_FILL, border=None)


def set_column_widths(sheet, widths):
    for column_index, width in enumerate(widths, start=1):
        sheet.column_dimensions[get_column_letter(column_index)].width = width


def merged_width(sheet, cell):
    """Width (in Excel units) of the merged range that starts at this cell, or of its column."""
    for merged_range in sheet.merged_cells.ranges:
        if merged_range.min_row == cell.row and merged_range.min_col == cell.column:
            return sum(
                sheet.column_dimensions[get_column_letter(column_index)].width or 8.43
                for column_index in range(merged_range.min_col, merged_range.max_col + 1)
            )
    return sheet.column_dimensions[cell.column_letter].width or 8.43


def fit_row_heights(sheet, first_row=1, minimum_height=15):
    """Estimate row heights for wrapped text, because Excel does not resize rows written by openpyxl."""
    for row in sheet.iter_rows(min_row=first_row, max_row=sheet.max_row):
        line_count = 1
        for cell in row:
            if not isinstance(cell.value, str) or cell.value.startswith("="):
                continue
            characters_per_line = max(1, int(merged_width(sheet, cell) * CHARACTERS_PER_WIDTH_UNIT))
            cell_lines = sum(max(1, math.ceil(len(paragraph) / characters_per_line)) for paragraph in cell.value.split("\n"))
            if cell.font is not None and cell.font.size and cell.font.size > 11:
                cell_lines = max(cell_lines, 1) * cell.font.size / 10
            line_count = max(line_count, cell_lines)
        sheet.row_dimensions[row[0].row].height = max(minimum_height, line_count * LINE_HEIGHT_POINTS + 3)


def add_list_validation(sheet, formula, cell_range, prompt_title, prompt_text, strict=True):
    validation = DataValidation(type="list", formula1=formula, allow_blank=True)
    validation.promptTitle = prompt_title
    validation.prompt = prompt_text
    validation.showInputMessage = True
    validation.showErrorMessage = True
    validation.errorStyle = "stop" if strict else "warning"
    validation.errorTitle = prompt_title
    validation.error = "Please choose a value from the list." if strict else "This value is not in the list. Keep it only if you mean several screens."
    sheet.add_data_validation(validation)
    validation.add(cell_range)


def setup_print(sheet, landscape=True):
    sheet.page_setup.orientation = "landscape" if landscape else "portrait"
    sheet.page_setup.fitToWidth = 1
    sheet.page_setup.fitToHeight = 0
    sheet.sheet_properties.pageSetUpPr.fitToPage = True


# ---------------------------------------------------------------------------
# Sheets
# ---------------------------------------------------------------------------
def build_lists_sheet(workbook):
    """Hidden sheet with the values used by drop-down lists."""
    sheet = workbook.create_sheet("Lists")
    sheet["A1"] = "Screens"
    sheet["B1"] = "Heuristics"
    for row_offset, screen in enumerate(SCREENS, start=2):
        sheet.cell(row=row_offset, column=1, value=screen_label(screen))
    sheet.cell(row=len(SCREENS) + 2, column=1, value="Several screens (list them in 'Where')")
    for row_offset, heuristic in enumerate(HEURISTICS, start=2):
        sheet.cell(row=row_offset, column=2, value=heuristic_label(heuristic))
    sheet.sheet_state = "hidden"
    screen_range = f"=Lists!$A$2:$A${len(SCREENS) + 2}"
    heuristic_range = f"=Lists!$B$2:$B${len(HEURISTICS) + 1}"
    return screen_range, heuristic_range


def build_instructions_sheet(workbook):
    sheet = workbook.active
    sheet.title = "Instructions"
    set_column_widths(sheet, [3, 34, 95])

    sheet["B1"] = "GenRole+ expert usability evaluation kit (v1)"
    sheet["B1"].font = TITLE_FONT
    sheet["B2"] = "CS-261 Human and Computer Interaction, Milestone 2, Task 3. Read this tab first."
    sheet["B2"].font = BODY_FONT

    detail_rows = [
        (3, "Your evaluator code (E1 to E5)", None),
        (4, "Date of evaluation", None),
        (5, "Browser and screen size", "for example Chrome, 1366 x 768"),
        (6, "App version (git log -1 --oneline)", None),
    ]
    for row_number, label, placeholder_hint in detail_rows:
        label_cell = sheet.cell(row=row_number, column=2, value=label)
        style_cell(label_cell, font=BOLD_FONT, fill=GIVEN_FILL)
        input_cell = sheet.cell(row=row_number, column=3, value=None)
        style_cell(input_cell, fill=INPUT_FILL)
        if placeholder_hint:
            label_cell.value = f"{label} ({placeholder_hint})"
    sheet["C4"].number_format = "dd mmm yyyy"
    add_list_validation(sheet, f'"{",".join(EVALUATOR_CODES)}"', "C3", "Evaluator code", "Choose the code the group gave you.")

    current_row = 8
    for section_title, paragraphs in INSTRUCTION_SECTIONS:
        write_section_title(sheet, current_row, section_title, 3)
        current_row += 1
        for paragraph in paragraphs:
            sheet.merge_cells(start_row=current_row, start_column=2, end_row=current_row, end_column=3)
            cell = sheet.cell(row=current_row, column=2, value=paragraph)
            style_cell(cell, border=None)
            current_row += 1
        if section_title.startswith("Part A"):
            for question_id, question_text in WALKTHROUGH_QUESTIONS:
                question_label = sheet.cell(row=current_row, column=2, value=question_id)
                style_cell(question_label, font=BOLD_FONT, fill=GIVEN_FILL)
                question_cell = sheet.cell(row=current_row, column=3, value=question_text)
                style_cell(question_cell, fill=GIVEN_FILL)
                current_row += 1
        current_row += 1

    fit_row_heights(sheet, first_row=3)
    sheet.row_dimensions[1].height = 24
    setup_print(sheet, landscape=False)
    return sheet


def build_severity_sheet(workbook):
    sheet = workbook.create_sheet("Severity")
    set_column_widths(sheet, [10, 26, 46, 62])
    sheet["A1"] = "Severity scale (Nielsen, 1994)"
    sheet["A1"].font = TITLE_FONT
    sheet["A2"] = "Give every problem one number from 0 to 4. The right-hand column explains what each level means for GenRole+."
    sheet["A2"].font = BODY_FONT

    write_header_row(sheet, 4, ["Rating", "Name", "Nielsen's definition", "What it looks like in GenRole+ (guide, not a finding)"])
    for row_offset, severity_row in enumerate(SEVERITY_SCALE, start=5):
        for column_index, value in enumerate(severity_row, start=1):
            cell = sheet.cell(row=row_offset, column=column_index, value=value)
            style_cell(cell, font=BOLD_FONT if column_index <= 2 else BODY_FONT, fill=GIVEN_FILL,
                       alignment=WRAP_CENTER if column_index == 1 else WRAP_TOP)

    factor_title_row = 5 + len(SEVERITY_SCALE) + 1
    sheet.cell(row=factor_title_row, column=1, value="Think about three things when you choose a rating:").font = BOLD_FONT
    write_header_row(sheet, factor_title_row + 1, ["", "Factor", "Question to ask", ""])
    for row_offset, (factor_name, factor_question) in enumerate(SEVERITY_FACTORS, start=factor_title_row + 2):
        style_cell(sheet.cell(row=row_offset, column=2, value=factor_name), font=BOLD_FONT, fill=GIVEN_FILL)
        sheet.merge_cells(start_row=row_offset, start_column=3, end_row=row_offset, end_column=4)
        style_cell(sheet.cell(row=row_offset, column=3, value=factor_question), fill=GIVEN_FILL)

    fit_row_heights(sheet, first_row=4)
    setup_print(sheet)
    return sheet


def build_heuristics_sheet(workbook):
    sheet = workbook.create_sheet("Heuristics")
    set_column_widths(sheet, [7, 30, 50, 60, 30])
    sheet["A1"] = "The 16 rules to check against"
    sheet["A1"].font = TITLE_FONT
    sheet["A2"] = "H1 to H10: Nielsen's 10 usability heuristics. C1 to C6: comfort and accessibility rules from our Milestone 1 requirements."
    sheet["A2"].font = BODY_FONT
    write_header_row(sheet, 4, ["ID", "Rule", "What it means", "What to look for in GenRole+", "Source"])
    for row_offset, heuristic in enumerate(HEURISTICS, start=5):
        for column_index, value in enumerate(heuristic, start=1):
            cell = sheet.cell(row=row_offset, column=column_index, value=value)
            style_cell(cell, font=BOLD_FONT if column_index <= 2 else BODY_FONT, fill=GIVEN_FILL)
    sheet.freeze_panes = "C5"
    fit_row_heights(sheet, first_row=4)
    setup_print(sheet)
    return sheet


def build_screens_sheet(workbook):
    sheet = workbook.create_sheet("Screens")
    set_column_widths(sheet, [7, 40, 62, 30, 11, 45])
    sheet["A1"] = "Screens and dialogs to check (Part B)"
    sheet["A1"].font = TITLE_FONT
    sheet["A2"] = "Put Y in 'Checked' when you have looked at a screen. Use 'Notes' for anything you want to remember; real problems go in Heuristic_Log."
    sheet["A2"].font = BODY_FONT
    write_header_row(sheet, 4, ["ID", "Screen", "How to get there", "Address (route)", "Checked (Y)", "Notes"])
    first_row = 5
    for row_offset, screen in enumerate(SCREENS, start=first_row):
        for column_index, value in enumerate(screen, start=1):
            cell = sheet.cell(row=row_offset, column=column_index, value=value)
            style_cell(cell, font=BOLD_FONT if column_index == 1 else BODY_FONT, fill=GIVEN_FILL)
        style_cell(sheet.cell(row=row_offset, column=5), fill=INPUT_FILL, alignment=WRAP_CENTER)
        style_cell(sheet.cell(row=row_offset, column=6), fill=INPUT_FILL)
    last_row = first_row + len(SCREENS) - 1
    add_list_validation(sheet, '"Y"', f"E{first_row}:E{last_row}", "Checked", "Put Y when you have checked this screen.")
    sheet.freeze_panes = "C5"
    fit_row_heights(sheet, first_row=4)
    setup_print(sheet)
    return sheet, first_row, last_row


def build_walkthrough_sheet(workbook, task):
    sheet = workbook.create_sheet(task["sheet"])
    set_column_widths(sheet, [6, 8, 40, 40, 7, 7, 7, 7, 11, 40, 10, 32, 16])
    last_column = 13

    sheet["A1"] = task["title"]
    sheet["A1"].font = TITLE_FONT
    info_rows = [
        ("Persona", task["persona"]),
        ("Starting point", task["start"]),
        ("Goal", task["goal"]),
        ("Success criterion", task["success"]),
    ]
    for row_number, (label, text) in enumerate(info_rows, start=2):
        sheet.merge_cells(start_row=row_number, start_column=1, end_row=row_number, end_column=2)
        style_cell(sheet.cell(row=row_number, column=1, value=label), font=BOLD_FONT, fill=GIVEN_FILL)
        sheet.merge_cells(start_row=row_number, start_column=3, end_row=row_number, end_column=last_column)
        style_cell(sheet.cell(row=row_number, column=3, value=text), fill=GIVEN_FILL)

    # "Your own run": the evaluator's own time and errors while doing the task (expert data, not user data).
    run_row = 7
    sheet.merge_cells(start_row=run_row, start_column=1, end_row=run_row, end_column=2)
    style_cell(sheet.cell(row=run_row, column=1, value="Your own run"), font=BOLD_FONT, fill=GIVEN_FILL)
    run_fields = [
        (3, "Time taken (minutes)", 4),
        (5, "Finished without help? (Y/N)", 9),
        (10, "Wrong clicks or errors (number)", 11),
    ]
    for label_column, label_text, input_column in run_fields:
        if input_column - label_column > 1:
            sheet.merge_cells(start_row=run_row, start_column=label_column, end_row=run_row, end_column=input_column - 1)
        style_cell(sheet.cell(row=run_row, column=label_column, value=label_text), font=BOLD_FONT, fill=GIVEN_FILL)
        style_cell(sheet.cell(row=run_row, column=input_column), fill=INPUT_FILL, alignment=WRAP_CENTER)
    sheet.cell(row=run_row, column=4).number_format = "0.0"
    add_list_validation(sheet, '"Y,N"', f"I{run_row}", "Finished without help?", "Y or N")
    sheet.merge_cells(start_row=8, start_column=1, end_row=8, end_column=last_column)
    note_cell = sheet.cell(
        row=8, column=1,
        value="Answer Q1 to Q4 for every step with Y or N, as the persona. Any N: fill in 'What goes wrong', 'Severity' and 'Suggested fix'. "
              "Q1 right goal? Q2 notices the action? Q3 links the action to the goal? Q4 sees progress? (full questions on the Instructions tab)",
    )
    style_cell(note_cell, font=EXAMPLE_FONT, border=None)

    header_row = 10
    write_header_row(sheet, header_row, [
        "Step", "Screen", "Correct action", "Expected system response",
        "Q1 Right goal?", "Q2 Notice action?", "Q3 Link action to goal?", "Q4 See progress?",
        "Problem at this step?", "What goes wrong (failure story)", "Severity (0 to 4)", "Suggested fix", "Screenshot file",
    ])
    first_step_row = header_row + 1
    for step_index, (screen_id, action_text, response_text) in enumerate(task["steps"]):
        row_number = first_step_row + step_index
        given_values = [step_index + 1, screen_id, action_text, response_text]
        for column_index, value in enumerate(given_values, start=1):
            cell = sheet.cell(row=row_number, column=column_index, value=value)
            style_cell(cell, font=BOLD_FONT if column_index <= 2 else BODY_FONT, fill=GIVEN_FILL,
                       alignment=WRAP_CENTER if column_index <= 2 else WRAP_TOP)
        for column_index in (5, 6, 7, 8, 11):
            style_cell(sheet.cell(row=row_number, column=column_index), fill=INPUT_FILL, alignment=WRAP_CENTER)
        for column_index in (10, 12, 13):
            style_cell(sheet.cell(row=row_number, column=column_index), fill=INPUT_FILL)
        # Fills itself in: "Yes" if any question was answered N, "No" once all four are Y.
        problem_formula = f'=IF(COUNTIF(E{row_number}:H{row_number},"N")>0,"Yes",IF(COUNTIF(E{row_number}:H{row_number},"Y")=4,"No",""))'
        style_cell(sheet.cell(row=row_number, column=9, value=problem_formula), font=BOLD_FONT, alignment=WRAP_CENTER)
    last_step_row = first_step_row + len(task["steps"]) - 1

    add_list_validation(sheet, '"Y,N"', f"E{first_step_row}:H{last_step_row}", "Y or N", "Y = yes, N = no (a problem).")
    add_list_validation(sheet, f'"{",".join(SEVERITY_VALUES)}"', f"K{first_step_row}:K{last_step_row}", "Severity", "0 to 4, see the Severity tab.")

    sheet.freeze_panes = sheet.cell(row=first_step_row, column=3)
    fit_row_heights(sheet, first_row=2)
    sheet.row_dimensions[header_row].height = 42
    setup_print(sheet)
    return sheet, first_step_row, last_step_row


def build_heuristic_log_sheet(workbook, screen_range, heuristic_range):
    sheet = workbook.create_sheet("Heuristic_Log")
    set_column_widths(sheet, [10, 26, 26, 50, 30, 10, 40, 16])
    sheet["A1"] = "Heuristic evaluation log (Part B)"
    sheet["A1"].font = TITLE_FONT
    sheet["A2"] = "One problem per row. Choose the screen and the rule from the drop-downs; the ID fills itself in from your evaluator code."
    sheet["A2"].font = BODY_FONT
    sheet["A3"] = "Row 6 is an example of the format only. It is not a finding; leave it as it is."
    sheet["A3"].font = EXAMPLE_FONT

    header_row = 5
    write_header_row(sheet, header_row, [
        "ID", "Screen", "Where on the screen", "Problem (what you saw and why it is a problem)",
        "Rule broken", "Severity (0 to 4)", "Suggested fix", "Screenshot file",
    ])

    example_values = [
        "EXAMPLE", "W04 Create step 2: Describe scenes", "Reward picture box",
        "EXAMPLE OF THE FORMAT ONLY, NOT A FINDING. Describe what you saw, where, and why it would slow down or confuse Sana or upset Ahmed.",
        "H2 Match between system and the real world", "2", "Say what you would change.", "E3-H01.png",
    ]
    example_row = header_row + 1
    for column_index, value in enumerate(example_values, start=1):
        style_cell(sheet.cell(row=example_row, column=column_index, value=value), font=EXAMPLE_FONT, fill=EXAMPLE_FILL)

    first_row = HEURISTIC_LOG_FIRST_ROW
    last_row = first_row + HEURISTIC_LOG_ROWS - 1
    for row_number in range(first_row, last_row + 1):
        # ID such as E3-H01, shown only once a problem has been written in the row.
        id_formula = f'=IF(D{row_number}="","",IF(Instructions!$C$3="","E?",Instructions!$C$3)&"-H"&TEXT(ROW()-{first_row - 1},"00"))'
        style_cell(sheet.cell(row=row_number, column=1, value=id_formula), font=BOLD_FONT)
        for column_index in range(2, 9):
            style_cell(sheet.cell(row=row_number, column=column_index), fill=INPUT_FILL,
                       alignment=WRAP_CENTER if column_index == 6 else WRAP_TOP)
        sheet.row_dimensions[row_number].height = 45

    add_list_validation(sheet, screen_range, f"B{first_row}:B{last_row}", "Screen", "Choose the screen, or type several IDs (for example W03, W04).", strict=False)
    add_list_validation(sheet, heuristic_range, f"E{first_row}:E{last_row}", "Rule broken", "Choose the main rule. See the Heuristics tab.")
    add_list_validation(sheet, f'"{",".join(SEVERITY_VALUES)}"', f"F{first_row}:F{last_row}", "Severity", "0 to 4, see the Severity tab.")

    sheet.freeze_panes = sheet.cell(row=first_row, column=2)
    sheet.row_dimensions[header_row].height = 30
    sheet.row_dimensions[example_row].height = 45
    setup_print(sheet)
    return sheet, first_row, last_row


def build_summary_sheet(workbook, log_first_row, log_last_row, walkthrough_ranges, screens_range):
    sheet = workbook.create_sheet("Summary")
    set_column_widths(sheet, [44, 16, 16, 16, 16])
    sheet["A1"] = "Summary (fills itself in)"
    sheet["A1"].font = TITLE_FONT
    sheet["A2"] = "Do not type here. These counts are used when the five files are merged."
    sheet["A2"].font = BODY_FONT

    style_cell(sheet.cell(row=4, column=1, value="Evaluator code"), font=BOLD_FONT, fill=GIVEN_FILL)
    style_cell(sheet.cell(row=4, column=2, value='=IF(Instructions!$C$3="","(not set)",Instructions!$C$3)'), font=BOLD_FONT)

    screens_first_row, screens_last_row = screens_range
    style_cell(sheet.cell(row=5, column=1, value="Screens checked (Part B)"), font=BOLD_FONT, fill=GIVEN_FILL)
    style_cell(sheet.cell(row=5, column=2, value=f'=COUNTIF(Screens!$E${screens_first_row}:$E${screens_last_row},"Y")&" of {len(SCREENS)}"'))

    # Cognitive walkthrough counts per task.
    write_header_row(sheet, 7, ["Cognitive walkthrough", "Steps", "Steps with a problem", "N answers", "Finished without help"])
    for row_offset, (sheet_name, (first_step_row, last_step_row)) in enumerate(walkthrough_ranges.items(), start=8):
        values = [
            sheet_name,
            f"=ROWS({sheet_name}!$A${first_step_row}:$A${last_step_row})",
            f'=COUNTIF({sheet_name}!$I${first_step_row}:$I${last_step_row},"Yes")',
            f'=COUNTIF({sheet_name}!$E${first_step_row}:$H${last_step_row},"N")',
            f'=IF({sheet_name}!$I$7="","",{sheet_name}!$I$7)',
        ]
        for column_index, value in enumerate(values, start=1):
            style_cell(sheet.cell(row=row_offset, column=column_index, value=value),
                       font=BOLD_FONT if column_index == 1 else BODY_FONT,
                       alignment=WRAP_TOP if column_index == 1 else WRAP_CENTER)

    # Heuristic findings by severity.
    log_range_problem = f"Heuristic_Log!$D${log_first_row}:$D${log_last_row}"
    log_range_severity = f"Heuristic_Log!$F${log_first_row}:$F${log_last_row}"
    log_range_rule = f"Heuristic_Log!$E${log_first_row}:$E${log_last_row}"

    severity_header_row = 13
    write_header_row(sheet, severity_header_row, ["Heuristic findings by severity", "Count", "", "", ""])
    severity_rows = [("Total problems logged", f"=COUNTA({log_range_problem})")]
    for severity_value, severity_name, _, _ in SEVERITY_SCALE:
        severity_rows.append((f"Severity {severity_value} ({severity_name})", f'=COUNTIF({log_range_severity},"{severity_value}")'))
    severity_rows.append(("Severity missing", f'=COUNTA({log_range_problem})-SUM(B{severity_header_row + 2}:B{severity_header_row + 6})'))
    for row_offset, (label, formula) in enumerate(severity_rows, start=severity_header_row + 1):
        style_cell(sheet.cell(row=row_offset, column=1, value=label), font=BOLD_FONT if row_offset == severity_header_row + 1 else BODY_FONT)
        style_cell(sheet.cell(row=row_offset, column=2, value=formula), alignment=WRAP_CENTER)

    rule_header_row = severity_header_row + len(severity_rows) + 2
    write_header_row(sheet, rule_header_row, ["Heuristic findings by rule", "Count", "", "", ""])
    for row_offset, heuristic in enumerate(HEURISTICS, start=rule_header_row + 1):
        style_cell(sheet.cell(row=row_offset, column=1, value=heuristic_label(heuristic)))
        style_cell(sheet.cell(row=row_offset, column=2, value=f"=COUNTIF({log_range_rule},A{row_offset})"), alignment=WRAP_CENTER)

    fit_row_heights(sheet, first_row=4)
    setup_print(sheet, landscape=False)
    return sheet


def build_workbook():
    workbook = Workbook()
    build_instructions_sheet(workbook)
    build_severity_sheet(workbook)
    build_heuristics_sheet(workbook)
    _, screens_first_row, screens_last_row = build_screens_sheet(workbook)

    walkthrough_ranges = {}
    for task in WALKTHROUGH_TASKS:
        _, first_step_row, last_step_row = build_walkthrough_sheet(workbook, task)
        walkthrough_ranges[task["sheet"]] = (first_step_row, last_step_row)

    screen_range, heuristic_range = build_lists_sheet(workbook)
    _, log_first_row, log_last_row = build_heuristic_log_sheet(workbook, screen_range, heuristic_range)
    build_summary_sheet(workbook, log_first_row, log_last_row, walkthrough_ranges, (screens_first_row, screens_last_row))

    # Keep the hidden Lists sheet last so the visible tabs follow the order of work.
    workbook.move_sheet("Lists", offset=len(workbook.sheetnames) - 1 - workbook.sheetnames.index("Lists"))
    workbook.calculation.fullCalcOnLoad = True

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    workbook.save(OUTPUT_PATH)
    print(f"Saved {OUTPUT_PATH}")


if __name__ == "__main__":
    build_workbook()
