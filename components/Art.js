// Original SVG "paintings" so the demo needs no image files. Swap for <Image> once real photos are uploaded.
export default function Art({ motif = "sun", pal = ["#2B2D7A", "#F7B500", "#E4572E", "#3E8E3E"], className = "" }) {
  const [bg, a, b, c] = pal;
  const ring = (n, rx, ry, cy, fill, r0 = 0) => Array.from({ length: n }, (_, i) => <ellipse key={i} cx="100" cy={cy} rx={rx} ry={ry} fill={fill} transform={`rotate(${r0 + (360 / n) * i} 100 125)`} />);
  const M = {
    sun: <>{ring(14, 11, 34, 75, a)}{ring(14, 9, 28, 82, b, 12)}<circle cx="100" cy="125" r="24" fill={bg} stroke={c} strokeWidth="5" /><circle cx="100" cy="125" r="10" fill={c} /></>,
    bird: <><path d="M10 170 Q100 150 190 185" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" /><ellipse cx="100" cy="125" rx="40" ry="30" fill={a} /><circle cx="135" cy="105" r="20" fill={a} /><path d="M150 100 L185 108 L150 116Z" fill={b} /><circle cx="140" cy="102" r="4" fill="#fff" /><path d="M62 130 L15 160 L66 148Z" fill={b} /><path d="M80 118 Q100 90 125 125Z" fill={c} opacity=".8" /><ellipse cx="40" cy="190" rx="14" ry="6" fill={c} transform="rotate(-20 40 190)" /></>,
    lotus: <><path d="M0 190 Q50 175 100 190 T200 190 V250 H0Z" fill={c} opacity=".5" />{[-60, -30, 30, 60, 0].map((r, i) => <ellipse key={i} cx="100" cy="135" rx="17" ry="46" fill={i < 4 ? a : b} stroke={bg} strokeWidth="2" transform={`rotate(${r} 100 185)`} />)}<ellipse cx="60" cy="205" rx="30" ry="9" fill={c} /><ellipse cx="150" cy="220" rx="34" ry="10" fill={c} /></>,
    land: <><circle cx="140" cy="70" r="28" fill={a} /><path d="M0 150 Q50 90 110 140 T200 120 V250 H0Z" fill={b} /><path d="M0 190 Q70 130 130 180 T200 170 V250 H0Z" fill={c} />{[40, 85, 160].map((x, i) => <g key={i}><rect x={x} y={185 + i * 6} width="5" height="22" fill={bg} /><circle cx={x + 2} cy={178 + i * 6} r="14" fill={a} /></g>)}</>,
    mandala: <>{ring(12, 14, 50, 70, a)}{ring(12, 10, 34, 90, b, 15)}{ring(8, 8, 20, 105, c)}<circle cx="100" cy="125" r="8" fill={bg} /></>,
  };
  return (
    <svg viewBox="0 0 200 250" className={className} role="img" aria-label={`Painting: ${motif}`}>
      <rect width="200" height="250" fill={bg} />
      {[...Array(18)].map((_, i) => <circle key={i} cx={(i * 67) % 200} cy={(i * 109) % 250} r={2 + (i % 3)} fill={a} opacity=".25" />)}
      {M[motif]}
    </svg>
  );
}
