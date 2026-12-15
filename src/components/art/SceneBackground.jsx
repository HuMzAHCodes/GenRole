// Draws the place behind the characters (canteen, classroom, playground, library or a plain room)
// in the chosen paint style. Elements with class "scene-drift" move only when motion is allowed.

function Shade({ style, x, y, width, height }) {
  // Soft shadow under objects, used only by the realistic style.
  if (!style.shade) return null;
  return <rect x={x} y={y} width={width} height={height} rx="4" fill="var(--color-ink)" opacity={style.shade} />;
}

function CanteenScene({ style }) {
  return (
    <g>
      <rect x="20" y="22" width="120" height="58" rx="6" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <line x1="30" y1="40" x2="120" y2="40" stroke={style.stroke} strokeWidth={style.strokeWidth / 1.5} />
      <line x1="30" y1="54" x2="105" y2="54" stroke={style.stroke} strokeWidth={style.strokeWidth / 1.5} />
      <line x1="30" y1="68" x2="112" y2="68" stroke={style.stroke} strokeWidth={style.strokeWidth / 1.5} />
      <Shade style={style} x={236} y={172} width={150} height={8} />
      <rect x="230" y="112" width="156" height="60" rx="6" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <circle cx="262" cy="104" r="10" fill={style.accentFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <rect x="290" y="94" width="20" height="18" rx="3" fill={style.detailFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <circle cx="345" cy="104" r="10" fill={style.accentFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <path className="scene-drift" d="M298 88 q4 -8 0 -16 M304 88 q4 -8 0 -16" fill="none" stroke={style.stroke} strokeWidth={style.strokeWidth / 1.5} strokeLinecap="round" />
    </g>
  );
}

function ClassroomScene({ style }) {
  return (
    <g>
      <rect x="120" y="24" width="170" height="78" rx="6" fill={style.detailFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <line x1="140" y1="50" x2="230" y2="50" stroke="var(--color-surface)" strokeWidth="3" strokeLinecap="round" />
      <line x1="140" y1="70" x2="200" y2="70" stroke="var(--color-surface)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="340" cy="44" r="16" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <line x1="340" y1="44" x2="340" y2="34" stroke={style.stroke} strokeWidth={style.strokeWidth} className="scene-drift" />
      <Shade style={style} x={150} y={176} width={110} height={8} />
      <rect x="150" y="140" width="110" height="36" rx="4" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <rect x="40" y="30" width="54" height="64" rx="4" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <line x1="67" y1="30" x2="67" y2="94" stroke={style.stroke} strokeWidth={style.strokeWidth / 1.5} />
    </g>
  );
}

function PlaygroundScene({ style }) {
  return (
    <g>
      <circle cx="350" cy="36" r="16" fill={style.accentFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <g className="scene-drift">
        <ellipse cx="90" cy="40" rx="30" ry="12" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
        <ellipse cx="230" cy="30" rx="24" ry="10" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      </g>
      <rect x="300" y="110" width="12" height="60" fill={style.detailFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <circle cx="306" cy="96" r="28" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <line x1="160" y1="170" x2="160" y2="100" stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <line x1="160" y1="100" x2="230" y2="170" stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <line x1="150" y1="100" x2="172" y2="100" stroke={style.stroke} strokeWidth={style.strokeWidth} />
    </g>
  );
}

function LibraryScene({ style }) {
  const bookColumns = [0, 1, 2, 3, 4, 5, 6];
  return (
    <g>
      {[40, 86, 132].map((shelfY) => (
        <g key={shelfY}>
          <line x1="24" y1={shelfY} x2="200" y2={shelfY} stroke={style.stroke} strokeWidth={style.strokeWidth} />
          {bookColumns.map((columnIndex) => (
            <rect
              key={columnIndex}
              x={30 + columnIndex * 24}
              y={shelfY - 32}
              width="18"
              height="32"
              rx="2"
              fill={columnIndex % 3 === 0 ? style.accentFill : style.objectFill}
              stroke={style.stroke}
              strokeWidth={style.strokeWidth / 1.5}
            />
          ))}
        </g>
      ))}
      <Shade style={style} x={250} y={172} width={120} height={8} />
      <rect x="250" y="130" width="120" height="42" rx="4" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
    </g>
  );
}

function RoomScene({ style }) {
  return (
    <g>
      <rect x="40" y="30" width="80" height="70" rx="4" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <line x1="80" y1="30" x2="80" y2="100" stroke={style.stroke} strokeWidth={style.strokeWidth / 1.5} />
      <rect x="300" y="60" width="60" height="110" rx="4" fill={style.objectFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <circle cx="350" cy="118" r="4" fill={style.stroke} />
      <rect x="180" y="140" width="30" height="30" rx="4" fill={style.detailFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <circle className="scene-drift" cx="195" cy="126" r="16" fill={style.accentFill} stroke={style.stroke} strokeWidth={style.strokeWidth} />
    </g>
  );
}

const SCENE_DRAWINGS = {
  canteen: CanteenScene,
  classroom: ClassroomScene,
  playground: PlaygroundScene,
  library: LibraryScene,
  room: RoomScene,
};

export default function SceneBackground({ setting, style }) {
  const SceneDrawing = SCENE_DRAWINGS[setting] ?? RoomScene;
  return (
    <g>
      <rect x="0" y="0" width="400" height="225" fill={style.background} />
      <rect x="0" y="170" width="400" height="55" fill={style.floor} />
      <line x1="0" y1="170" x2="400" y2="170" stroke={style.stroke} strokeWidth={style.strokeWidth} />
      <SceneDrawing style={style} />
    </g>
  );
}
