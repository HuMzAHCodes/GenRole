"""Generates the GenRole+ low-fidelity wireframes (W01-W15, except W09 which is hand-made)."""
import os
import sys
from wf_lib import *

OUTPUT_DIR = sys.argv[1]


def save(file_name, title, *children):
    with open(os.path.join(OUTPUT_DIR, file_name + ".svg"), "w") as svg_file:
        svg_file.write(svg_document(title, *children))


# ---------------------------------------------------------------- W01 Student list
def student_card(card_id, x, y, name, age, goal, comfort_chips):
    parts = [rect(x, y, 380, 250, 12, WHITE, LINE_DARK, 1.5),
             avatar(x + 56, y + 60, 36),
             text(x + 108, y + 54, name, 20, 700, TEXT_STRONG),
             text(x + 108, y + 78, f"Age {age}", 14, 400, TEXT_MUTED),
             text(x + 24, y + 128, "Goal: " + goal, 15, 400, TEXT_BODY)]
    chip_x = x + 24
    for label in comfort_chips:
        parts.append(chip(chip_x, y + 146, label))
        chip_x += len(label) * 8 + 36
    parts.append(button(card_id + "-open", x + 24, y + 190, 150, 40, "Open profile"))
    parts.append(button(card_id + "-create", x + 186, y + 190, 170, 40, "Create role play", "primary", 15))
    return group(card_id, *parts)


save("W01_student_list", "W01 Student list",
     teacher_shell("Students", "Students", "Pick a child to set comfort settings or create a role play"),
     group("search-and-add",
           rect(40, 160, 480, 48, 8, WHITE, LINE_DARK, 1.5),
           circle(66, 184, 8, "none", LINE_DARK, 2), line(72, 190, 78, 196, LINE_DARK, 2),
           text(88, 190, "Search students", 16, 400, TEXT_MUTED),
           button("add-student-button", 1060, 160, 180, 48, "+ Add student")),
     student_card("student-card-ahmed", 40, 236, "Ahmed", 10, "Express needs and requests", ["Sound off", "Calm preset"]),
     student_card("student-card-sara", 450, 236, "Sara", 8, "Greet others", ["Photo style"]),
     student_card("student-card-bilal", 860, 236, "Bilal", 12, "Take turns in a conversation", ["Large text"]),
     student_card("student-card-zainab", 40, 506, "Zainab", 9, "Ask for help", ["Motion still"]),
     student_card("student-card-omar", 450, 506, "Omar", 11, "Recognise feelings", ["Sound low"]),
     group("empty-slot", rect(860, 506, 380, 250, 12, WHITE, LINE, 1.5, "8 6"),
           text(1050, 636, "+ Add student", 18, 400, TEXT_MUTED, "middle")))


# ---------------------------------------------------------------- W02 Student profile + Comfort Profile
save("W02_student_profile_comfort", "W02 Student profile and Comfort Profile",
     teacher_shell("Students", "Ahmed", "Students  >  Ahmed"),
     group("profile-card",
           rect(40, 160, 340, 600, 12, WHITE, LINE_DARK, 1.5),
           avatar(210, 236, 56),
           text(210, 322, "Ahmed, 10", 20, 700, TEXT_STRONG, "middle"),
           text(64, 368, "Goal", 14, 700, TEXT_BODY), text(64, 392, "Express needs and requests", 15),
           text(64, 432, "Notes", 14, 700, TEXT_BODY), text(64, 456, "Covers ears at loud sounds.", 15),
           text(64, 478, "Likes trains and real photos.", 15),
           text(64, 522, "Past role plays", 14, 700, TEXT_BODY),
           rect(64, 536, 292, 44, 8, SOFT, LINE, 1), text(80, 564, "Canteen: asking for water", 15),
           rect(64, 588, 292, 44, 8, SOFT, LINE, 1), text(80, 616, "Library: asking for a book", 15),
           button("view-reports-button", 64, 688, 292, 44, "View session reports")),
     group("comfort-profile-panel",
           rect(408, 160, 832, 600, 12, WHITE, LINE_DARK, 1.5),
           text(440, 202, "Comfort Profile", 22, 700, TEXT_STRONG),
           text(440, 228, "These settings apply to every role play for Ahmed.", 15, 400, TEXT_MUTED),
           button("calm-preset-button", 1020, 180, 196, 44, "Apply calm preset"),
           segmented_control("sound-setting", 440, 288, "Sound", ["Off", "Low", "Normal"], "Off", 140),
           segmented_control("motion-setting", 440, 380, "Motion", ["Still", "Gentle", "Full"], "Still", 140),
           segmented_control("visual-style-setting", 440, 472, "Visual style",
                             ["Real photo", "Realistic drawing", "Cartoon", "Simple sketch"], "Real photo", 190),
           segmented_control("text-size-setting", 440, 564, "Text size", ["Normal", "Large", "Extra large"], "Large", 140),
           note(440, 644, "Calm preset = sound off, motion still. Nothing plays until someone turns it on."),
           button("cancel-button", 860, 688, 160, 48, "Cancel"),
           button("save-button", 1036, 688, 180, 48, "Save", "primary")),
     group("saved-toast", rect(1000, 96, 240, 44, 8, FILL_DARK, None),
           checkmark(1026, 118, 8, WHITE), text(1048, 124, "Comfort Profile saved", 15, 400, WHITE)))


# ---------------------------------------------------------------- W03 Wizard step 1: choose skill
def skill_card(card_id, x, y, label, selected=False):
    return group(card_id, rect(x, y, 300, 56, 10, FILL_PRIMARY if selected else WHITE, LINE_DARK, 1.5),
                 text(x + 18, y + 34, label, 15, 700 if selected else 400, WHITE if selected else TEXT_STRONG),
                 checkmark(x + 276, y + 28, 8, WHITE) if selected else "")


save("W03_wizard_step1_skill", "W03 Create wizard step 1: choose child and skill",
     teacher_shell("Create", "Create a role play"),
     step_bar(1),
     group("child-picker", text(40, 252, "Child", 14, 700), rect(40, 262, 300, 48, 8, WHITE, LINE_DARK, 1.5),
           text(56, 292, "Ahmed", 16, 400, TEXT_STRONG), path("M 310 280 L 318 290 L 326 280")),
     group("skill-search", text(372, 252, "Social skill", 14, 700),
           rect(372, 262, 560, 48, 8, WHITE, LINE_DARK, 1.5),
           circle(398, 286, 8, "none", LINE_DARK, 2), line(404, 292, 410, 298, LINE_DARK, 2),
           text(420, 292, "needs", 16, 400, TEXT_STRONG), note(372, 332, "Search filters the cards below as you type")),
     group("skill-group-filters", chip(964, 274, "All groups", 120, True), chip(1092, 274, "Communication", 148)),
     group("skill-group-basic-communication", text(40, 380, "Basic Communication", 16, 700, TEXT_STRONG),
           skill_card("skill-greet", 40, 396, "Greet others"),
           skill_card("skill-ask-help", 356, 396, "Ask for help"),
           skill_card("skill-express-needs", 672, 396, "Express own requests and needs", True)),
     group("skill-group-conversation", text(40, 488, "Conversation", 16, 700, TEXT_STRONG),
           skill_card("skill-take-turns", 40, 504, "Take turns"),
           skill_card("skill-answer-questions", 356, 504, "Answer simple questions")),
     group("skill-group-social-emotion", text(40, 596, "Social Emotion", 16, 700, TEXT_STRONG),
           skill_card("skill-recognise-feelings", 40, 612, "Recognise feelings"),
           skill_card("skill-comfort-friend", 356, 612, "Comfort a friend")),
     group("add-own-skill-card", rect(1004, 396, 236, 272, 12, WHITE, LINE_DARK, 1.5, "8 6"),
           text(1122, 520, "+ Add your own skill", 17, 700, TEXT_BODY, "middle"),
           text(1122, 548, "Describe one not listed", 14, 400, TEXT_MUTED, "middle")),
     wizard_footer("Back", "Next", back_disabled=True))


# ---------------------------------------------------------------- W04 Wizard step 2: describe scenes
save("W04_wizard_step2_scenes", "W04 Create wizard step 2: describe the scenes",
     teacher_shell("Create", "Create a role play"),
     step_bar(2),
     input_field("place-input", 40, 270, 720, "Where does it happen?", "School canteen, lunch time",
                 hint="Example: park on a sunny day, school library, doctor's waiting room"),
     input_field("character-1-input", 40, 380, 350, "Character 1 (speaks first)", "Canteen staff"),
     input_field("character-2-input", 410, 380, 350, "Character 2 (the child)", "Ahmed"),
     group("number-of-scenes", text(40, 480, "Number of scenes", 14, 700),
           rect(40, 490, 160, 48, 8, WHITE, LINE_DARK, 1.5), text(120, 520, "4", 18, 700, TEXT_STRONG, "middle"),
           button("scenes-minus", 216, 490, 48, 48, "-", "secondary", 20),
           button("scenes-plus", 272, 490, 48, 48, "+", "secondary", 20)),
     input_field("reward-input", 410, 490, 350, "Reward picture", "Train sticker"),
     group("style-summary", rect(800, 260, 440, 280, 12, SOFT, LINE, 1.5),
           text(824, 296, "Ahmed's settings will be used", 16, 700, TEXT_STRONG),
           text(824, 330, "Visual style: Real photo", 15), text(824, 356, "Sound: Off    Motion: Still", 15),
           text(824, 382, "Text size: Large", 15),
           button("change-settings-link", 824, 470, 230, 44, "Change Comfort Profile")),
     note(40, 600, "Generate stays disabled until 'Where does it happen?' is filled in."),
     wizard_footer("Back", "Generate"))


# ---------------------------------------------------------------- W05 Wizard step 3: generating
def progress_row(row_id, y, label, state):
    parts = [text(470, y + 6, label, 16, 700 if state == "current" else 400,
                  TEXT_STRONG if state != "waiting" else TEXT_MUTED)]
    if state == "done":
        parts.append(circle(440, y, 12, FILL_DARK, None))
        parts.append(checkmark(440, y, 6, WHITE))
    elif state == "current":
        parts.append(circle(440, y, 12, WHITE, FILL_DARK, 3))
        parts.append(path(f"M 440 {y - 12} A 12 12 0 0 1 452 {y}", "none", FILL_PRIMARY, 3))
    else:
        parts.append(circle(440, y, 12, WHITE, LINE, 1.5))
    return group(row_id, *parts)


save("W05_wizard_step3_generating", "W05 Create wizard step 3: generating",
     teacher_shell("Create", "Create a role play"),
     step_bar(3),
     group("generation-card", rect(400, 240, 480, 440, 16, WHITE, LINE_DARK, 1.5),
           text(640, 290, "Creating scene 2 of 4...", 22, 700, TEXT_STRONG, "middle"),
           rect(440, 312, 400, 14, 7, PANEL, LINE, 1), rect(440, 312, 200, 14, 7, FILL_DARK, None),
           text(640, 352, "50%  -  usually under a minute", 14, 400, TEXT_MUTED, "middle"),
           progress_row("row-characters", 400, "Characters", "done"),
           progress_row("row-scene-1", 444, "Scene 1 picture and lines", "done"),
           progress_row("row-scene-2", 488, "Scene 2 picture and lines", "current"),
           progress_row("row-scene-3", 532, "Scene 3 picture and lines", "waiting"),
           progress_row("row-scene-4", 576, "Scene 4 picture and lines", "waiting"),
           progress_row("row-reward", 620, "Reward picture", "waiting")),
     wizard_footer("Cancel", "Next", next_kind="disabled"))


# ---------------------------------------------------------------- W06 Wizard step 4: script editor
def scene_card_collapsed(card_id, y, number, summary):
    return group(card_id, rect(40, y, 700, 56, 10, WHITE, LINE_DARK, 1.5),
                 text(64, y + 35, f"Scene {number}", 16, 700, TEXT_STRONG),
                 text(160, y + 35, summary, 15, 400, TEXT_BODY),
                 path(f"M 708 {y + 24} L 716 {y + 32} L 724 {y + 24}"))


def script_line(line_id, y, speaker, words, editing=False):
    parts = [text(184, y + 26, speaker, 14, 700, TEXT_MUTED)]
    if editing:
        parts += [rect(300, y + 4, 300, 40, 6, WHITE, FILL_PRIMARY, 2.5),
                  text(314, y + 30, words, 15, 400, TEXT_STRONG),
                  button(line_id + "-save", 612, y + 4, 56, 40, "Save", "primary", 14),
                  button(line_id + "-undo", 676, y + 4, 52, 40, "Undo", "secondary", 14)]
    else:
        parts += [text(300, y + 26, words, 15, 400, TEXT_STRONG),
                  group(line_id + "-edit", rect(636, y + 6, 40, 36, 6, WHITE, LINE, 1.2),
                        path(f"M 648 {y + 32} L 650 {y + 24} L 662 {y + 14} L 666 {y + 18} L 654 {y + 28} Z", "none", FILL_DARK, 1.5)),
                  group(line_id + "-regenerate", rect(684, y + 6, 40, 36, 6, WHITE, LINE, 1.2),
                        path(f"M 714 {y + 24} A 10 10 0 1 1 708 {y + 15}", "none", FILL_DARK, 1.8),
                        path(f"M 706 {y + 12} L 710 {y + 16} L 704 {y + 19}", "none", FILL_DARK, 1.5))]
    return group(line_id, *parts)


save("W06_wizard_step4_script", "W06 Create wizard step 4: review and edit the script",
     teacher_shell("Create", "Create a role play"),
     step_bar(4),
     scene_card_collapsed("scene-card-1", 236, 1, "Walking into the canteen"),
     group("scene-card-2-expanded", rect(40, 300, 700, 300, 10, WHITE, FILL_PRIMARY, 2),
           text(64, 334, "Scene 2", 16, 700, TEXT_STRONG), text(160, 334, "Asking for water", 15),
           path("M 708 330 L 716 322 L 724 330"),
           image_placeholder("scene-2-picture", 64, 352, 104, 104, "photo", 6, 12),
           script_line("line-1", 352, "Canteen staff", "What would you like?"),
           script_line("line-2", 404, "Ahmed", "Can I have water, please?", editing=True),
           script_line("line-3", 456, "Canteen staff", "Here you go."),
           script_line("line-4", 508, "Ahmed", "Thank you."),
           text(64, 580, "Tip for the teacher: wait for Ahmed to start the sentence.", 14, 400, TEXT_MUTED)),
     scene_card_collapsed("scene-card-3", 616, 3, "Paying at the counter"),
     group("preview-panel", rect(772, 236, 468, 460, 12, SOFT, LINE, 1.5),
           text(796, 270, "Preview (child view)", 16, 700, TEXT_STRONG),
           text(796, 294, "Uses Ahmed's Comfort Profile: Real photo, Large text", 13, 400, TEXT_MUTED),
           image_placeholder("preview-scene", 796, 312, 420, 236, "Scene 2 as Ahmed will see it", 8),
           rect(812, 330, 190, 44, 10, WHITE, LINE_DARK, 1.5), text(907, 358, "What would you like?", 14, 400, TEXT_STRONG, "middle"),
           rect(1004, 470, 196, 44, 10, WHITE, FILL_PRIMARY, 2), text(1102, 498, "Can I have water, please?", 14, 400, TEXT_STRONG, "middle"),
           rect(796, 560, 420, 40, 8, WHITE, LINE, 1),
           text(1006, 586, "Comfort Bar shown here in the real session", 13, 400, TEXT_MUTED, "middle"),
           button("open-full-preview", 796, 620, 200, 44, "Full-screen preview")),
     wizard_footer("Back", "Approve script"))


# ---------------------------------------------------------------- W07 Approved
save("W07_approved", "W07 Role play approved",
     teacher_shell("Create", "Create a role play"),
     group("success-message", circle(640, 230, 44, FILL_DARK, None), checkmark(640, 232, 20, WHITE),
           text(640, 320, "Role play approved", 28, 700, TEXT_STRONG, "middle"),
           text(640, 350, "Saved to Ahmed's profile. You can start it now or later.", 16, 400, TEXT_MUTED, "middle")),
     group("summary-card", rect(400, 380, 480, 200, 12, WHITE, LINE_DARK, 1.5),
           text(432, 420, "Child", 14, 700, TEXT_MUTED), text(600, 420, "Ahmed", 16),
           text(432, 456, "Skill", 14, 700, TEXT_MUTED), text(600, 456, "Express own requests and needs", 16),
           text(432, 492, "Scenes", 14, 700, TEXT_MUTED), text(600, 492, "4  (school canteen)", 16),
           text(432, 528, "Style", 14, 700, TEXT_MUTED), text(600, 528, "Real photo, large text", 16),
           text(432, 564, "Comfort", 14, 700, TEXT_MUTED), text(600, 564, "Calm preset (sound off, still)", 16)),
     button("start-session-button", 480, 612, 320, 56, "Start session with Ahmed", "primary", 18),
     button("edit-script-button", 480, 684, 152, 48, "Edit script"),
     button("back-to-students-button", 648, 684, 152, 48, "Back to students"))


# ---------------------------------------------------------------- W08 Mode picker (child-facing)
def mode_card(card_id, x, title, description, status=None, recommended=False):
    parts = [rect(x, 210, 270, 330, 16, WHITE, FILL_PRIMARY if recommended else LINE_DARK, 4 if recommended else 1.5),
             circle(x + 135, 292, 48, SOFT, LINE_DARK, 1.5),
             text(x + 135, 298, "icon", 14, 400, TEXT_MUTED, "middle"),
             text(x + 135, 384, title, 24, 700, TEXT_STRONG, "middle"),
             text(x + 135, 418, description[0], 15, 400, TEXT_BODY, "middle"),
             text(x + 135, 440, description[1], 15, 400, TEXT_BODY, "middle")]
    if recommended:
        parts += [rect(x + 45, 192, 180, 36, 18, FILL_PRIMARY, None),
                  text(x + 135, 216, "Recommended next", 15, 700, WHITE, "middle")]
    if status:
        parts += [chip(x + 95, 480, status, 80, status == "Done")]
    return group(card_id, *parts)


save("W08_mode_picker", "W08 Mode picker (child session)",
     group("top-bar", rect(0, 0, WIDTH, 72, 0, PANEL, LINE, 1),
           text(24, 44, "Canteen role play  -  with Ahmed", 20, 700, TEXT_STRONG),
           chip(760, 22, "Sound off", 110), chip(880, 22, "Motion still", 120),
           button("exit-button", 1096, 16, 160, 40, "Exit session")),
     text(640, 136, "Choose how to practise", 30, 700, TEXT_STRONG, "middle"),
     group("difficulty-path", text(40, 588, "Easier", 16, 700, TEXT_BODY),
           line(110, 583, 1150, 583, LINE_DARK, 2, "10 8"),
           path("M 1150 575 L 1166 583 L 1150 591", FILL_DARK, FILL_DARK, 1.5),
           text(1240, 588, "Harder", 16, 700, TEXT_BODY, "end")),
     mode_card("mode-echo", 40, "Echo", ["Teacher reads,", "child listens and repeats"], "Done"),
     mode_card("mode-dialogue", 350, "Dialogue", ["Read the lines", "together, take turns"], None, True),
     mode_card("mode-character", 660, "Character", ["Pictures and characters,", "no script"]),
     mode_card("mode-exploration", 970, "Exploration", ["Only the place.", "Make up what to say"]),
     button("start-mode-button", 490, 640, 300, 64, "Start Dialogue", "primary", 22, 14),
     note(40, 760, "Large cards (270 x 330). Recommended mode follows the easy-to-hard order the paper's teachers found logical."))


# ---------------------------------------------------------------- W10 Exploration Mode with hint cards
save("W10_exploration_hints", "W10 Role play: Exploration Mode with hint cards",
     child_top_bar("Exploration", 3),
     image_placeholder("scene-picture", 24, 92, 880, 540, "Scene picture: counter with food and a cashier", 12),
     group("hint-panel", rect(928, 92, 328, 540, 12, WHITE, LINE_DARK, 1.5),
           text(952, 130, "Hints", 20, 700, TEXT_STRONG),
           text(952, 154, "Show one at a time, only if needed", 13, 400, TEXT_MUTED),
           group("hint-card-1-shown", rect(952, 172, 280, 120, 10, SOFT, LINE_DARK, 1.5),
                 text(968, 200, "Hint 1  -  Look", 14, 700, TEXT_MUTED),
                 text(968, 232, "What can you see on", 17, 400, TEXT_STRONG),
                 text(968, 256, "the counter?", 17, 400, TEXT_STRONG)),
           group("hint-card-2-hidden", rect(952, 308, 280, 88, 10, WHITE, LINE, 1.5, "8 6"),
                 text(1092, 358, "Hint 2: sentence starter", 15, 400, TEXT_MUTED, "middle")),
           group("hint-card-3-hidden", rect(952, 412, 280, 88, 10, WHITE, LINE, 1.5, "8 6"),
                 text(1092, 462, "Hint 3: example answer", 15, 400, TEXT_MUTED, "middle")),
           button("show-next-hint-button", 952, 556, 280, 52, "Show next hint (2 of 3)", "primary", 16)),
     group("scene-feedback", button("like-button", 760, 104, 128, 48, "Like"),
           button("not-for-me-button", 760, 160, 128, 48, "Not for me")),
     comfort_bar())


# ---------------------------------------------------------------- W11 Break overlay
save("W11_break_overlay", "W11 Break overlay (scene paused)",
     child_top_bar("Dialogue", 2),
     image_placeholder("scene-picture-dimmed", 24, 92, 1232, 540, "", 12),
     rect(0, 72, WIDTH, 728, 0, "#9E9E9E", None, element_id="dim-layer").replace('fill="#9E9E9E"', 'fill="#9E9E9E" fill-opacity="0.55"'),
     group("break-card", rect(340, 150, 600, 480, 24, WHITE, FILL_PRIMARY, 2),
           circle(640, 250, 56, SOFT, LINE_DARK, 1.5),
           rect(620, 222, 12, 56, 3, FILL_DARK, None), rect(648, 222, 12, 56, 3, FILL_DARK, None),
           text(640, 356, "Break time.", 34, 700, TEXT_STRONG, "middle"),
           text(640, 396, "Ready when you are.", 24, 400, TEXT_BODY, "middle"),
           text(640, 432, "Paused at Scene 2. Sound and motion are stopped.", 15, 400, TEXT_MUTED, "middle"),
           button("ready-button", 420, 464, 440, 72, "I'm ready", "primary", 26, 16),
           button("turn-sound-off-button", 420, 552, 212, 52, "Keep sound off", "secondary", 16),
           button("end-session-button", 648, 552, 212, 52, "End session", "secondary", 16)),
     note(24, 790, "Opened by 'I need a break' or Pause. The break is logged for the session report."))


# ---------------------------------------------------------------- W12 Feelings check-in
def face(face_id, x, label, mouth):
    cx, cy = x + 120, 340
    parts = [rect(x, 220, 240, 300, 20, WHITE, LINE_DARK, 2),
             circle(cx, cy, 70, SOFT, LINE_DARK, 2),
             circle(cx - 24, cy - 16, 7, FILL_DARK, None), circle(cx + 24, cy - 16, 7, FILL_DARK, None),
             path(mouth.format(cx=cx, cy=cy, x1=cx - 36, x2=cx + 36), "none", FILL_DARK, 4),
             text(cx, 476, label, 24, 700, TEXT_STRONG, "middle")]
    return group(face_id, *parts)


save("W12_feelings_checkin", "W12 Feelings check-in",
     group("top-bar", rect(0, 0, WIDTH, 72, 0, PANEL, LINE, 1),
           text(24, 44, "Canteen role play  -  finished all 4 scenes", 20, 700, TEXT_STRONG)),
     text(640, 160, "How did you feel?", 40, 700, TEXT_STRONG, "middle"),
     face("face-happy", 90, "Happy", "M {x1} 360 Q {cx} 395 {x2} 360"),
     face("face-okay", 370, "Okay", "M {x1} 372 L {x2} 372"),
     face("face-worried", 650, "Worried", "M {x1} 380 Q {cx} 362 {x2} 380"),
     face("face-upset", 930, "Upset", "M {x1} 388 Q {cx} 350 {x2} 388"),
     button("skip-button", 560, 580, 160, 48, "Skip"),
     note(40, 760, "Big targets (240 x 300), picture plus word. The teacher can help the child choose. Answer goes to the session report."))


# ---------------------------------------------------------------- W13 Reward
save("W13_reward", "W13 Reward",
     group("top-bar", rect(0, 0, WIDTH, 72, 0, PANEL, LINE, 1),
           text(24, 44, "Canteen role play", 20, 700, TEXT_STRONG)),
     text(640, 150, "Well done, Ahmed!", 40, 700, TEXT_STRONG, "middle"),
     text(640, 192, "You finished all 4 scenes.", 22, 400, TEXT_BODY, "middle"),
     image_placeholder("reward-picture", 440, 230, 400, 300, "Reward picture: train sticker", 16),
     button("finish-button", 490, 572, 300, 72, "Finish", "primary", 26, 16),
     note(40, 760, "Reward fades in softly. No flashing, no sound unless sound is on in the Comfort Profile."))


# ---------------------------------------------------------------- W14 Session report
def timeline_row(row_id, y, scene, events, highlight=False):
    parts = [rect(360, y, 560, 76, 10, SOFT if highlight else WHITE, FILL_PRIMARY if highlight else LINE, 2 if highlight else 1.2),
             text(384, y + 30, scene, 16, 700, TEXT_STRONG)]
    event_y = y + 30
    for event in events:
        parts.append(text(520, event_y, event, 15, 400, TEXT_BODY))
        event_y += 24
    return group(row_id, *parts)


save("W14_session_report", "W14 Session report",
     teacher_shell("Reports", "Session report", "Reports  >  Ahmed  -  Canteen role play  -  15 Dec, Dialogue Mode"),
     group("session-list", rect(40, 160, 288, 600, 12, WHITE, LINE_DARK, 1.5),
           text(64, 196, "Ahmed's sessions", 16, 700, TEXT_STRONG),
           rect(56, 212, 256, 60, 8, PANEL, FILL_PRIMARY, 2), text(72, 238, "15 Dec  -  Canteen", 15, 700),
           text(72, 260, "Dialogue  -  1 break", 13, 400, TEXT_MUTED),
           rect(56, 280, 256, 60, 8, WHITE, LINE, 1), text(72, 306, "12 Dec  -  Canteen", 15),
           text(72, 328, "Echo  -  no breaks", 13, 400, TEXT_MUTED),
           rect(56, 348, 256, 60, 8, WHITE, LINE, 1), text(72, 374, "8 Dec  -  Library", 15),
           text(72, 396, "Echo  -  2 breaks", 13, 400, TEXT_MUTED)),
     group("summary-tiles",
           rect(360, 160, 128, 84, 10, WHITE, LINE_DARK, 1.5), text(376, 192, "Duration", 13, 400, TEXT_MUTED), text(376, 226, "12 min", 22, 700, TEXT_STRONG),
           rect(504, 160, 128, 84, 10, WHITE, LINE_DARK, 1.5), text(520, 192, "Breaks", 13, 400, TEXT_MUTED), text(520, 226, "1", 22, 700, TEXT_STRONG),
           rect(648, 160, 128, 84, 10, WHITE, LINE_DARK, 1.5), text(664, 192, "Liked scenes", 13, 400, TEXT_MUTED), text(664, 226, "3 of 4", 22, 700, TEXT_STRONG),
           rect(792, 160, 128, 84, 10, WHITE, LINE_DARK, 1.5), text(808, 192, "Check-in", 13, 400, TEXT_MUTED), text(808, 226, "Happy", 22, 700, TEXT_STRONG)),
     group("scene-timeline", text(360, 280, "What happened in each scene", 16, 700, TEXT_STRONG),
           timeline_row("timeline-scene-1", 296, "Scene 1", ["Liked"]),
           timeline_row("timeline-scene-2", 382, "Scene 2", ["Break at 2:14 ('I need a break')", "Sound turned off  -  Liked"], True),
           timeline_row("timeline-scene-3", 468, "Scene 3", ["No events"]),
           timeline_row("timeline-scene-4", 554, "Scene 4", ["Marked 'Not for me'"])),
     group("suggestion-panel", rect(952, 280, 288, 360, 12, SOFT, LINE_DARK, 1.5),
           text(976, 316, "Suggestion", 16, 700, TEXT_STRONG),
           text(976, 346, "Ahmed asked for a break", 15), text(976, 368, "in Scene 2 while sound", 15),
           text(976, 390, "was on.", 15),
           text(976, 430, "Save 'Sound: Off' to his", 15), text(976, 452, "Comfort Profile?", 15),
           button("update-comfort-profile-button", 976, 560, 240, 52, "Update Comfort Profile", "primary", 15)),
     note(360, 680, "Events come from the Comfort Bar, break button, Like / Not for me and the check-in during the session."))


# ---------------------------------------------------------------- W15 Before vs After
save("W15_before_after", "W15 Before vs After comparison page",
     teacher_shell("", "Before vs After", "How GenRole+ fixes the problems found in GenRole (Li et al., 2026)"),
     group("problem-selector", *[part for index, label in enumerate(
         ["U1", "U2", "U3", "U4", "U5", "U6", "U7", "U8", "U9", "U10", "Gap 1"])
         for part in [chip(40 + index * 72, 160, label, 64, label == "U9")]]),
     group("before-panel", rect(40, 212, 584, 440, 12, WHITE, LINE_DARK, 1.5),
           text(64, 248, "Before: GenRole (paper, Fig. 5i)", 17, 700, TEXT_STRONG),
           image_placeholder("before-screenshot", 64, 264, 536, 300, "Screenshot from the paper", 8),
           text(64, 596, "No way to pause, mute or reduce motion.", 15),
           text(64, 620, "Sound plays automatically.", 15)),
     group("after-panel", rect(656, 212, 584, 440, 12, WHITE, FILL_PRIMARY, 2),
           text(680, 248, "After: GenRole+", 17, 700, TEXT_STRONG),
           image_placeholder("after-screenshot", 680, 264, 536, 300, "Live GenRole+ role-play screen", 8),
           text(680, 596, "Comfort Bar: Pause, Sound, Motion, 'I need a break'.", 15),
           text(680, 620, "Calm preset by default.", 15)),
     group("requirement-tags", text(40, 690, "Requirements met:", 15, 700),
           chip(190, 672, "FR2", 60), chip(258, 672, "FR3", 60), chip(326, 672, "UR3", 60), chip(394, 672, "WCAG 1.4.2", 110)),
     button("open-live-screen-button", 1000, 676, 240, 48, "Open this screen"))
