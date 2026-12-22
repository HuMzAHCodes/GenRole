"""Proposed usability findings for v1 (evaluation route B, DECISIONS.md D3.13).

Takes one screenshot per proposed finding from a running v1 build into docs/figures/findings-v1/
and builds the review workbook docs/figures/findings-v1/GenRolePlus_Findings_Review_v1.xlsx,
in which the reviewer (Muhammad Hamza Haider) accepts, re-rates or rejects each finding.

Needs: pip install playwright openpyxl, then: python -m playwright install chromium

Usage (from the repo root, with v1 running):
    python docs/figures/_source/findings_v1.py https://gen-role.vercel.app

Run it against v1 only (the v1 branch, or the live link before v2 is pushed): the pictures show
the problems as they were in the version that was evaluated.
"""

import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from playwright.sync_api import sync_playwright

OUTPUT_FOLDER = Path(__file__).resolve().parents[1] / "findings-v1"
LAPTOP = {"width": 1280, "height": 800}
PHONE = {"width": 390, "height": 844}

# One entry per proposed finding. "steps" is written for the reviewer, who checks each finding in v1.
FINDINGS = [
    {
        "id": "F01", "screen": "W06 Create step 4: Review script", "rule": "H5 Error prevention",
        "source": "CW_T2 step 11 (Q4) and heuristic pass", "severity": 3,
        "problem": "If Sana types a new line and clicks 'Approve script' without first pressing Enter or 'Save line', "
                   "the typed text is thrown away without any message. The role play is approved with the old line, "
                   "so Ahmed later sees 'Might I request a glass of water?' instead of her wording.",
        "steps": "Reset demo data. Ahmed > Create role play > Next > tap 'School canteen, lunch time' > Generate. "
                 "Open Scene 2, click Edit on 'Might I request a glass of water?', type 'Can I have water, please?' and do NOT press Enter. "
                 "Click 'Approve script' > 'Start session with Ahmed' > Start Dialogue and go to Scene 2.",
        "fix": "Save an open edit when 'Approve script' is clicked, or stop and ask: 'You have an unsaved line. Save it?'",
        "shots": ["F01a_unsaved_edit_then_approve.png", "F01b_session_shows_old_line.png"],
    },
    {
        "id": "F02", "screen": "W04 Create step 2 / W06 step 4", "rule": "H5 Error prevention",
        "source": "Heuristic pass (description corrected after the first review, see EVALUATION.md)", "severity": 1,
        "problem": "After editing lines on step 4 and going 'Back', step 2 shows an orange note: 'Generating again will replace the script you already edited.' "
                   "with a 'Keep the current script' link. The note is passive: one click on 'Generate' still replaces every edit without asking, "
                   "and the note says 'already edited' even when nothing was edited.",
        "steps": "On step 4, edit Ahmed's Scene 2 line and press Enter (an Undo button appears). Click 'Back', then 'Generate'. "
                 "Read the orange note above the buttons, then click Generate and open Scene 2 again: the original line is back.",
        "fix": "Show the note only when lines were really edited, and ask once more on Generate ('Replace your edited script?') with 'Keep my script' as the safe default.",
        "shots": ["F02_step2_replace_note.png", "F02_regenerated_script_lost_edit.png"],
    },
    {
        "id": "F03", "screen": "W11 Break and pause screen", "rule": "H5 Error prevention",
        "source": "Heuristic pass", "severity": 2,
        "problem": "'End session' on the break screen ends the session at once. 'Exit session' in the header asks first "
                   "('End this session?'), but this button does not, and it sits next to 'Go on with sound off' at the same size. "
                   "A child tapping around during a break can end the lesson by accident (the session is saved, but cannot be continued).",
        "steps": "Start any role play, click 'I need a break', then 'End session'.",
        "fix": "Use the same 'End this session?' confirmation as 'Exit session', or move 'End session' away from the two 'go on' buttons and make it a plain text button.",
        "shots": ["F03_break_end_session.png"],
    },
    {
        "id": "F04", "screen": "W08 Mode picker, W09 Role play, W14 Session report", "rule": "H4 Consistency and standards",
        "source": "CW_T3 step 3 (Q4) and heuristic pass", "severity": 2,
        "problem": "Sound and motion are named differently on each screen. The Comfort Profile uses Off / Low / Normal and Still / Gentle / Full; "
                   "the mode picker shows 'Sound: Low'; the Comfort Bar then shows 'Sound: On', and after tapping Motion it shows 'Motion: On'. "
                   "The report says 'while sound was on'. Sana cannot tell from the Comfort Bar whether Ahmed's Low setting is in use.",
        "steps": "Open Ahmed's role play: the mode picker shows 'Sound: Low'. Start Dialogue: the Comfort Bar shows 'Sound: On'. Tap 'Motion: Still': it becomes 'Motion: On'.",
        "fix": "Use the Comfort Profile's words everywhere: 'Sound: Low' / 'Sound: Off', 'Motion: Still' / 'Motion: Gentle'.",
        "shots": ["F04a_mode_picker_sound_low.png", "F04b_comfort_bar_sound_on.png"],
    },
    {
        "id": "F05", "screen": "W02 Student profile and Comfort Profile", "rule": "H1 Visibility of system status",
        "source": "CW_T1 step 3 (Q4) and heuristic pass", "severity": 2,
        "problem": "On a 1280 x 800 laptop screen, 'You have unsaved changes.' and the Save button are about 300 px below the bottom of the window "
                   "when Sana changes Sound. Nothing near the setting tells her the change still has to be saved; she has to scroll to find Save.",
        "steps": "Open Bilal's profile in a 1280 x 800 window and click Sound 'Low'. Look for the Save button without scrolling.",
        "fix": "Keep the save bar (message, 'Discard changes', 'Save') fixed at the bottom of the window while there are unsaved changes.",
        "shots": ["F05_profile_save_below_fold.png"],
    },
    {
        "id": "F06", "screen": "W13 Reward", "rule": "H2 Match between system and the real world",
        "source": "CW_T3 step 9 and heuristic pass", "severity": 2,
        "problem": "The reward screen always shows a star, even when the teacher chose 'Train sticker'. The label says 'Train sticker' under a star. "
                   "Ahmed, who was promised a train, may take the mismatch literally.",
        "steps": "Finish the canteen role play (reward: Train sticker) and pick a face on the check-in.",
        "fix": "Show a picture that matches the reward (for example a train for 'Train sticker'), or show only the words when no matching picture exists.",
        "shots": ["F06_reward_star_for_train.png"],
    },
    {
        "id": "F07", "screen": "W09 Role play, W10 Exploration", "rule": "H4 Consistency and standards",
        "source": "Heuristic pass", "severity": 1,
        "problem": "The 'Your turn' cue is a filled, rounded orange shape that looks like a button, but tapping it does nothing. "
                   "A child may tap it and wait.",
        "steps": "Start Dialogue, click 'Next line' until 'Your turn' appears, then click it.",
        "fix": "Show the cue as plain text next to the child's speech bubble (no filled button shape), or make it a real button that reads the line aloud.",
        "shots": ["F07_your_turn_looks_like_button.png"],
    },
    {
        "id": "F08", "screen": "W14 Session report", "rule": "C3 Readable text and contrast",
        "source": "Heuristic pass", "severity": 1,
        "problem": "At 1280 px the four summary tiles are too narrow: the check-in word runs past the edge of its tile ('Worried' on 8 Dec, 'Happy' after T3), "
                   "and the values '14 min' and '1 of 4' break onto two lines.",
        "steps": "Reports > open 'Ahmed: 8 Dec' in a 1280 x 800 window and look at the tiles above 'What happened in each scene'.",
        "fix": "Put the tiles in a 2 x 2 grid at this width, or move the Suggestion panel under the tiles.",
        "shots": ["F08_report_tiles_overflow.png"],
    },
    {
        "id": "F09", "screen": "D6 Phone width (all teacher screens)", "rule": "H8 Aesthetic and minimalist design",
        "source": "Heuristic pass", "severity": 1,
        "problem": "On a phone the top bar takes three rows (about 177 px): the sections, then 'Before vs After' and 'Reset demo data', "
                   "then 'Ms. Sana' alone on its own line.",
        "steps": "Narrow the window to about 390 px and open Students.",
        "fix": "On phones, hide the teacher name or put the less used items ('Before vs After', 'Reset demo data', name) in a 'More' menu.",
        "shots": ["F09_phone_top_bar.png"],
    },
    {
        "id": "F10", "screen": "W06 Create step 4: Review script", "rule": "H4 Consistency and standards",
        "source": "Heuristic pass", "severity": 1,
        "problem": "The 'Edit' and 'New wording' buttons sit beside short lines ('Here you go.') but under longer lines, so the buttons jump between two positions inside one scene.",
        "steps": "On step 4, open Scene 2 and compare the three lines.",
        "fix": "Always put the line buttons in the same place, under the line.",
        "shots": ["F10_script_buttons_move.png"],
    },
    {
        "id": "F11", "screen": "W02 Student profile and Comfort Profile", "rule": "H8 Aesthetic and minimalist design",
        "source": "Heuristic pass", "severity": 1,
        "problem": "The three-option groups wrap as two plus one (Off, Low / Normal; Still, Gentle / Full; Normal, Large / Extra large), "
                   "so the third option looks like a separate control and the order low-to-high is harder to see.",
        "steps": "Open any student's profile on a laptop screen and look at Sound, Motion and Text size.",
        "fix": "Keep each group on one row (narrower buttons or a full-width segmented control), wrapping only on phones.",
        "shots": ["F11_profile_options_wrap.png"],
    },
    {
        "id": "F12", "screen": "W14 Session reports list", "rule": "H6 Recognition rather than recall",
        "source": "CW_T3 step 11 and heuristic pass", "severity": 1,
        "problem": "The reports are sorted newest first but shown in two columns, so reading down a column gives 22 Dec, 11 Dec, 8 Dec and skips 12 Dec and 10 Dec. "
                   "The order is only clear when reading across rows.",
        "steps": "Click Reports in a 1280 x 800 window.",
        "fix": "Show the reports as one list, newest at the top, or group them under date headings.",
        "shots": ["F12_reports_two_columns.png"],
    },
]


def reset(page, base_url):
    page.goto(f"{base_url}/students")
    page.evaluate("localStorage.clear(); sessionStorage.clear()")
    page.reload()
    page.get_by_role("heading", name="Ahmed").wait_for()


def open_script_for_ahmed(page, base_url):
    reset(page, base_url)
    page.get_by_role("link", name="Create role play for Ahmed").click()
    page.get_by_text("Step 1 of 4").wait_for()
    page.get_by_role("button", name="Express own requests and needs").first.click()
    page.get_by_role("button", name="Next: describe scenes").click()
    page.get_by_text("Step 2 of 4").wait_for()
    page.get_by_role("button", name="School canteen, lunch time").click()
    page.get_by_role("button", name="Generate").click()
    page.wait_for_url("**/create/script", timeout=20000)
    page.get_by_role("button", name="Scene 2").click()


def start_dialogue(page, base_url):
    page.goto(f"{base_url}/session/demo-ahmed-canteen")
    page.get_by_role("button", name="Start Dialogue").click()
    page.get_by_text("Scene 1 of 4").wait_for()


def capture_screenshots(base_url):
    OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)

    def save(page, file_name, **options):
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUTPUT_FOLDER / file_name), **options)
        print(f"saved {file_name}")

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport=LAPTOP)

        # F01: open edit, Approve, then the session still shows the old line.
        open_script_for_ahmed(page, base_url)
        page.get_by_role("button", name="Edit: Might I request a glass of water?").click()
        page.get_by_label("Edit line for Ahmed").fill("Can I have water, please?")
        page.get_by_role("button", name="Approve script").hover()
        save(page, "F01a_unsaved_edit_then_approve.png")
        page.get_by_role("button", name="Approve script").click()
        page.get_by_role("heading", name="Role play approved").wait_for()
        page.get_by_text("Start session with Ahmed").click()
        page.get_by_role("button", name="Start Dialogue").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        forward_button = page.locator("button").filter(has_text="Next")
        while not page.get_by_text("Scene 2 of 4").count():
            forward_button.last.click()
            page.wait_for_timeout(150)
        for _ in range(2):
            forward_button.last.click()
            page.wait_for_timeout(200)
        save(page, "F01b_session_shows_old_line.png")

        # F02: saved edit, Back, Generate: the edit is gone.
        open_script_for_ahmed(page, base_url)
        page.get_by_role("button", name="Edit: Might I request a glass of water?").click()
        page.get_by_label("Edit line for Ahmed").fill("Can I have water, please?")
        page.keyboard.press("Enter")
        page.get_by_role("button", name="Back").click()
        page.get_by_text("Step 2 of 4").wait_for()
        save(page, "F02_step2_replace_note.png")
        page.get_by_role("button", name="Generate").click()
        page.wait_for_url("**/create/script", timeout=20000)
        page.get_by_role("button", name="Scene 2").click()
        save(page, "F02_regenerated_script_lost_edit.png")

        # F03: break screen with End session.
        start_dialogue(page, base_url)
        page.get_by_role("button", name="I need a break").click()
        page.get_by_role("heading", name="Break time.").wait_for()
        page.get_by_role("button", name="End session").hover()
        save(page, "F03_break_end_session.png")

        # F04: mode picker says Low, Comfort Bar says On.
        reset(page, base_url)
        page.goto(f"{base_url}/session/demo-ahmed-canteen")
        page.get_by_role("heading", name="Choose how to practise").wait_for()
        save(page, "F04a_mode_picker_sound_low.png")
        page.get_by_role("button", name="Start Dialogue").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        save(page, "F04b_comfort_bar_sound_on.png")

        # F07: Your turn cue.
        page.get_by_role("button", name="Next line").click()
        save(page, "F07_your_turn_looks_like_button.png")

        # F05 and F11: Bilal's profile after one change, window only.
        reset(page, base_url)
        page.goto(f"{base_url}/students/bilal")
        page.get_by_role("heading", name="Comfort Profile").wait_for()
        page.get_by_role("radio", name="Low", exact=True).click()
        save(page, "F05_profile_save_below_fold.png")
        options_box = page.get_by_role("heading", name="Comfort Profile").locator("xpath=ancestor::section[1]")
        save(page, "F11_profile_options_wrap.png", full_page=True, clip=options_box.bounding_box() if options_box.count() else None)

        # F06: reward screen after the full canteen role play.
        start_dialogue(page, base_url)
        forward_button = page.get_by_role("region", name="Comfort Bar").get_by_role("button").last
        for _ in range(30):
            if forward_button.inner_text().strip().startswith("Finish"):
                break
            forward_button.click()
            page.wait_for_timeout(120)
        forward_button.click()
        page.get_by_role("button", name="Happy").click()
        page.get_by_role("heading", name="Well done, Ahmed!").wait_for()
        page.wait_for_timeout(1200)
        save(page, "F06_reward_star_for_train.png")

        # F08 and F12: reports.
        page.goto(f"{base_url}/reports")
        page.get_by_role("heading", name="Session reports").wait_for()
        save(page, "F12_reports_two_columns.png")
        page.goto(f"{base_url}/reports/demo-ahmed-1")
        page.get_by_role("heading", name="What happened in each scene").wait_for()
        save(page, "F08_report_tiles_overflow.png")

        # F10: script line buttons.
        open_script_for_ahmed(page, base_url)
        save(page, "F10_script_buttons_move.png")

        # F09: phone top bar.
        page.set_viewport_size(PHONE)
        page.goto(f"{base_url}/students")
        page.get_by_role("heading", name="Students").wait_for()
        save(page, "F09_phone_top_bar.png")

        browser.close()


def build_review_workbook():
    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Review"
    thin = Side(style="thin", color="9AA39B")
    border = Border(left=thin, right=thin, top=thin, bottom=thin)
    wrap = Alignment(wrap_text=True, vertical="top")
    header_fill = PatternFill("solid", fgColor="1F4D2B")
    input_fill = PatternFill("solid", fgColor="FFF2CC")

    sheet["A1"] = "GenRole+ v1: proposed usability findings for review"
    sheet["A1"].font = Font(name="Arial", size=14, bold=True)
    sheet["A2"] = ("Reviewer: Muhammad Hamza Haider. For each row, follow 'How to see it' in v1 (the frozen v1 branch or the live link), "
                   "then fill the three yellow columns. Decision: Accept (agree with problem and severity), Change severity "
                   "(agree there is a problem, give your own rating in 'Final severity'), or Reject (not a problem, say why in the note). "
                   "Only accepted and re-rated findings go into the report.")
    sheet["A2"].alignment = wrap
    sheet["A2"].font = Font(name="Arial", size=10)
    sheet.merge_cells("A2:L2")
    sheet.row_dimensions[2].height = 48
    sheet["A3"] = "Severity: 0 not a problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophe (Nielsen, 1994; see the Severity tab of the evaluation kit)."
    sheet["A3"].font = Font(name="Arial", size=10, italic=True)
    sheet.merge_cells("A3:L3")

    headers = ["ID", "Screen", "Rule", "Found in", "Problem", "How to see it", "Proposed severity", "Suggested fix",
               "Screenshot(s)", "Decision", "Final severity", "Reviewer note"]
    widths = [6, 22, 20, 18, 55, 45, 10, 40, 28, 16, 10, 30]
    header_row = 5
    for column, (title, width) in enumerate(zip(headers, widths), start=1):
        cell = sheet.cell(row=header_row, column=column, value=title)
        cell.font = Font(name="Arial", bold=True, color="FFFFFF")
        cell.fill = header_fill
        cell.alignment = wrap
        cell.border = border
        sheet.column_dimensions[cell.column_letter].width = width

    for index, finding in enumerate(FINDINGS):
        row = header_row + 1 + index
        values = [finding["id"], finding["screen"], finding["rule"], finding["source"], finding["problem"], finding["steps"],
                  finding["severity"], finding["fix"], ", ".join(finding["shots"]), None, None, None]
        for column, value in enumerate(values, start=1):
            cell = sheet.cell(row=row, column=column, value=value)
            cell.font = Font(name="Arial", size=10)
            cell.alignment = wrap
            cell.border = border
            if column >= 10:
                cell.fill = input_fill
        sheet.row_dimensions[row].height = 120

    last_row = header_row + len(FINDINGS)
    decision_list = DataValidation(type="list", formula1='"Accept,Change severity,Reject"', allow_blank=True)
    severity_list = DataValidation(type="list", formula1='"0,1,2,3,4"', allow_blank=True)
    sheet.add_data_validation(decision_list)
    sheet.add_data_validation(severity_list)
    decision_list.add(f"J{header_row + 1}:J{last_row}")
    severity_list.add(f"K{header_row + 1}:K{last_row}")
    sheet.freeze_panes = sheet.cell(row=header_row + 1, column=2)

    summary = workbook.create_sheet("Summary")
    summary["A1"] = "Counts (fill themselves in)"
    summary["A1"].font = Font(name="Arial", size=12, bold=True)
    review_range = f"Review!$J${header_row + 1}:$J${last_row}"
    rows = [
        ("Proposed findings", f"=COUNTA(Review!$A${header_row + 1}:$A${last_row})"),
        ("Accepted", f'=COUNTIF({review_range},"Accept")'),
        ("Severity changed", f'=COUNTIF({review_range},"Change severity")'),
        ("Rejected", f'=COUNTIF({review_range},"Reject")'),
        ("Not reviewed yet", f'=B2-B3-B4-B5'),
    ]
    for offset, (label, formula) in enumerate(rows, start=2):
        summary.cell(row=offset, column=1, value=label).font = Font(name="Arial")
        summary.cell(row=offset, column=2, value=formula).font = Font(name="Arial")
    summary.column_dimensions["A"].width = 22

    output_path = OUTPUT_FOLDER / "GenRolePlus_Findings_Review_v1.xlsx"
    workbook.save(output_path)
    print(f"Saved {output_path}")


if __name__ == "__main__":
    capture_screenshots(sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:5173")
    build_review_workbook()
