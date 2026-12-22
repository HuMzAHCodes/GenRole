"""Captures the high-fidelity prototype screenshots for the Milestone 2 report.

Walks through tasks T1 to T3 on a running GenRole+ build and saves one PNG per screen into
docs/figures/screens-<label>/ (for example screens-v1 for the version the group evaluated).

Needs: pip install playwright, then: python -m playwright install chromium

Usage (from the repo root):
    python docs/figures/_source/capture_report_screens.py https://gen-role.vercel.app v1
"""

import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

VIEWPORT = {"width": 1280, "height": 800}
SETTLE_MS = 500


def capture_all(base_url, label):
    output_folder = Path(__file__).resolve().parents[1] / f"screens-{label}"
    output_folder.mkdir(parents=True, exist_ok=True)

    def shot(page, file_name, full_page=False):
        page.wait_for_timeout(SETTLE_MS)
        page.screenshot(path=str(output_folder / f"{file_name}.png"), full_page=full_page)
        print(f"saved {file_name}")

    def wait_for_toast_to_close(page):
        # Confirmation toasts stay 3.5 s; screens that are not about that feedback are taken without one.
        page.locator("div[aria-live='polite'].fixed").locator("*").first.wait_for(state="detached", timeout=6000)

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport=VIEWPORT)

        # Start from the demo data, as the evaluators do after "Reset demo data".
        page.goto(f"{base_url}/students")
        page.evaluate("localStorage.clear(); sessionStorage.clear()")
        page.reload()
        page.get_by_role("heading", name="Ahmed").wait_for()
        shot(page, "W01_students")

        # Dialog D1: add student, then close it.
        page.get_by_role("button", name="Add student").click()
        shot(page, "D1_add_student_dialog")
        page.keyboard.press("Escape")

        # T1 screens: Bilal's Comfort Profile with unsaved changes, then the leave warning (D2).
        page.get_by_role("link", name="Open profile for Bilal").click()
        page.get_by_role("heading", name="Comfort Profile").wait_for()
        shot(page, "W02_profile_bilal_before")
        page.get_by_role("radio", name="Low", exact=True).click()
        page.get_by_role("radio", name="Still", exact=True).click()
        page.get_by_role("radio", name="Real photo", exact=True).click()
        page.get_by_role("radio", name="Large", exact=True).click()
        shot(page, "W02_profile_bilal_unsaved", full_page=True)
        page.get_by_role("navigation", name="Main sections").get_by_role("link", name="Students").click()
        page.get_by_role("dialog").wait_for()
        shot(page, "D2_leave_without_saving")
        page.get_by_role("button", name="Save and leave").click()
        page.get_by_role("heading", name="Students").wait_for()
        shot(page, "W01_students_after_T1")
        wait_for_toast_to_close(page)

        # T2: create the canteen role play for Ahmed.
        page.get_by_role("link", name="Create role play for Ahmed").click()
        page.get_by_text("Step 1 of 4").wait_for()
        shot(page, "W03_create_skill_start")
        page.get_by_role("combobox", name="Child").click()
        shot(page, "W03_child_dropdown_open")
        page.keyboard.press("Escape")
        page.get_by_role("tab").nth(2).click()
        shot(page, "W03_create_skill_other_group")
        page.get_by_label("Search skills").fill("needs")
        page.get_by_role("button", name="Express own requests and needs").click()
        shot(page, "W03_create_skill_selected")
        page.get_by_role("button", name="Add your own skill").click()
        shot(page, "D3_add_own_skill_dialog")
        page.keyboard.press("Escape")

        page.get_by_role("button", name="Next: describe scenes").click()
        page.get_by_text("Step 2 of 4").wait_for()
        page.get_by_role("button", name="School canteen, lunch time").click()
        page.get_by_label("Reward picture").fill("Train sticker")
        shot(page, "W04_create_scenes", full_page=True)

        page.get_by_role("button", name="Generate").click()
        page.wait_for_timeout(1700)
        page.screenshot(path=str(output_folder / "W05_generating.png"))
        print("saved W05_generating")

        page.wait_for_url("**/create/script", timeout=20000)
        page.get_by_role("button", name="Scene 2").click()
        shot(page, "W06_script_scene2", full_page=True)
        page.get_by_role("button", name="Edit: Might I request a glass of water?").click()
        shot(page, "W06_script_editing_line")
        page.get_by_label("Edit line for Ahmed").fill("Can I have water, please?")
        page.keyboard.press("Enter")
        shot(page, "W06_script_line_edited", full_page=True)

        page.get_by_role("button", name="Approve script").click()
        page.get_by_role("heading", name="Role play approved").wait_for()
        shot(page, "W07_approved")

        # T3: run the ready-made canteen role play in Dialogue mode with a break in Scene 2.
        page.goto(f"{base_url}/session/demo-ahmed-canteen")
        page.get_by_role("heading", name="Choose how to practise").wait_for()
        shot(page, "W08_mode_picker")
        page.get_by_role("button", name="Start Dialogue").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        shot(page, "W09_dialogue_scene1_start")
        page.get_by_role("button", name="Next line").click()
        shot(page, "W09_dialogue_your_turn")
        page.get_by_role("button", name="Next scene").click()
        page.get_by_text("Scene 2 of 4").wait_for()

        page.get_by_role("button", name="I need a break").click()
        page.get_by_role("heading", name="Break time.").wait_for()
        shot(page, "W11_break_screen")
        page.get_by_role("button", name="Go on with sound off").click()
        page.get_by_role("button", name="Like").click()
        shot(page, "W09_dialogue_scene2_after_break")

        page.get_by_role("button", name="Exit session").click()
        page.get_by_role("dialog").wait_for()
        shot(page, "D4_end_session_dialog")
        page.get_by_role("button", name="Keep playing").click()

        forward_button = page.get_by_role("region", name="Comfort Bar").get_by_role("button").last
        for _ in range(20):
            if forward_button.inner_text().strip().startswith("Finish"):
                break
            forward_button.click()
            page.wait_for_timeout(150)
        forward_button.click()
        page.get_by_role("heading", name="How did you feel?").wait_for()
        shot(page, "W12_check_in")
        page.get_by_role("button", name="Happy").click()
        page.get_by_role("heading", name="Well done, Ahmed!").wait_for()
        page.wait_for_timeout(1200)
        shot(page, "W13_reward")
        page.get_by_role("button", name="Finish").click()
        page.get_by_role("heading", name="Students").wait_for()
        wait_for_toast_to_close(page)

        # T3 (teacher, next day): reports and the session report.
        page.get_by_role("navigation", name="Main sections").get_by_role("link", name="Reports").click()
        page.get_by_role("heading", name="Session reports").wait_for()
        shot(page, "W14_reports_list")
        page.get_by_role("link", name="Ahmed:").first.click()
        page.get_by_role("heading", name="What happened in each scene").wait_for()
        shot(page, "W14_session_report", full_page=True)
        page.get_by_role("button", name="Update Comfort Profile").click()
        shot(page, "W14_session_report_updated", full_page=True)

        # Exploration mode with hints (W10).
        page.goto(f"{base_url}/session/demo-ahmed-canteen")
        page.get_by_role("heading", name="Choose how to practise").wait_for()
        page.get_by_text("Exploration", exact=True).first.click()
        page.get_by_role("button", name="Start Exploration").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        page.get_by_role("button", name="Show hint 1 of 3").click()
        page.get_by_role("button", name="Show hint 2 of 3").click()
        shot(page, "W10_exploration_hints")

        # Before vs After (W15) and the not-found page (D5).
        page.goto(f"{base_url}/compare?item=u9")
        page.get_by_role("heading", name="Before vs After").wait_for()
        shot(page, "W15_before_after_u9", full_page=True)
        page.goto(f"{base_url}/abc")
        shot(page, "D5_not_found")

        # Phone width (D6).
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto(f"{base_url}/students")
        shot(page, "D6_phone_students")

        # Tablet width (D7): top bar instead of the side navigation.
        page.set_viewport_size({"width": 768, "height": 1024})
        page.goto(f"{base_url}/students")
        shot(page, "D7_tablet_students")

        browser.close()


if __name__ == "__main__":
    capture_all(sys.argv[1].rstrip("/"), sys.argv[2])
