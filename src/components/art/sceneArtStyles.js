// Paint settings for each visual style. Only theme colours are used (DECISIONS D2.9),
// so the pictures follow the THEME block in index.css.

export const SCENE_ART_STYLES = {
  cartoon: {
    background: "var(--color-primary-soft)",
    floor: "var(--color-page)",
    objectFill: "var(--color-surface)",
    accentFill: "var(--color-turn)",
    detailFill: "var(--color-primary)",
    stroke: "var(--color-ink)",
    strokeWidth: 3,
    shade: 0,
  },
  "realistic-drawing": {
    background: "var(--color-page)",
    floor: "var(--color-divider)",
    objectFill: "var(--color-primary-soft)",
    accentFill: "var(--color-turn)",
    detailFill: "var(--color-control-border)",
    stroke: "var(--color-ink-muted)",
    strokeWidth: 1.2,
    shade: 0.12,
  },
  "simple-sketch": {
    background: "var(--color-surface)",
    floor: "var(--color-surface)",
    objectFill: "none",
    accentFill: "none",
    detailFill: "none",
    stroke: "var(--color-ink-muted)",
    strokeWidth: 2,
    shade: 0,
  },
};
