// A simple, friendly person shape. The child's character wears the accent colour so the child
// can find "me" quickly; the other character wears the primary colour.

export default function CharacterFigure({ centerX, role, style }) {
  const clothingFill = style.objectFill === "none" ? "none" : role === "child" ? "var(--color-turn)" : "var(--color-primary)";
  const skinFill = style.objectFill === "none" ? "none" : "var(--color-surface)";
  return (
    <g className="scene-bob">
      <rect x={centerX - 22} y="132" width="44" height="58" rx="18" fill={clothingFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <circle cx={centerX} cy="114" r="20" fill={skinFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <circle cx={centerX - 7} cy="112" r="2.2" fill={style.stroke} />
      <circle cx={centerX + 7} cy="112" r="2.2" fill={style.stroke} />
      <path d={`M${centerX - 7} 121 q7 6 14 0`} fill="none" stroke={style.stroke} strokeWidth={style.strokeWidth / 1.4} strokeLinecap="round" />
    </g>
  );
}
