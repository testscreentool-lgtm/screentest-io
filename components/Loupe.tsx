// Illustration: a dead pixel on a white screen, magnified (all three strips off). Not a measurement.
export default function Loupe() {
  return (
    <svg viewBox="0 0 520 330" role="img" aria-label="Illustration: a white screen with one dark dot, magnified to show a pixel whose red, green and blue strips are all off">
      <defs><clipPath id="loupe-clip"><circle cx="372" cy="150" r="104" /></clipPath></defs>
      <rect x="10" y="10" width="330" height="210" rx="10" fill="#fff" stroke="#121826" strokeWidth="6" />
      <rect x="150" y="226" width="50" height="10" fill="#121826" /><rect x="120" y="236" width="110" height="8" rx="4" fill="#121826" />
      <circle cx="228" cy="104" r="3.2" fill="#121826" /><path d="M228 104L290 130" stroke="#2446d8" strokeWidth="1.5" strokeDasharray="4 4" />
      <g clipPath="url(#loupe-clip)">
        <rect x="268" y="46" width="208" height="208" fill="#fff" />
        {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => ['#ff2a20', '#00d95a', '#2a5cff'].map((col, i) => {
          const dead = r === 1 && c === 2
          return <rect key={`${r}${c}${i}`} x={270 + c * 54 + i * 16} y={50 + r * 54} width="13" height="46" fill={dead ? '#1c1d20' : col} opacity={dead ? 1 : 0.55} />
        })))}
      </g>
      <circle cx="372" cy="150" r="104" fill="none" stroke="#121826" strokeWidth="5" />
      <g fontFamily="Inter, sans-serif" fontWeight="700" fontSize="13" fill="#121826"><text x="20" y="276">Dead pixel: all three strips off</text><text x="20" y="298" fontWeight="500" fill="#4c556b">Seen as a dark dot on white. Illustration only.</text></g>
    </svg>
  )
}
