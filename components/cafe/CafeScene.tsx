/**
 * The Café counter: an apothecary wall of jars either side of the glasshouse
 * window, a long counter with a kettle that steams, pendant lamps, drying
 * bundles and the day's pour chalked on a board. Every jar is a link to its
 * herb in the pantry. Colours come from the site's time-of-day lighting
 * (html[data-tod]), so the Café keeps the same hour as the garden.
 */
import { HERBS } from "@/lib/cafe";

const tint = (art: string) => art.split(":")[1] || "#a8582e";

function Jar({ x, y, k, i }: { x: number; y: number; k: (typeof HERBS)[number]; i: number }) {
  const t = tint(k.art);
  const tall = i % 3 === 1;
  const h = tall ? 78 : 64;
  const w = tall ? 46 : 54;
  const top = y - h;
  /* Apothecary labels carry the genus, the way old jars did. */
  const label = k.key === "rosehip" ? "R. canina" : k.latin.split(" ")[0];
  return (
    <a href={`/cafe/pantry#${k.key}`} className="cafe-jar" aria-label={`${k.common}, in the pantry`}>
      <title>{`${k.common} · ${k.latin}`}</title>
      <g transform={`translate(${x} 0)`}><g className="cafe-jar-in">
        <rect x={-w / 2} y={top + 10} width={w} height={h - 10} rx="7" fill="var(--glass)" fillOpacity="var(--glass-o)" stroke="rgba(240,213,140,.28)" />
        <rect x={-w / 2 + 4} y={top + 10 + (h - 10) * 0.32} width={w - 8} height={(h - 10) * 0.68 - 4} rx="4" fill={t} fillOpacity=".58" />
        <rect x={-w / 2 + 3} y={top + 2} width={w - 6} height="10" rx="2" fill="var(--trim)" />
        <rect x={-w / 2 + 5} y={top + 10 + (h - 10) * 0.42} width={w - 10} height="15" fill="#efe6cf" fillOpacity=".92" />
        <text x="0" y={top + 10 + (h - 10) * 0.42 + 10.5} textAnchor="middle" fontSize={Math.min(8.5, ((w - 14) / label.length) * 1.85)} fill="#3d4a3a" fontFamily="var(--f-print)" fontStyle="italic">{label}</text>
        <rect x={-w / 2 + 6} y={top + 14} width="4" height={h - 22} rx="2" fill="#fff" fillOpacity=".09" />
      </g></g>
    </a>
  );
}

function Steam({ x, y, d = 0 }: { x: number; y: number; d?: number }) {
  return (
    <g className="cafe-steam" style={{ animationDelay: `${d}s` }} aria-hidden="true">
      <path d={`M${x} ${y} c-8 -14 8 -22 0 -38 c-8 -14 8 -22 0 -36`} fill="none" stroke="var(--on-night)" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export default function CafeScene({ pour }: { pour: React.ReactNode }) {
  const left = HERBS.slice(0, 18);
  const right = HERBS.slice(18);
  const shelfY = [176, 286, 396];
  const jarRow = (list: typeof HERBS, x0: number, row: number) => list.slice(row * 6, row * 6 + 6).map((k, i) => <Jar key={k.key} k={k} i={i + row} x={x0 + i * 80} y={shelfY[row]} />);
  return (
    <svg viewBox="0 0 1600 640" role="img" aria-label="The Café: shelves of herb jars either side of a tall glasshouse window, a long wooden counter with a copper kettle steaming, glass teapots, cups, a mortar and pestle, a chalkboard with today's pour, and a cat asleep at the end of the counter.">
      <defs>
        <linearGradient id="cafe-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--sky-0)" /><stop offset=".6" stopColor="var(--sky-1)" /><stop offset="1" stopColor="var(--sky-2)" />
        </linearGradient>
        <radialGradient id="cafe-glow"><stop offset="0" stopColor="var(--lit)" stopOpacity=".55" /><stop offset="1" stopColor="var(--lit)" stopOpacity="0" /></radialGradient>
        <linearGradient id="cafe-copper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d08850" /><stop offset=".5" stopColor="#a8582e" /><stop offset="1" stopColor="#6a3418" /></linearGradient>
        <clipPath id="cafe-arch"><path d="M630 470 V190 a170 170 0 0 1 340 0 V470 Z" /></clipPath>
      </defs>

      {/* wall */}
      <rect width="1600" height="640" fill="var(--wall)" />
      <rect y="0" width="1600" height="640" fill="var(--wall-2)" opacity=".35" />

      {/* glasshouse window */}
      <g clipPath="url(#cafe-arch)">
        <rect x="620" y="0" width="360" height="480" fill="url(#cafe-sky)" />
        <circle cx="900" cy="140" r="26" fill="#f4efe2" opacity="var(--moon-o)" />
        <circle cx="720" cy="170" r="34" fill="#f0d58c" opacity="var(--sun-o)" />
        {[[660, 60], [700, 110], [760, 40], [840, 90], [930, 50], [950, 120]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" opacity="var(--star-o)" />)}
        <path d="M620 400 C680 360 740 380 800 350 C860 330 920 360 980 340 V480 H620Z" fill="var(--hill-2)" />
        <path d="M620 440 C700 410 760 430 820 405 C880 390 940 410 980 400 V480 H620Z" fill="var(--hill-1)" />
        {[640, 700, 760, 820, 880, 940].map((x, i) => <path key={x} d={`M${x} 430 c-6 -30 4 -44 ${i % 2 ? 10 : -6} -60`} stroke="var(--leaf-2)" strokeWidth="5" fill="none" strokeLinecap="round" />)}
      </g>
      <path d="M630 470 V190 a170 170 0 0 1 340 0 V470" fill="none" stroke="var(--trim)" strokeWidth="8" />
      <path d="M800 20 V470 M630 300 H970 M640 180 H960" stroke="var(--trim)" strokeWidth="3" opacity=".7" />
      {/* hanging fern in the window */}
      <path d="M800 22 V96" stroke="var(--trim)" strokeWidth="1.5" />
      <path d="M782 96 h36 l-6 22 h-24z" fill="url(#cafe-copper)" />
      {Array.from({ length: 9 }, (_, i) => { const d = i - 4; return <path key={i} d={`M800 112 C${800 + d * 10} 116 ${800 + d * 24} 134 ${800 + d * 30} ${178 - Math.abs(d) * 9}`} stroke="var(--leaf-2)" strokeWidth="2.6" fill="none" strokeLinecap="round" />; })}
      {Array.from({ length: 9 }, (_, i) => { const d = i - 4; return <circle key={i} cx={800 + d * 30} cy={180 - Math.abs(d) * 9} r="2.4" fill="var(--leaf-2)" />; })}

      {/* beam with drying bundles */}
      <rect x="0" y="30" width="1600" height="18" fill="var(--wood-2)" />
      {[90, 170, 250, 1350, 1430, 1510].map((x, i) => (
        <g key={x} className="cafe-bundle" style={{ animationDelay: `${i * 0.7}s`, transformOrigin: `${x}px 48px` }}>
          <path d={`M${x} 48 v14`} stroke="#8a7a5a" strokeWidth="1.5" />
          <path d={`M${x - 10} 62 h20 l-4 6 h-12z`} fill="#8a6a3a" />
          {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${x - 6 + k * 2} 68 q${(k - 3) * 2} 30 ${(k - 3) * 6} 56`} stroke={["#7a8a5a", "#8a74b8", "#9aaa6a", "#c8b060", "#6a8a5a", "#b88ab0"][i]} strokeWidth="2" fill="none" />)}
        </g>
      ))}

      {/* pendant lamps */}
      {[597, 1003].map((x) => (
        <g key={x}>
          <path d={`M${x} 48 V262`} stroke="#3a2a1c" strokeWidth="2" />
          <circle cx={x} cy="320" r="150" fill="url(#cafe-glow)" opacity="var(--lamp-o)" />
          <path d={`M${x - 24} 286 Q${x} 256 ${x + 24} 286 Z`} fill="#2f4a3a" stroke="var(--trim)" />
          <ellipse cx={x} cy="288" rx="8" ry="3.6" fill="var(--lit)" opacity="var(--lit-o)" />
        </g>
      ))}

      {/* shelves */}
      {shelfY.map((y) => (
        <g key={y}>
          <rect x="34" y={y} width="530" height="12" fill="var(--wood)" /><rect x="34" y={y + 12} width="530" height="5" fill="var(--wood-2)" />
          <rect x="1036" y={y} width="530" height="12" fill="var(--wood)" /><rect x="1036" y={y + 12} width="530" height="5" fill="var(--wood-2)" />
        </g>
      ))}
      <g>{[0, 1, 2].map((r) => jarRow(left, 80, r))}</g>
      <g>{[0, 1, 2].map((r) => jarRow(right, 1082, r))}</g>

      {/* counter */}
      <rect x="0" y="470" width="1600" height="16" fill="var(--wood-top)" />
      <rect x="0" y="486" width="1600" height="154" fill="var(--wood)" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={30 + i * 200} y="506" width="170" height="112" fill="none" stroke="var(--wood-2)" strokeWidth="3" />)}

      {/* copper kettle */}
      <g>
        <path d="M480 470 c-6 -40 10 -70 56 -72 c46 2 62 32 56 72 z" fill="url(#cafe-copper)" />
        <path d="M506 400 c0 -26 60 -26 60 0" fill="none" stroke="#6a3418" strokeWidth="5" />
        <path d="M592 434 c22 -6 34 -22 40 -38" fill="none" stroke="url(#cafe-copper)" strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="536" cy="398" rx="14" ry="5" fill="#6a3418" />
        <Steam x={634} y={392} /><Steam x={640} y={396} d={1.2} /><Steam x={628} y={398} d={2.3} />
      </g>

      {/* fresh mint in a jar */}
      <g>
        <rect x="660" y="420" width="34" height="50" rx="6" fill="var(--glass)" fillOpacity="var(--glass-o)" stroke="rgba(240,213,140,.3)" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M677 430 c${-18 + i * 7} -20 ${-22 + i * 9} -40 ${-14 + i * 6} -62`} stroke="#4f7a4a" strokeWidth="2.5" fill="none" />)}
        {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={663 + i * 6} cy={376 + (i % 2) * 14} rx="6" ry="3.4" fill="#5e8a52" transform={`rotate(${-30 + i * 12} ${663 + i * 6} ${376 + (i % 2) * 14})`} />)}
      </g>

      {/* glass teapot with amber tea */}
      <g>
        <ellipse cx="780" cy="438" rx="44" ry="34" fill="var(--glass)" fillOpacity="var(--glass-o)" stroke="rgba(240,213,140,.35)" />
        <path d="M740 446 a40 26 0 0 0 80 0 z" fill="#c8862a" fillOpacity=".7" />
        <path d="M824 432 c18 -4 26 -16 30 -28" stroke="rgba(240,213,140,.35)" strokeWidth="6" fill="none" />
        <rect x="764" y="398" width="32" height="8" rx="3" fill="var(--trim)" />
        <rect x="760" y="468" width="40" height="4" fill="var(--wood-2)" />
      </g>

      {/* cups */}
      {[[900, "#8a4422"], [960, "#5e7a3a"], [1020, "#b8284a"]].map(([x, c], i) => (
        <g key={x as number}>
          <path d={`M${(x as number) - 20} 444 h40 l-4 26 h-32 z`} fill="#efe6cf" />
          <ellipse cx={x as number} cy="444" rx="20" ry="5" fill={c as string} />
          <path d={`M${(x as number) + 20} 450 c10 0 10 12 -2 12`} stroke="#efe6cf" strokeWidth="3" fill="none" />
          <Steam x={x as number} y={436} d={0.6 + i * 0.9} />
        </g>
      ))}

      {/* mortar and pestle */}
      <g>
        <path d="M1090 446 h70 c0 24 -14 24 -35 24 s-35 0 -35 -24z" fill="#8a8a7a" />
        <ellipse cx="1125" cy="446" rx="35" ry="7" fill="#5a5a4e" />
        <path d="M1130 444 l34 -44" stroke="#a8a090" strokeWidth="10" strokeLinecap="round" />
      </g>

      {/* sandwich board with today's pour, standing in front of the counter */}
      <g>
        <path d="M1262 640 l16 -150 M1418 640 l-16 -150" stroke="var(--wood-top)" strokeWidth="8" />
        <rect x="1270" y="496" width="140" height="118" fill="#1c2b22" stroke="var(--wood-top)" strokeWidth="7" />
        <text x="1340" y="522" textAnchor="middle" fontFamily="var(--f-typed)" fontSize="11" letterSpacing="2" fill="var(--gold)">TODAY&apos;S POUR</text>
        <path d="M1292 532 h96" stroke="var(--gold)" strokeOpacity=".5" />
        <foreignObject x="1276" y="536" width="128" height="74">
          <div className="cafe-chalk">{pour}</div>
        </foreignObject>
      </g>

      {/* the café cat, asleep */}
      <g className="cafe-cat" aria-hidden="true">
        <ellipse cx="1500" cy="456" rx="54" ry="20" fill="#14110d" />
        <circle cx="1456" cy="446" r="17" fill="#14110d" />
        <path d="M1446 432 l4 -12 l8 9 M1462 430 l6 -11 l4 12" fill="#14110d" />
        <path d="M1552 456 c22 4 24 -18 6 -18" stroke="#14110d" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M1450 446 q4 3 8 0 M1460 446 q4 3 8 0" stroke="var(--gold)" strokeOpacity=".6" strokeWidth="1.3" fill="none" />
      </g>
    </svg>
  );
}
