"""After screenshots for the v2 improvements (EVALUATION.md, "Improvements in v2").

The before pictures are the v1 finding screenshots in docs/figures/findings-v1/. This script takes
the matching after pictures from a running v2 build into docs/figures/improvements-v2/.

Needs: pip install playwright, then: python -m playwright install chromium

Usage (from the repo root, with v2 running):
    python docs/figures/_source/improvements_v2.py http://localhost:5173
"""

import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

OUTPUT_FOLDER = Path(__file__).resolve().parents[1] / "improvements-v2"
LAPTOP = {"width": 1280, "height": 800}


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


def capture_all(base_url):
    OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)

    def save(page, file_name, **options):
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUTPUT_FOLDER / file_name), **options)
        print(f"saved {file_name}")

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport=LAPTOP)

        # F01 after: the open line is saved with the approval and the message says so;
        # the session then shows the teacher's wording. An empty open line stops the approval.
        open_script_for_ahmed(page, base_url)
        page.get_by_role("button", name="Edit: Might I request a glass of water?").click()
        page.get_by_label("Edit line for Ahmed").fill("")
        page.get_by_role("button", name="Approve script").click()
        page.get_by_role("alert").wait_for()
        save(page, "F01c_after_empty_line_stops_approval.png")
        page.get_by_label("Edit line for Ahmed").fill("Can I have water, please?")
        page.get_by_role("button", name="Approve script").click()
        page.get_by_role("heading", name="Role play approved").wait_for()
        save(page, "F01a_after_approved_with_open_line.png")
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
        save(page, "F01b_after_session_shows_new_line.png")

        # F03 after: End session on the break screen asks first.
        page.goto(f"{base_url}/session/demo-ahmed-canteen")
        page.get_by_role("button", name="Start Dialogue").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        page.get_by_role("button", name="I need a break").click()
        page.get_by_role("heading", name="Break time.").wait_for()
        page.get_by_role("button", name="End session").click()
        page.get_by_role("heading", name="End this session?").wait_for()
        save(page, "F03_after_break_end_asks_first.png")

        # F04 after: the Comfort Bar uses the Comfort Profile's words.
        reset(page, base_url)
        page.goto(f"{base_url}/session/demo-ahmed-canteen")
        page.get_by_role("button", name="Start Dialogue").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        save(page, "F04a_after_comfort_bar_sound_low.png")
        page.get_by_role("button", name="Motion: Still").click()
        save(page, "F04b_after_motion_gentle.png")

        # F05 after: the save bar stays in view while there are unsaved changes.
        reset(page, base_url)
        page.goto(f"{base_url}/students/bilal")
        page.get_by_role("heading", name="Comfort Profile").wait_for()
        page.get_by_role("radio", name="Low", exact=True).click()
        save(page, "F05_after_save_bar_in_view.png")

        browser.close()


if __name__ == "__main__":
    capture_all(sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:5173")
