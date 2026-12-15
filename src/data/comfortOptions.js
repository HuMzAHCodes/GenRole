// Options for each Comfort Profile setting (FR1). Labels use plain words (UR6).

export const SOUND_OPTIONS = [
  { value: "off", label: "Off" },
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
];

export const MOTION_OPTIONS = [
  { value: "still", label: "Still" },
  { value: "gentle", label: "Gentle" },
  { value: "full", label: "Full" },
];

export const VISUAL_STYLE_OPTIONS = [
  { value: "real-photo", label: "Real photo" },
  { value: "realistic-drawing", label: "Realistic drawing" },
  { value: "cartoon", label: "Cartoon" },
  { value: "simple-sketch", label: "Simple sketch" },
];

export const TEXT_SIZE_OPTIONS = [
  { value: "normal", label: "Normal" },
  { value: "large", label: "Large" },
  { value: "extra-large", label: "Extra large" },
];

// Calm preset: no sound and no movement until a person turns them on (UR3).
export const CALM_PRESET = { sound: "off", motion: "still" };

// Default profile for a new child: calm preset, cartoon style, normal text.
export const DEFAULT_COMFORT_PROFILE = {
  ...CALM_PRESET,
  visualStyle: "cartoon",
  textSize: "normal",
};

// Child speech text size in pixels for each text size option (DESIGN_SPEC type rules).
export const SPEECH_TEXT_SIZE_PX = {
  normal: 20,
  large: 24,
  "extra-large": 28,
};

export function findOptionLabel(options, value) {
  const matchingOption = options.find((option) => option.value === value);
  return matchingOption ? matchingOption.label : value;
}

export function isCalmPresetActive(comfortProfile) {
  return comfortProfile.sound === CALM_PRESET.sound && comfortProfile.motion === CALM_PRESET.motion;
}

// Short chips shown on a student card so the teacher sees the child's settings at a glance.
export function describeComfortProfile(comfortProfile) {
  const summaryChips = [];
  if (isCalmPresetActive(comfortProfile)) {
    summaryChips.push("Calm preset");
  } else {
    summaryChips.push(`Sound: ${findOptionLabel(SOUND_OPTIONS, comfortProfile.sound)}`);
    summaryChips.push(`Motion: ${findOptionLabel(MOTION_OPTIONS, comfortProfile.motion)}`);
  }
  summaryChips.push(findOptionLabel(VISUAL_STYLE_OPTIONS, comfortProfile.visualStyle));
  if (comfortProfile.textSize !== "normal") {
    summaryChips.push(`${findOptionLabel(TEXT_SIZE_OPTIONS, comfortProfile.textSize)} text`);
  }
  return summaryChips;
}
