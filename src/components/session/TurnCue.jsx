// The "Your turn" cue (FR10, U7): the only place the warm accent colour is used, always with words.
export default function TurnCue({ label }) {
  return <p className="self-end rounded-full bg-turn px-4 py-2 text-lg font-bold text-turn-ink">{label}</p>;
}
