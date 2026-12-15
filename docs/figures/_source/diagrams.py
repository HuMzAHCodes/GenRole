"""Generates the GenRole+ navigation map (D01) and task flow diagrams (D02-D04) as SVG."""
import os
import sys
from xml.sax.saxutils import escape
from wf_lib import (text, rect, line, path, group, WHITE, PANEL, SOFT, LINE, LINE_DARK,
                    TEXT_MUTED, TEXT_BODY, TEXT_STRONG, FILL_DARK, FILL_PRIMARY, FONT)

OUTPUT_DIR = sys.argv[1]


class Node:
    """A box in a diagram. kind: screen, action, start, end, decision, section."""

    def __init__(self, node_id, cx, cy, title, subtitle=None, kind="screen", w=230, h=64):
        self.node_id, self.cx, self.cy = node_id, cx, cy
        self.title, self.subtitle, self.kind = title, subtitle, kind
        self.w, self.h = (w, h) if kind != "decision" else (w, max(h, 110))

    def side(self, which, offset=0):
        """Point on the middle of a side: top, bottom, left, right."""
        half_w, half_h = self.w / 2, self.h / 2
        return {"top": (self.cx + offset, self.cy - half_h), "bottom": (self.cx + offset, self.cy + half_h),
                "left": (self.cx - half_w, self.cy + offset), "right": (self.cx + half_w, self.cy + offset)}[which]

    def svg(self):
        x, y = self.cx - self.w / 2, self.cy - self.h / 2
        if self.kind == "decision":
            shape = path(f"M {self.cx} {y} L {self.cx + self.w / 2} {self.cy} L {self.cx} {y + self.h} "
                         f"L {self.cx - self.w / 2} {self.cy} Z", WHITE, LINE_DARK, 1.8)
            title_colour = TEXT_STRONG
        elif self.kind in ("start", "end"):
            shape = rect(x, y, self.w, self.h, self.h / 2, FILL_PRIMARY, FILL_PRIMARY, 1.5)
            title_colour = WHITE
        elif self.kind == "section":
            shape = rect(x, y, self.w, self.h, 10, FILL_DARK, FILL_DARK, 1.5)
            title_colour = WHITE
        elif self.kind == "action":
            shape = rect(x, y, self.w, self.h, 10, SOFT, LINE_DARK, 1.5, "6 4")
            title_colour = TEXT_STRONG
        else:
            shape = rect(x, y, self.w, self.h, 10, WHITE, LINE_DARK, 1.8)
            title_colour = TEXT_STRONG
        lines = self.title.split("\n")
        total_lines = len(lines) + (1 if self.subtitle else 0)
        first_y = self.cy - (total_lines - 1) * 10 + 5
        parts = [shape]
        for index, content in enumerate(lines):
            parts.append(text(self.cx, first_y + index * 20, content, 15, 700, title_colour, "middle"))
        if self.subtitle:
            subtitle_colour = "#E0E0E0" if self.kind in ("start", "end", "section") else TEXT_MUTED
            parts.append(text(self.cx, first_y + len(lines) * 20, self.subtitle, 13, 400, subtitle_colour, "middle"))
        return group(self.node_id, *parts)


def arrow(arrow_id, points, label=None, label_at=None, dashed=False):
    """Polyline with an arrowhead at the last point. label_at = (x, y) for the label."""
    dash = ' stroke-dasharray="8 6"' if dashed else ""
    point_text = " ".join(f"{px},{py}" for px, py in points)
    parts = [f'<polyline points="{point_text}" fill="none" stroke="{FILL_DARK}" stroke-width="2"{dash} '
             f'stroke-linejoin="round"/>']
    (x1, y1), (x2, y2) = points[-2], points[-1]
    if x1 == x2:
        direction = 1 if y2 > y1 else -1
        head = f"M {x2 - 7} {y2 - 12 * direction} L {x2} {y2} L {x2 + 7} {y2 - 12 * direction} Z"
    else:
        direction = 1 if x2 > x1 else -1
        head = f"M {x2 - 12 * direction} {y2 - 7} L {x2} {y2} L {x2 - 12 * direction} {y2 + 7} Z"
    parts.append(path(head, FILL_DARK, FILL_DARK, 1))
    if label:
        label_x, label_y = label_at
        label_width = len(label) * 7.2 + 14
        parts.append(rect(label_x - label_width / 2, label_y - 15, label_width, 22, 4, WHITE, None))
        parts.append(text(label_x, label_y, label, 13, 700, TEXT_BODY, "middle"))
    return group(arrow_id, *parts)


def document(file_name, title, width, height, heading, subheading, *children):
    body = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
            f'viewBox="0 0 {width} {height}" font-family="{FONT}"><title>{escape(title)}</title>'
            + rect(0, 0, width, height, 0, WHITE, "#9E9E9E", 2, element_id="diagram-background")
            + text(40, 52, heading, 26, 700, TEXT_STRONG) + text(40, 80, subheading, 15, 400, TEXT_MUTED)
            + "".join(children) + "</svg>")
    with open(os.path.join(OUTPUT_DIR, file_name + ".svg"), "w") as svg_file:
        svg_file.write(body)


def legend(x, y):
    return group("legend",
                 rect(x, y, 26, 18, 4, WHITE, LINE_DARK, 1.8), text(x + 36, y + 14, "Screen (wireframe ID)", 13),
                 rect(x + 210, y, 26, 18, 4, SOFT, LINE_DARK, 1.5, "6 4"), text(x + 246, y + 14, "User action", 13),
                 path(f"M {x + 380} {y - 2} L {x + 396} {y + 9} L {x + 380} {y + 20} L {x + 364} {y + 9} Z", WHITE, LINE_DARK, 1.5),
                 text(x + 406, y + 14, "Decision", 13),
                 rect(x + 490, y, 40, 18, 9, FILL_PRIMARY, None), text(x + 540, y + 14, "Start / end", 13))


# ---------------------------------------------------------------- D01 Navigation map
root = Node("root", 640, 140, "GenRole+ teacher app", "top navigation: Students | Create | Reports", "section", 360, 60)
students = Node("section-students", 200, 250, "Students", None, "section", 200, 48)
create = Node("section-create", 640, 250, "Create (4-step wizard)", None, "section", 260, 48)
reports = Node("section-reports", 1080, 250, "Reports", None, "section", 200, 48)
compare = Node("section-compare", 1420, 250, "Before vs After", "demo page", "section", 220, 56)
w01 = Node("w01", 200, 350, "Student list", "W01")
w02 = Node("w02", 200, 460, "Student profile +\nComfort Profile", "W02", h=76)
w03 = Node("w03", 640, 350, "Step 1: choose skill", "W03")
w04 = Node("w04", 640, 440, "Step 2: describe scenes", "W04")
w05 = Node("w05", 640, 530, "Step 3: generating", "W05")
w06 = Node("w06", 640, 620, "Step 4: script editor", "W06")
w07 = Node("w07", 640, 710, "Approved", "W07")
report_list = Node("report-list", 1080, 350, "Report list", "per child")
w14 = Node("w14", 1080, 460, "Session report", "W14")
w15 = Node("w15", 1420, 350, "Before vs After", "W15")
child_band = rect(40, 790, 1520, 270, 16, PANEL, LINE, 1.5)
child_title = text(1536, 822, "Child session (full screen, no teacher navigation)", 16, 700, TEXT_STRONG, "end")
w08 = Node("w08", 260, 900, "Mode picker", "W08")
roleplay = Node("w09-w10", 640, 900, "Role play", "W09 Dialogue / W10 Exploration")
w12 = Node("w12", 1020, 900, "Feelings check-in", "W12")
w13 = Node("w13", 1380, 900, "Reward", "W13")
w11 = Node("w11", 640, 1010, "Break overlay", "W11", w=230, h=56)
nodes = [root, students, create, reports, compare, w01, w02, w03, w04, w05, w06, w07, report_list, w14, w15,
         w08, roleplay, w12, w13, w11]

document("D01_navigation_map", "D01 Navigation map", 1600, 1090, "D01  Navigation map",
         "Wide and shallow: three teacher sections, each at most one level deep; the creation flow is a linear wizard.",
         group("teacher-links",
               arrow("root-to-students", [root.side("left"), (200, 140), students.side("top")]),
               arrow("root-to-create", [root.side("bottom"), create.side("top")]),
               arrow("root-to-reports", [root.side("right"), (1080, 140), reports.side("top")]),
               arrow("root-to-compare", [(1080, 140), (1420, 140), compare.side("top")]),
               arrow("students-to-w01", [students.side("bottom"), w01.side("top")]),
               arrow("w01-to-w02", [w01.side("bottom"), w02.side("top")], "tap a child", (285, 403)),
               arrow("create-to-w03", [create.side("bottom"), w03.side("top")]),
               arrow("w03-to-w04", [w03.side("bottom"), w04.side("top")]),
               arrow("w04-to-w05", [w04.side("bottom"), w05.side("top")], "Generate", (700, 489)),
               arrow("w05-to-w06", [w05.side("bottom"), w06.side("top")]),
               arrow("w06-to-w07", [w06.side("bottom"), w07.side("top")], "Approve", (700, 669)),
               arrow("reports-to-list", [reports.side("bottom"), report_list.side("top")]),
               arrow("list-to-w14", [report_list.side("bottom"), w14.side("top")]),
               arrow("compare-to-w15", [compare.side("bottom"), w15.side("top")]),
               arrow("w14-to-w02", [w14.side("bottom"), (1080, 765), (60, 765), (60, 460), w02.side("left")], "Update Comfort Profile", (880, 769), dashed=True),
               arrow("w01-to-create", [w01.side("right"), w03.side("left")], "Create role play", (420, 342), dashed=True)),
         child_band, child_title,
         group("session-links",
               arrow("w07-to-w08", [w07.side("left"), (100, 710), (100, 900), w08.side("left")], "Start session", (330, 703)),
               arrow("w08-to-roleplay", [w08.side("right"), roleplay.side("left")], "pick a mode", (450, 893)),
               arrow("roleplay-to-w11", [roleplay.side("bottom", -40), (600, w11.cy - 28)], "I need a break / Pause", (510, 958)),
               arrow("w11-to-roleplay", [(680, w11.cy - 28), roleplay.side("bottom", 40)], "I'm ready", (740, 958)),
               arrow("roleplay-to-w12", [roleplay.side("right"), w12.side("left")], "after last scene", (830, 893)),
               arrow("w12-to-w13", [w12.side("right"), w13.side("left")])),
         *[node.svg() for node in nodes],
         legend(960, 40))


# ---------------------------------------------------------------- D02 Flow T1: Comfort Profile
t1_start = Node("start", 130, 220, "Start", "Sana, for Ahmed", "start", 190, 60)
t1_w01 = Node("open-students", 370, 220, "Students tab", "W01")
t1_tap = Node("tap-ahmed", 620, 220, "Tap Ahmed's card", None, "action", 200, 56)
t1_w02 = Node("comfort-profile", 860, 220, "Comfort Profile", "W02")
t1_decision = Node("use-preset", 1110, 220, "Use calm\npreset?", None, "decision", 190, 120)
t1_preset = Node("apply-preset", 1360, 220, "Tap 'Apply calm\npreset'", "sound off, motion still", "action", 230, 80)
t1_custom = Node("set-each", 1110, 400, "Set sound, motion,\nvisual style, text size", None, "action", 260, 72)
t1_save = Node("save", 1110, 560, "Tap Save", None, "action", 200, 56)
t1_toast = Node("saved", 840, 560, "'Comfort Profile saved'", "confirmation shown", "screen", 260, 64)
t1_end = Node("end", 540, 560, "End", "used in every role play", "end", 220, 60)
document("D02_flow_T1_comfort_profile", "D02 Flow T1: set up a child's Comfort Profile", 1520, 670,
         "D02  Task T1: set up a child's Comfort Profile", "Success criterion: saved without help in under 2 minutes (FR1, FR6, UR6)",
         arrow("a1", [t1_start.side("right"), t1_w01.side("left")]),
         arrow("a2", [t1_w01.side("right"), t1_tap.side("left")]),
         arrow("a3", [t1_tap.side("right"), t1_w02.side("left")]),
         arrow("a4", [t1_w02.side("right"), t1_decision.side("left")]),
         arrow("a5", [t1_decision.side("right"), t1_preset.side("left")], "Yes", (1225, 212)),
         arrow("a6", [t1_decision.side("bottom"), t1_custom.side("top")], "No", (1135, 318)),
         arrow("a7", [t1_preset.side("bottom"), (1360, 560), t1_save.side("right")]),
         arrow("a8", [t1_custom.side("bottom"), t1_save.side("top")]),
         arrow("a9", [t1_save.side("left"), t1_toast.side("right")]),
         arrow("a10", [t1_toast.side("left"), t1_end.side("right")]),
         *[node.svg() for node in [t1_start, t1_w01, t1_tap, t1_w02, t1_decision, t1_preset, t1_custom, t1_save, t1_toast, t1_end]],
         legend(40, 630))


# ---------------------------------------------------------------- D03 Flow T2: create and edit a role play
t2_start = Node("start", 120, 220, "Start", "Create tab", "start", 170, 60)
t2_w03 = Node("step-1", 340, 220, "Step 1: pick child,\nsearch skill", "W03", h=76)
t2_listed = Node("skill-listed", 590, 220, "Skill\nlisted?", None, "decision", 180, 120)
t2_own = Node("add-own", 590, 390, "Add your own skill", None, "action", 220, 56)
t2_pick = Node("pick-card", 840, 220, "Tap the skill card", None, "action", 210, 56)
t2_w04 = Node("step-2", 1090, 220, "Step 2: describe\nscenes", "W04", h=76)
t2_filled = Node("place-filled", 1330, 220, "Place\nfilled in?", None, "decision", 180, 120)
t2_hint = Node("generate-disabled", 1330, 390, "Generate stays\ndisabled + hint", None, "action", 220, 64)
t2_w05 = Node("step-3", 1330, 540, "Step 3: generating", "progress 'scene 2 of 4'")
t2_w06 = Node("step-4", 1060, 540, "Step 4: script\nas scene cards", "W06", h=76)
t2_change = Node("line-ok", 800, 540, "Line needs\na change?", None, "decision", 190, 120)
t2_edit = Node("edit-line", 800, 710, "Edit or regenerate\nthe line (Undo)", None, "action", 230, 64)
t2_preview = Node("preview", 540, 540, "Preview child view", None, "action", 210, 56)
t2_approve = Node("approve", 300, 540, "Approve script", "W07 'approved'", "screen", 210, 64)
t2_end = Node("end", 120, 710, "End", "ready to start", "end", 170, 60)
document("D03_flow_T2_create_roleplay", "D03 Flow T2: create and edit a personalised role play", 1480, 820,
         "D03  Task T2: create and edit a personalised role play", "Success criterion: approved script in 10 minutes or less, at most one error (FR7, FR8, FR9, UR4)",
         arrow("b1", [t2_start.side("right"), t2_w03.side("left")]),
         arrow("b2", [t2_w03.side("right"), t2_listed.side("left")]),
         arrow("b3", [t2_listed.side("right"), t2_pick.side("left")], "Yes", (708, 212)),
         arrow("b4", [t2_listed.side("bottom"), t2_own.side("top")], "No", (615, 315)),
         arrow("b5", [t2_own.side("right"), (840, 390), t2_pick.side("bottom")]),
         arrow("b6", [t2_pick.side("right"), t2_w04.side("left")]),
         arrow("b7", [t2_w04.side("right"), t2_filled.side("left")]),
         arrow("b8", [t2_filled.side("bottom"), t2_hint.side("top")], "No", (1355, 315)),
         arrow("b9", [t2_hint.side("left"), (1090, 390), t2_w04.side("bottom")], "fill in place", (1170, 382)),
         arrow("b10", [t2_filled.side("right"), (1450, 220), (1450, 540), t2_w05.side("right")], "Yes: Generate", (1385, 470)),
         arrow("b11", [t2_w05.side("left"), t2_w06.side("right")]),
         arrow("b12", [t2_w06.side("left"), t2_change.side("right")]),
         arrow("b13", [t2_change.side("bottom"), t2_edit.side("top")], "Yes", (825, 630)),
         arrow("b14", [t2_edit.side("right"), (1060, 710), t2_w06.side("bottom")], "back to cards", (980, 702)),
         arrow("b15", [t2_change.side("left"), t2_preview.side("right")], "No", (680, 532)),
         arrow("b16", [t2_preview.side("left"), t2_approve.side("right")]),
         arrow("b17", [t2_approve.side("bottom"), (300, 710), t2_end.side("right")]),
         *[node.svg() for node in [t2_start, t2_w03, t2_listed, t2_own, t2_pick, t2_w04, t2_filled, t2_hint,
                                   t2_w05, t2_w06, t2_change, t2_edit, t2_preview, t2_approve, t2_end]],
         legend(40, 785))


# ---------------------------------------------------------------- D04 Flow T3: session and report
t3_start = Node("start", 120, 220, "Start", "W07 'Start session'", "start", 190, 60)
t3_w08 = Node("mode-picker", 350, 220, "Mode picker", "W08 (recommended mode)")
t3_w09 = Node("role-play", 610, 220, "Role play scene", "W09 / W10")
t3_upset = Node("uncomfortable", 870, 220, "Child\nuncomfortable?", None, "decision", 200, 130)
t3_comfort = Node("comfort-action", 870, 410, "Pause, Sound off or\n'I need a break'", None, "action", 240, 64)
t3_w11 = Node("break", 610, 410, "Break overlay", "W11, logged")
t3_turn = Node("your-turn", 1120, 220, "'Your turn' cue:\nchild answers", None, "action", 220, 64)
t3_like = Node("like", 1350, 220, "Like / Not for me", None, "action", 200, 56)
t3_last = Node("last-scene", 1350, 410, "Last\nscene?", None, "decision", 170, 120)
t3_w12 = Node("check-in", 1350, 590, "Feelings check-in", "W12")
t3_w13 = Node("reward", 1100, 590, "Reward", "W13")
t3_w14 = Node("report", 830, 590, "Teacher opens\nsession report", "W14", h=76)
t3_find = Node("find-scene", 560, 590, "Find the scene\nwith the break", None, "action", 220, 64)
t3_update = Node("update-profile", 300, 590, "Update Comfort\nProfile", "back to W02", "action", 220, 76)
t3_end = Node("end", 120, 740, "End", "next session is calmer", "end", 200, 60)
document("D04_flow_T3_session_report", "D04 Flow T3: run a session and review the child's feedback", 1500, 840,
         "D04  Task T3: run a session and review the child's feedback",
         "Success criterion: pause reached in one tap; teacher finds the paused scene without help (FR2-FR5, FR10, UR1-UR3)",
         arrow("c1", [t3_start.side("right"), t3_w08.side("left")]),
         arrow("c2", [t3_w08.side("right"), t3_w09.side("left")]),
         arrow("c3", [t3_w09.side("right"), t3_upset.side("left")]),
         arrow("c4", [t3_upset.side("bottom"), t3_comfort.side("top")], "Yes", (895, 360)),
         arrow("c5", [t3_comfort.side("left"), t3_w11.side("right")]),
         arrow("c6", [t3_w11.side("top"), t3_w09.side("bottom")], "I'm ready", (660, 330)),
         arrow("c7", [t3_upset.side("right"), t3_turn.side("left")], "No", (990, 212)),
         arrow("c8", [t3_turn.side("right"), t3_like.side("left")]),
         arrow("c9", [t3_like.side("bottom"), t3_last.side("top")]),
         arrow("c10", [t3_last.side("right"), (1480, 410), (1480, 130), (610, 130), t3_w09.side("top")], "No: Next scene", (1045, 134)),
         arrow("c11", [t3_last.side("bottom"), t3_w12.side("top")], "Yes", (1375, 500)),
         arrow("c12", [t3_w12.side("left"), t3_w13.side("right")]),
         arrow("c13", [t3_w13.side("left"), t3_w14.side("right")], "later", (965, 582)),
         arrow("c14", [t3_w14.side("left"), t3_find.side("right")]),
         arrow("c15", [t3_find.side("left"), t3_update.side("right")]),
         arrow("c16", [t3_update.side("bottom"), (300, 740), t3_end.side("right")]),
         *[node.svg() for node in [t3_start, t3_w08, t3_w09, t3_upset, t3_comfort, t3_w11, t3_turn, t3_like,
                                   t3_last, t3_w12, t3_w13, t3_w14, t3_find, t3_update, t3_end]],
         legend(40, 805))
