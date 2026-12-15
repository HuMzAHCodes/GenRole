"""Small helper library for drawing low-fidelity greyscale wireframes as SVG.

Every element is a plain SVG shape or <text> so Figma imports it as editable
layers. Groups get readable ids, which become layer names in Figma.
"""
from xml.sax.saxutils import escape

WIDTH, HEIGHT = 1280, 800
FONT = "Inter, Arial, sans-serif"

# Greyscale palette used across all wireframes
WHITE = "#FFFFFF"
PANEL = "#F2F2F2"
SOFT = "#F7F7F7"
LINE_LIGHT = "#E0E0E0"
LINE = "#BDBDBD"
LINE_DARK = "#757575"
TEXT_MUTED = "#757575"
TEXT_BODY = "#424242"
TEXT_STRONG = "#212121"
FILL_DARK = "#616161"
FILL_PRIMARY = "#424242"


def text(x, y, content, size=16, weight=400, fill=TEXT_BODY, anchor="start"):
    weight_attr = f' font-weight="{weight}"' if weight != 400 else ""
    return (f'<text x="{x}" y="{y}" font-size="{size}"{weight_attr} fill="{fill}" '
            f'text-anchor="{anchor}">{escape(content)}</text>')


def rect(x, y, w, h, rx=0, fill=WHITE, stroke=LINE_DARK, stroke_width=1.5, dash=None, element_id=None):
    id_attr = f' id="{element_id}"' if element_id else ""
    dash_attr = f' stroke-dasharray="{dash}"' if dash else ""
    stroke_attr = f' stroke="{stroke}" stroke-width="{stroke_width}"' if stroke else ""
    return f'<rect{id_attr} x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"{stroke_attr}{dash_attr}/>'


def line(x1, y1, x2, y2, stroke=LINE_DARK, width=1.5, dash=None):
    dash_attr = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="{width}"{dash_attr}/>'


def circle(cx, cy, r, fill=WHITE, stroke=LINE_DARK, width=1.5):
    stroke_attr = f' stroke="{stroke}" stroke-width="{width}"' if stroke else ""
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"{stroke_attr}/>'


def path(d, fill="none", stroke=LINE_DARK, width=2):
    return (f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" '
            f'stroke-linecap="round" stroke-linejoin="round"/>')


def group(group_id, *children):
    return f'<g id="{group_id}">' + "".join(children) + "</g>"


def svg_document(title, *children, width=WIDTH, height=HEIGHT):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
            f'viewBox="0 0 {width} {height}" font-family="{FONT}">'
            f'<title>{escape(title)}</title>'
            + rect(0, 0, width, height, 0, WHITE, "#9E9E9E", 2, element_id="screen-background")
            + "".join(children) + "</svg>")


def button(group_id, x, y, w, h, label, kind="secondary", size=16, rx=8):
    """kind: primary (dark fill), secondary (outlined), ghost (no border), disabled."""
    if kind == "primary":
        return group(group_id, rect(x, y, w, h, rx, FILL_PRIMARY, FILL_PRIMARY, 1.5),
                     text(x + w / 2, y + h / 2 + size * 0.36, label, size, 700, WHITE, "middle"))
    if kind == "disabled":
        return group(group_id, rect(x, y, w, h, rx, PANEL, LINE, 1.5),
                     text(x + w / 2, y + h / 2 + size * 0.36, label, size, 400, "#9E9E9E", "middle"))
    if kind == "ghost":
        return group(group_id, text(x + w / 2, y + h / 2 + size * 0.36, label, size, 400, TEXT_BODY, "middle"))
    return group(group_id, rect(x, y, w, h, rx, WHITE, LINE_DARK, 1.5),
                 text(x + w / 2, y + h / 2 + size * 0.36, label, size, 400, TEXT_STRONG, "middle"))


def image_placeholder(group_id, x, y, w, h, label, rx=8, label_size=14):
    return group(group_id,
                 rect(x, y, w, h, rx, SOFT, LINE, 1.5),
                 line(x, y, x + w, y + h, LINE_LIGHT, 1.5),
                 line(x + w, y, x, y + h, LINE_LIGHT, 1.5),
                 text(x + w / 2, y + h / 2 + 5, label, label_size, 400, TEXT_MUTED, "middle") if label else "")


def input_field(group_id, x, y, w, label, value, placeholder=False, hint=None, h=48):
    parts = [text(x, y - 10, label, 14, 700, TEXT_BODY),
             rect(x, y, w, h, 8, WHITE, LINE_DARK, 1.5),
             text(x + 16, y + h / 2 + 6, value, 16, 400, TEXT_MUTED if placeholder else TEXT_STRONG)]
    if hint:
        parts.append(text(x, y + h + 22, hint, 13, 400, TEXT_MUTED))
    return group(group_id, *parts)


def segmented_control(group_id, x, y, label, options, selected, option_width=150, h=48):
    parts = [text(x, y - 10, label, 14, 700, TEXT_BODY)]
    for index, option in enumerate(options):
        option_x = x + index * option_width
        is_selected = option == selected
        parts.append(rect(option_x, y, option_width, h, 8,
                          FILL_PRIMARY if is_selected else WHITE, LINE_DARK, 1.5))
        parts.append(text(option_x + option_width / 2, y + h / 2 + 6, option, 15,
                          700 if is_selected else 400, WHITE if is_selected else TEXT_BODY, "middle"))
    return group(group_id, *parts)


def chip(x, y, label, w=None, filled=False):
    chip_width = w or (len(label) * 8 + 28)
    return (rect(x, y, chip_width, 28, 14, FILL_DARK if filled else PANEL, None if filled else LINE, 1)
            + text(x + chip_width / 2, y + 19, label, 13, 400, WHITE if filled else TEXT_BODY, "middle"))


def avatar(cx, cy, r):
    """Simple head-and-shoulders placeholder for a photo."""
    return (circle(cx, cy, r, SOFT, LINE_DARK, 1.5)
            + circle(cx, cy - r * 0.2, r * 0.32, WHITE, LINE_DARK, 1.2)
            + path(f"M {cx - r * 0.55} {cy + r * 0.62} Q {cx} {cy + r * 0.05} {cx + r * 0.55} {cy + r * 0.62}",
                   "none", LINE_DARK, 1.2))


def teacher_shell(active_tab, page_title, subtitle=None):
    """Top navigation used on every teacher screen: logo, three tabs, teacher name."""
    tabs = [("Students", 300), ("Create", 430), ("Reports", 550)]
    parts = [rect(0, 0, WIDTH, 64, 0, PANEL, LINE, 1),
             rect(24, 16, 32, 32, 8, FILL_DARK, None),
             text(68, 39, "GenRole+", 20, 700, TEXT_STRONG)]
    for name, tab_x in tabs:
        is_active = name == active_tab
        parts.append(text(tab_x, 39, name, 16, 700 if is_active else 400,
                          TEXT_STRONG if is_active else TEXT_BODY, "middle"))
        if is_active:
            parts.append(rect(tab_x - 44, 60, 88, 4, 2, FILL_PRIMARY, None))
    parts += [circle(1200, 32, 16, SOFT, LINE_DARK, 1.5), text(1176, 38, "Ms. Sana", 15, 400, TEXT_BODY, "end")]
    header = [group("top-navigation", *parts), text(40, 112, page_title, 28, 700, TEXT_STRONG)]
    if subtitle:
        header.append(text(40, 140, subtitle, 15, 400, TEXT_MUTED))
    return group("page-header", *header)


def step_bar(current_step):
    """Wizard step indicator: four numbered steps with labels."""
    labels = ["Choose skill", "Describe scenes", "Generate", "Review script"]
    parts = [text(1240, 112, f"Step {current_step} of 4", 16, 700, TEXT_BODY, "end")]
    start_x, gap = 360, 190
    for index, label in enumerate(labels, start=1):
        center_x = start_x + (index - 1) * gap
        if index < 4:
            parts.append(line(center_x + 18, 168, center_x + gap - 18, 168,
                              FILL_DARK if index < current_step else LINE, 3))
        done_or_current = index <= current_step
        parts.append(circle(center_x, 168, 16, FILL_PRIMARY if done_or_current else WHITE, LINE_DARK, 1.5))
        parts.append(text(center_x, 174, str(index), 15, 700, WHITE if done_or_current else TEXT_BODY, "middle"))
        parts.append(text(center_x, 206, label, 14, 700 if index == current_step else 400,
                          TEXT_STRONG if index == current_step else TEXT_MUTED, "middle"))
    return group("step-bar", *parts)


def wizard_footer(back_label, next_label, back_disabled=False, next_kind="primary"):
    return group("wizard-footer",
                 line(0, 712, WIDTH, 712, LINE, 1),
                 button("back-button", 40, 728, 160, 52, back_label, "disabled" if back_disabled else "secondary"),
                 button("next-button", 1040, 728, 200, 52, next_label, next_kind))


def child_top_bar(mode_label, scene_number, scene_total=4):
    parts = [rect(0, 0, WIDTH, 72, 0, PANEL, LINE, 1),
             rect(24, 16, 220, 40, 20, WHITE, LINE_DARK, 1.5),
             text(134, 42, f"Mode: {mode_label}", 16, 400, TEXT_BODY, "middle"),
             text(640, 34, f"Scene {scene_number} of {scene_total}", 20, 700, TEXT_STRONG, "middle")]
    first_dot_x = 640 - (scene_total - 1) * 12
    for index in range(scene_total):
        is_reached = index < scene_number
        parts.append(circle(first_dot_x + index * 24, 52, 6, FILL_DARK if is_reached else WHITE, FILL_DARK, 1.5))
    parts.append(button("exit-button", 1096, 16, 160, 40, "Exit session", "secondary", 16))
    return group("top-bar", *parts)


def comfort_bar(break_highlight=False):
    """Bottom Comfort Bar shown on every role-play screen (same layout as W09)."""
    parts = [rect(0, 652, WIDTH, 148, 0, PANEL, LINE, 1),
             text(24, 676, "Comfort Bar (always visible)", 14, 400, TEXT_MUTED),
             group("pause-button", rect(24, 688, 96, 96, 16, WHITE, FILL_DARK, 2),
                   rect(56, 708, 10, 36, 2, FILL_DARK, None), rect(76, 708, 10, 36, 2, FILL_DARK, None),
                   text(72, 770, "Pause", 16, 400, TEXT_BODY, "middle")),
             group("sound-toggle", rect(136, 688, 112, 96, 16, WHITE, FILL_DARK, 2),
                   path("M 174 716 L 184 716 L 198 704 L 198 744 L 184 732 L 174 732 Z"),
                   line(204, 714, 218, 734, FILL_DARK, 2), line(218, 714, 204, 734, FILL_DARK, 2),
                   text(192, 770, "Sound: Off", 16, 400, TEXT_BODY, "middle")),
             group("motion-toggle", rect(264, 688, 128, 96, 16, WHITE, FILL_DARK, 2),
                   circle(328, 724, 16, "none", FILL_DARK, 2), line(316, 712, 340, 736, FILL_DARK, 2),
                   text(328, 770, "Motion: Still", 16, 400, TEXT_BODY, "middle")),
             group("break-button", rect(420, 688, 420, 96, 16, "#9E9E9E", FILL_PRIMARY, 4 if break_highlight else 2),
                   text(630, 746, "I need a break", 28, 700, WHITE, "middle")),
             group("next-scene-button", rect(1040, 688, 216, 96, 16, WHITE, FILL_PRIMARY, 2),
                   text(1128, 746, "Next scene", 24, 400, TEXT_STRONG, "middle"),
                   path("M 1200 722 L 1220 736 L 1200 750", "none", FILL_PRIMARY, 3))]
    return group("comfort-bar", *parts)


def note(x, y, content, size=13):
    """Small grey annotation explaining behaviour (part of the wireframe)."""
    return text(x, y, content, size, 400, TEXT_MUTED)


def checkmark(cx, cy, size=10, colour=FILL_DARK):
    return path(f"M {cx - size} {cy} L {cx - size * 0.3} {cy + size * 0.7} L {cx + size} {cy - size * 0.8}",
                "none", colour, 2.5)
