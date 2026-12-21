# Re-takes the "After" screenshots for the Before vs After page (W15) from the running app and
# saves them as public/compare/after/<name>.jpg, which the page shows next to the paper's figures.
#
# Needs: pip install playwright pillow, then: playwright install chromium
# Usage (from the project root, while the app runs):
#   npm run dev                                         (serves http://localhost:5173)
#   python docs/figures/_source/capture_after_screens.py [base URL, default http://localhost:5173]
#
# Uses a 1280 x 800 window, so the teacher screens show the side navigation (D3.8). Demo data is
# reset first, so the screenshots always show the same starting example.
import io
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

BASE_URL = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:5173"
OUTPUT_FOLDER = Path(__file__).resolve().parents[3] / "public" / "compare" / "after"
VIEWPORT = {"width": 1280, "height": 800}


def save_screenshot(page, name, clip=None):
    page.wait_for_timeout(400)
    png_bytes = page.screenshot(clip=clip)
    Image.open(io.BytesIO(png_bytes)).convert("RGB").save(OUTPUT_FOLDER / f"{name}.jpg", quality=82, progressive=True)
    print("saved", name)


def click_comfort_bar_until_finish(page):
    for _ in range(12):
        last_button = page.locator("section[aria-label='Comfort Bar'] button").last
        if last_button.inner_text().strip() == "Finish":
            return
        last_button.click()
        page.wait_for_timeout(150)


def main():
    OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport=VIEWPORT)

        # U1: student list.
        page.goto(BASE_URL + "/students")
        page.evaluate("localStorage.clear(); sessionStorage.clear()")
        page.reload()
        page.get_by_role("heading", name="Ahmed").wait_for()
        save_screenshot(page, "u1")

        # U2: skill step for Ahmed with his goal chosen in the group panel.
        page.goto(BASE_URL + "/create?student=ahmed")
        page.get_by_role("combobox", name="Child").wait_for()
        page.get_by_role("tabpanel").get_by_role("button", name="Express own requests and needs").click()
        save_screenshot(page, "u2")

        # U3: generating step with the progress bar part way.
        page.get_by_role("button", name="Next: describe scenes").click()
        page.get_by_role("button", name="School canteen, lunch time").click()
        page.get_by_role("button", name="Generate").click()
        page.wait_for_timeout(1700)
        save_screenshot(page, "u3")

        # U4: script editor with Scene 2 open.
        page.wait_for_url("**/create/script", timeout=15000)
        page.get_by_role("button", name="Scene 2", exact=False).first.click()
        save_screenshot(page, "u4")

        # U5: mode picker.
        page.goto(BASE_URL + "/session/demo-ahmed-canteen")
        page.locator("input[name=practice-mode]:checked").wait_for(state="attached")
        save_screenshot(page, "u5")

        # U6 to U9: Dialogue mode, then a break.
        page.get_by_role("button", name="Start Dialogue").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        page.get_by_role("button", name="Next line").click()
        save_screenshot(page, "u6")
        page.get_by_role("button", name="Next scene").click()
        page.get_by_role("button", name="Next line").click()
        save_screenshot(page, "u7")
        save_screenshot(page, "u8", clip={"x": 0, "y": 0, "width": 1280, "height": 400})
        page.get_by_role("button", name="I need a break").click()
        save_screenshot(page, "u9")
        page.get_by_role("button", name="I'm ready").click()
        page.get_by_role("button", name="Exit session").click()
        page.get_by_role("dialog").get_by_role("button", name="End session").click()
        page.wait_for_url("**/students")

        # U10: Exploration mode with two hints shown.
        page.goto(BASE_URL + "/session/demo-ahmed-canteen")
        page.locator("input[name=practice-mode]:checked").wait_for(state="attached")
        page.locator("label:has-text('Exploration')").click()
        page.get_by_role("button", name="Start Exploration").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        page.get_by_role("button", name="Show hint", exact=False).click()
        page.get_by_role("button", name="Show hint", exact=False).click()
        save_screenshot(page, "u10")

        # Gap 1: feelings check-in at the end of the session.
        click_comfort_bar_until_finish(page)
        page.get_by_role("button", name="Finish").click()
        page.get_by_text("How did you feel?").wait_for()
        save_screenshot(page, "gap1")
        page.get_by_role("button", name="Skip").click()
        page.get_by_text("Well done", exact=False).wait_for()
        page.get_by_role("button", name="Finish").click()
        page.wait_for_url("**/students")

        # Gap 2: Ahmed's Comfort Profile (wait until the "Session saved" message has gone).
        page.goto(BASE_URL + "/students/ahmed")
        page.get_by_text("Comfort Profile").first.wait_for()
        page.wait_for_timeout(3800)
        save_screenshot(page, "gap2")

        browser.close()


if __name__ == "__main__":
    main()
