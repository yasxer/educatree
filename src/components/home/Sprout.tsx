const LEAVES = [
  { y: 0.85, s: 1, side: -1 }, { y: 0.7, s: 1, side: 1 }, { y: 0.52, s: 1.1, side: -1 },
  { y: 0.38, s: 1.1, side: 1 }, { y: 0.22, s: 1.2, side: -1 }, { y: 0.12, s: 1.2, side: 1 },
  { y: 0.02, s: 1.4, side: 0 },
];
const COLORS = ['#E9A23B', '#D8682C', '#B8402A', '#9B2630', '#7A1F2B', '#E9A23B', '#D8682C'];

/** A small echo of the emblem: the plant grows with the level. */
export default function Sprout({ level }: { level: number }) {
  const h = 30 + level * 22;
  const shown = Math.min(LEAVES.length, 1 + level * 1.5);
  return (
    <svg viewBox="0 0 120 170" aria-hidden="true" style={{ width: '100%', height: 'auto' }}>
      <ellipse cx="60" cy="160" rx="38" ry="6" fill="rgba(74,14,23,.15)" />
      <path
        d={`M60 160 Q ${56 + level} ${160 - h / 2} 60 ${160 - h}`}
        stroke="#4E1E17" strokeWidth={3 + level * 0.7} fill="none" strokeLinecap="round"
        style={{ transition: 'all .7s cubic-bezier(.2,.8,.2,1)' }}
      />
      {LEAVES.map((leaf, i) => {
        const y = 160 - h * (1 - leaf.y);
        return (
          <g
            key={i}
            style={{
              transform: `translate(${60 + leaf.side * 4}px, ${y}px) rotate(${leaf.side * 48}deg) scale(${i < shown ? leaf.s : 0})`,
              transition: `transform .6s ${0.05 * i}s cubic-bezier(.3,1.6,.5,1)`,
            }}
          >
            <path
              d="M0 0 C 8 -6, 22 -6, 28 0 C 22 6, 8 6, 0 0Z"
              fill={COLORS[i]}
              transform={leaf.side === 0 ? 'rotate(-90)' : leaf.side < 0 ? 'scale(-1,1)' : ''}
            />
          </g>
        );
      })}
    </svg>
  );
}
