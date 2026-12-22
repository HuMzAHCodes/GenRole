"""Annotated v2 screenshots for the report (Milestone 2, item 4: evidence of principles and patterns).

Takes three screens from a running v2 build and draws a numbered outline around each element the
report explains. Element positions come from the page itself, so the markers stay on target if the
layout changes. Output: docs/figures/annotated-v2/A1_skill_step.png, A2_comfort_profile.png,
A3_role_play.png. The numbers match the legend tables in the report.

Usage (from the repo root, with v2 running):
    python docs/figures/_source/annotate_v2.py http://localhost:5173
"""

import io
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

OUTPUT_FOLDER = Path(__file__).resolve().parents[1] / "annotated-v2"
LAPTOP = {"width": 1280, "height": 800}
MARKER_COLOUR = (200, 30, 30)


def load_font(size):
    for name in ("arialbd.ttf", "Arial Bold.ttf", "DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def annotate(screenshot_bytes, boxes, output_path):
    image = Image.open(io.BytesIO(screenshot_bytes)).convert("RGB")
    draw = ImageDraw.Draw(image)
    font = load_font(18)
    for number, box in enumerate(boxes, start=1):
        if box is None:
            continue
        left, top = box["x"] - 4, box["y"] - 4
        right, bottom = box["x"] + box["width"] + 4, box["y"] + box["height"] + 4
        draw.rectangle([left, top, right, bottom], outline=MARKER_COLOUR, width=3)
        radius = 14
        centre_x = max(radius + 2, left)
        centre_y = max(radius + 2, top)
        draw.ellipse([centre_x - radius, centre_y - radius, centre_x + radius, centre_y + radius], fill=MARKER_COLOUR)
        label = str(number)
        text_box = draw.textbbox((0, 0), label, font=font)
        draw.text((centre_x - (text_box[2] - text_box[0]) / 2, centre_y - (text_box[3] - text_box[1]) / 2 - text_box[1]), label, fill="white", font=font)
    image.save(output_path)
    print(f"saved {output_path.name}")


def union(*locator_boxes):
    present = [box for box in locator_boxes if box]
    left = min(box["x"] for box in present)
    top = min(box["y"] for box in present)
    right = max(box["x"] + box["width"] for box in present)
    bottom = max(box["y"] + box["height"] for box in present)
    return {"x": left, "y": top, "width": right - left, "height": bottom - top}


def reset(page, base_url):
    page.goto(f"{base_url}/students")
    page.evaluate("localStorage.clear(); sessionStorage.clear()")
    page.reload()
    page.get_by_role("heading", name="Ahmed").wait_for()


def capture_all(base_url):
    OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport=LAPTOP)

        # A1: skill step (wizard pattern, card grid with search, good defaults).
        reset(page, base_url)
        page.get_by_role("link", name="Create role play for Ahmed").click()
        page.get_by_text("Step 1 of 4").wait_for()
        page.wait_for_timeout(400)
        main = page.locator("main")
        boxes = [
            union(main.get_by_text("Step 1 of 4").bounding_box(), main.locator("ol").first.bounding_box()),
            page.get_by_role("combobox", name="Child").bounding_box(),
            union(page.get_by_text("Suggested: Ahmed's goal").bounding_box(), main.get_by_role("button", name="Express own requests and needs").first.bounding_box()),
            union(page.get_by_label("Search skills").bounding_box(), page.get_by_role("button", name="Add your own skill").bounding_box()),
            page.get_by_role("tablist").bounding_box(),
            page.get_by_role("tabpanel").bounding_box(),
            page.get_by_role("button", name="Next: describe scenes").bounding_box(),
        ]
        annotate(page.screenshot(), boxes, OUTPUT_FOLDER / "A1_skill_step.png")

        # A2: Comfort Profile (preferences panel, calm preset, live preview, draft until Save).
        page.goto(f"{base_url}/students/bilal")
        page.get_by_role("heading", name="Comfort Profile").wait_for()
        page.get_by_role("radio", name="Low", exact=True).click()
        page.wait_for_timeout(400)
        sound_group = page.get_by_role("radiogroup").first
        boxes = [
            page.get_by_role("button", name="Apply calm preset").bounding_box(),
            sound_group.bounding_box(),
            page.get_by_text("Preview for Bilal", exact=False).locator("xpath=..").bounding_box(),
            union(page.get_by_text("You have unsaved changes.").bounding_box(), page.get_by_role("button", name="Save", exact=True).bounding_box()),
            page.get_by_role("navigation", name="Main sections").bounding_box(),
        ]
        annotate(page.screenshot(), boxes, OUTPUT_FOLDER / "A2_comfort_profile.png")

        # A3: role play in Dialogue mode (persistent toolbar, escape hatch, visual status cue).
        reset(page, base_url)
        page.goto(f"{base_url}/session/demo-ahmed-canteen")
        page.get_by_role("button", name="Start Dialogue").click()
        page.get_by_text("Scene 1 of 4").wait_for()
        page.get_by_role("button", name="Next line").click()
        page.wait_for_timeout(400)
        boxes = [
            page.get_by_text("Scene 1 of 4").locator("xpath=..").bounding_box(),
            union(page.get_by_role("button", name="Like").bounding_box(), page.get_by_role("button", name="Not for me").bounding_box()),
            page.get_by_role("region", name="Conversation").bounding_box(),
            page.get_by_text("Your turn", exact=True).bounding_box(),
            union(page.get_by_role("button", name="Pause").bounding_box(), page.get_by_role("button", name="Motion: Still").bounding_box()),
            page.get_by_role("button", name="I need a break").bounding_box(),
            page.get_by_role("button", name="Next scene").bounding_box(),
            page.get_by_role("button", name="Exit session").bounding_box(),
        ]
        annotate(page.screenshot(), boxes, OUTPUT_FOLDER / "A3_role_play.png")

        browser.close()


if __name__ == "__main__":
    capture_all(sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:5173")
