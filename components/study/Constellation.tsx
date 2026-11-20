/**
 * Lessons drawn as a constellation: a gold line through the lessons you have
 * finished, a dashed line onward through the ones still ahead. The next
 * lesson breathes. Positions are deterministic so the sky never jumps.
 */
export default function Constellation({
  total,
  lit,
  label,
}: {
  total: number;
  lit: number;
  label: string;
}) {
  const n = Math.max(1, Math.min(total, 24));
  const shown = Math.min(lit, n);
  const w = 360;
  const h = 150;
  const pts = Array.from({ length: n }, (_, i) => {
    const x = n === 1 ? w / 2 : 18 + (i * (w - 36)) / (n - 1);
    const y = 34 + ((Math.sin(i * 1.7 + 0.6) + 1) / 2) * 86;
    return [Math.round(x), Math.round(y)] as const;
  });
  const path = (from: number, to: number) =>
    pts
      .slice(from, to)
      .map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`)
      .join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={label}>
      {shown > 1 && <path d={path(0, shown)} fill="none" stroke="#D9B565" strokeOpacity="0.45" />}
      {n > 1 && (
        <path
          d={path(Math.max(0, shown - 1), n)}
          fill="none"
          stroke="#F7F2E4"
          strokeOpacity="0.15"
          strokeDasharray="3 4"
        />
      )}
      {pts.map(([x, y], i) => {
        if (i < shown) return <circle key={i} cx={x} cy={y} r={i === shown - 1 ? 5 : 4} fill="#D9B565" />;
        if (i === shown)
          return (
            <g key={i}>
              <circle className="anw-breath" cx={x} cy={y} r="9" fill="#D9B565" fillOpacity="0.22" />
              <circle cx={x} cy={y} r="4" fill="none" stroke="#F0D58C" strokeWidth="1.4" />
            </g>
          );
        return <circle key={i} cx={x} cy={y} r="3.5" fill="none" stroke="#F7F2E4" strokeOpacity="0.4" />;
      })}
    </svg>
  );
}
