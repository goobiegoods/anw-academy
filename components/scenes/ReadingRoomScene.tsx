/**
 * The Reading Room at night: two tall bookcases, an arched window with the
 * moon, hanging lamps and green desk lamps that breathe, students reading
 * and writing at long tables, one on the library ladder, one walking past
 * with a book, a cat asleep on the sill, a long-case clock, a cup of tea
 * still steaming, and dust motes drifting in the moonlight.
 *
 * Pure SVG + CSS. Every moving part uses an anw-* class (or the rr-walk
 * class below), so the room stands still under prefers-reduced-motion.
 */

const SPINES = ["#6B2E1F", "#7A4A2A", "#8A6A2E", "#A8582E", "#C9B48A", "#2A2A3A", "#4A5A3A", "#2E4A36", "#1F3A3A", "#5E2A2A", "#3B3550", "#5A3A22"];

/** Small seeded generator so the shelves are identical on server and client. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Book = { x: number; y: number; w: number; h: number; fill: string; band: boolean; lean: number };

function shelfBooks(x0: number, seed: number): Book[] {
  const r = rng(seed);
  const books: Book[] = [];
  const shelfBottoms = [134, 194, 254, 314, 374, 434];
  for (const bottom of shelfBottoms) {
    let x = x0 + 8;
    while (x < x0 + 362) {
      if (r() < 0.06) {
        x += 8 + Math.floor(r() * 10); // a gap where a book is out
        continue;
      }
      const w = 6 + Math.floor(r() * 8);
      if (x + w > x0 + 368) break;
      const h = 38 + Math.floor(r() * 17);
      const lean = r() < 0.04 ? (r() < 0.5 ? -8 : 8) : 0;
      books.push({ x, y: bottom - h, w, h, fill: SPINES[Math.floor(r() * SPINES.length)], band: r() < 0.45, lean });
      x += w + 1;
    }
  }
  return books;
}

const LEFT = shelfBooks(32, 7);
const RIGHT = shelfBooks(792, 19);

function Bookcase({ x0, books }: { x0: number; books: Book[] }) {
  return (
    <g>
      <rect x={x0} y="66" width="376" height="382" fill="#2A1C12" stroke="#D9B565" strokeOpacity="0.25" />
      <rect x={x0 - 6} y="58" width="388" height="10" fill="#3A281A" />
      {books.map((b, i) => (
        <g key={i} transform={b.lean ? `rotate(${b.lean} ${b.x + b.w / 2} ${b.y + b.h})` : undefined}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={b.fill} />
          {b.band && <rect x={b.x} y={b.y + 8} width={b.w} height="2" fill="#D9B565" fillOpacity="0.55" />}
        </g>
      ))}
      {[134, 194, 254, 314, 374, 434].map((y) => (
        <rect key={y} x={x0} y={y} width="376" height="6" fill="#3A281A" />
      ))}
    </g>
  );
}

type Reader = { x: number; coat: string; skin: string; hair: string; anim?: "bob" | "write" };

const READERS: Reader[] = [
  { x: 170, coat: "#A8582E", skin: "#E8C9A0", hair: "#2A1A10", anim: "bob" },
  { x: 270, coat: "#3F5A44", skin: "#C99A6E", hair: "#5A3A1A", anim: "write" },
  { x: 420, coat: "#5A4A6A", skin: "#8D5E3C", hair: "#1A1A1A", anim: "bob" },
  { x: 510, coat: "#7A6A4A", skin: "#F1D6B8", hair: "#8A6A3A" },
  { x: 690, coat: "#2F4A5A", skin: "#B07A50", hair: "#C9C0B0", anim: "write" },
  { x: 790, coat: "#8A3A2E", skin: "#E8C9A0", hair: "#2A1A10" },
  { x: 930, coat: "#4A5A3A", skin: "#C99A6E", hair: "#5A3A1A", anim: "bob" },
  { x: 1020, coat: "#6A5A3A", skin: "#8D5E3C", hair: "#1A1A1A", anim: "write" },
];

function SeatedReader({ r }: { r: Reader }) {
  const x = r.x;
  return (
    <g>
      <path d={`M${x - 18} 452 L${x - 16} 426 Q${x} 416 ${x + 16} 426 L${x + 18} 452 Z`} fill={r.coat} />
      <g className={r.anim === "bob" ? "anw-bob" : undefined}>
        <circle cx={x} cy="410" r="9" fill={r.skin} />
        <path d={`M${x - 9} 408 Q${x} 396 ${x + 9} 408 Q${x} 403 ${x - 9} 408 Z`} fill={r.hair} />
      </g>
      <g className={r.anim === "write" ? "anw-write" : undefined}>
        <path d={`M${x + 12} 430 Q${x + 20} 444 ${x + 10} 448`} stroke={r.coat} strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
      <path d={`M${x - 12} 430 Q${x - 20} 444 ${x - 10} 448`} stroke={r.coat} strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* open book on the table */}
      <path d={`M${x - 16} 450 L${x} 452 L${x + 16} 450 L${x + 14} 444 L${x} 446 L${x - 14} 444 Z`} fill="#EDE3CC" />
      <path d={`M${x} 446 V452`} stroke="#A89A7A" strokeWidth="0.8" />
    </g>
  );
}

export default function ReadingRoomScene({
  className,
  title = "The Reading Room at night",
  description = "An illustrated reading room at night. Students read and write at two long tables under green lamps; one climbs the library ladder for a book; another walks past carrying one. Moonlight falls through a tall arched window where a cat sleeps on the sill. A long-case clock keeps time between the shelves, and a cup of tea is still steaming.",
}: {
  className?: string;
  title?: string;
  description?: string;
}) {
  return (
    <svg
      viewBox="0 0 1200 660"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
      role="img"
      aria-labelledby="rr-title rr-desc"
    >
      <title id="rr-title">{title}</title>
      <desc id="rr-desc">{description}</desc>
      <defs>
        <radialGradient id="rr-lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F0D58C" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F0D58C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rr-hang" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F0D58C" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F0D58C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rr-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F7F2E4" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F7F2E4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rr-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081220" />
          <stop offset="1" stopColor="#10202A" />
        </linearGradient>
        <linearGradient id="rr-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F2E4" stopOpacity="0.07" />
          <stop offset="1" stopColor="#F7F2E4" stopOpacity="0" />
        </linearGradient>
        <clipPath id="rr-window">
          <path d="M470 470 V180 A130 130 0 0 1 730 180 V470 Z" />
        </clipPath>
        <style>{`
          @keyframes rrWalk { 0% { transform: translateX(-60px) } 100% { transform: translateX(1260px) } }
          .rr-walk { animation: rrWalk 80s linear infinite; }
          @media (prefers-reduced-motion: reduce) { .rr-walk { animation: none; transform: translateX(300px); } }
        `}</style>
      </defs>

      {/* walls and floor */}
      <rect width="1200" height="660" fill="#13241A" />
      <g stroke="#F7F2E4" strokeOpacity="0.025">
        {Array.from({ length: 30 }, (_, i) => (
          <path key={i} d={`M${i * 40} 0 V556`} />
        ))}
      </g>
      <rect y="560" width="1200" height="100" fill="#0E1A13" />
      <g stroke="#D9B565" strokeOpacity="0.06">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M${i * 80} 560 L${i * 80 - 40} 660`} />
        ))}
      </g>
      <rect y="556" width="1200" height="4" fill="#2A1C12" />
      {/* a worn rug */}
      <ellipse cx="600" cy="610" rx="420" ry="34" fill="#3A1E18" opacity="0.5" />
      <ellipse cx="600" cy="610" rx="400" ry="30" fill="none" stroke="#D9B565" strokeOpacity="0.12" strokeDasharray="6 6" />

      <Bookcase x0={32} books={LEFT} />
      <Bookcase x0={792} books={RIGHT} />

      {/* ── the arched window ── */}
      <path d="M470 470 V180 A130 130 0 0 1 730 180 V470 Z" fill="url(#rr-night)" />
      <g clipPath="url(#rr-window)">
        <circle cx="640" cy="170" r="70" fill="url(#rr-moon)" />
        <circle cx="640" cy="170" r="26" fill="#F7F2E4" fillOpacity="0.9" />
        <circle cx="652" cy="162" r="24" fill="#0A1420" />
        <g fill="#F7F2E4">
          {[
            [520, 150, 1.4, 0],
            [560, 230, 1, 1.5],
            [700, 250, 1.2, 3],
            [590, 110, 1, 2.2],
            [690, 320, 1, 0.8],
            [510, 300, 1.3, 2.7],
            [620, 280, 0.8, 1.1],
          ].map(([cx, cy, r, d]) => (
            <circle key={`${cx}-${cy}`} className="anw-twinkle" cx={cx} cy={cy} r={r} style={{ animationDelay: `${d}s` }} />
          ))}
        </g>
        <g className="anw-drift-slow" fill="#F7F2E4" fillOpacity="0.06">
          <ellipse cx="560" cy="210" rx="90" ry="9" />
          <ellipse cx="680" cy="230" rx="70" ry="7" />
        </g>
        {/* distant trees beyond the glass */}
        <path d="M470 430 C500 400 530 410 560 396 C600 380 640 404 680 392 C700 388 715 398 730 404 V470 H470 Z" fill="#0B1712" />
      </g>
      <path d="M470 470 V180 A130 130 0 0 1 730 180 V470 Z" fill="none" stroke="#D9B565" strokeOpacity="0.45" strokeWidth="3" />
      <path d="M600 52 V470 M470 260 H730 M470 370 H730" stroke="#2A1C12" strokeWidth="6" />
      <rect x="460" y="466" width="280" height="12" fill="#3A281A" />
      {/* plants on the sill */}
      <g>
        <path d="M494 466 l4 -14 h14 l4 14 z" fill="#8E4824" />
        <g fill="#2E5236">
          <ellipse cx="500" cy="446" rx="6" ry="10" transform="rotate(-25 500 446)" />
          <ellipse cx="512" cy="444" rx="6" ry="11" transform="rotate(20 512 444)" />
          <ellipse cx="505" cy="438" rx="5" ry="10" />
        </g>
      </g>
      {/* moonlight falling into the room */}
      <path d="M470 478 L730 478 L860 560 L340 560 Z" fill="url(#rr-beam)" />
      {/* the cat, asleep and breathing */}
      <g className="anw-breath-slow">
        <ellipse cx="700" cy="458" rx="22" ry="9" fill="#1A1A1A" />
        <circle cx="682" cy="452" r="7" fill="#1A1A1A" />
        <path d="M677 447 L679 441 L682 446 M684 446 L687 441 L688 447" fill="#1A1A1A" />
        <path d="M722 460 Q736 462 732 450" stroke="#1A1A1A" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>

      {/* ── the long-case clock between the left shelves and the window ── */}
      <g>
        <rect x="418" y="296" width="40" height="260" fill="#2A1C12" stroke="#D9B565" strokeOpacity="0.25" />
        <rect x="412" y="288" width="52" height="10" fill="#3A281A" />
        <circle cx="438" cy="326" r="15" fill="#EDE3CC" stroke="#8A6A2E" strokeWidth="1.5" />
        <g stroke="#2A1C12" strokeWidth="1.3" strokeLinecap="round">
          <path d="M438 326 L438 316" />
          <path d="M438 326 L445 330" />
        </g>
        <rect x="426" y="352" width="24" height="150" fill="#1A120C" />
        <g className="anw-pendulum">
          <path d="M438 354 V470" stroke="#8A6A2E" strokeWidth="1.5" />
          <circle cx="438" cy="474" r="8" fill="#D9B565" fillOpacity="0.85" />
        </g>
      </g>

      {/* ── framed plates between the window and the right shelves ── */}
      <g>
        {[
          [742, 150],
          [742, 236],
        ].map(([x, y], i) => (
          <g key={i}>
            <rect x={x} y={y} width="40" height="54" fill="#3A281A" />
            <rect x={x + 5} y={y + 5} width="30" height="44" fill="#EDE3CC" />
            <g fill="none" stroke="#3F5A34" strokeWidth="1">
              <path d={`M${x + 20} ${y + 44} V${y + 16}`} />
              <path d={`M${x + 20} ${y + 34} c-6 -1 -9 -5 -9 -10 6 1 9 5 9 10 z M${x + 20} ${y + 26} c5 -1 8 -5 8 -9 -5 1 -8 5 -8 9 z`} />
            </g>
          </g>
        ))}
      </g>

      {/* ── hanging lamps ── */}
      {[
        [260, 0],
        [600, 1.7],
        [940, 3.4],
      ].map(([x, d]) => (
        <g key={x}>
          <path d={`M${x} 0 V44`} stroke="#8A6A2E" strokeWidth="1.5" />
          <circle className="anw-breath" cx={x} cy="56" r="60" fill="url(#rr-hang)" style={{ animationDelay: `${d}s` }} />
          <path d={`M${x - 14} 44 Q${x} 34 ${x + 14} 44 L${x + 10} 60 L${x - 10} 60 Z`} fill="#2A1C12" stroke="#D9B565" strokeWidth="0.8" />
          <circle cx={x} cy="62" r="5" fill="#F0D58C" />
        </g>
      ))}

      {/* ── the library ladder and the student reaching ── */}
      <path d="M1060 560 L1112 110 M1092 560 L1144 110" stroke="#5A3A22" strokeWidth="5" />
      {[520, 472, 424, 376, 328, 280, 232, 184, 136].map((y, i) => (
        <path key={y} d={`M${1065 + i * 5.5} ${y} H${1097 + i * 5.5}`} stroke="#5A3A22" strokeWidth="4" />
      ))}
      <g className="anw-reach">
        <path d="M1098 300 L1100 262 Q1112 252 1124 262 L1126 300 Z" fill="#3F5A44" />
        <circle cx="1112" cy="244" r="9" fill="#C99A6E" />
        <path d="M1103 242 Q1112 230 1121 242 Z" fill="#2A1A10" />
        <path d="M1120 268 L1140 236" stroke="#3F5A44" strokeWidth="6" strokeLinecap="round" />
        <rect x="1136" y="224" width="9" height="16" fill="#A8582E" />
        <path d="M1104 300 L1100 334 M1120 300 L1124 324" stroke="#2A2A3A" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* ── readers at the long tables ── */}
      {READERS.map((r) => (
        <SeatedReader key={r.x} r={r} />
      ))}

      {/* tables */}
      {[
        [110, 450],
        [640, 440],
      ].map(([x, w]) => (
        <g key={x}>
          <rect x={x} y="452" width={w} height="10" fill="#4A3322" />
          <rect x={x} y="452" width={w} height="2" fill="#D9B565" fillOpacity="0.5" />
          <rect x={x} y="462" width={w} height="16" fill="#3A281A" />
          <rect x={x + 14} y="478" width="10" height="82" fill="#2A1C12" />
          <rect x={x + w - 24} y="478" width="10" height="82" fill="#2A1C12" />
        </g>
      ))}

      {/* pages turning */}
      <path className="anw-flip" d="M170 446 L183 443 L184 449 L170 452 Z" fill="#F7F2E4" style={{ transformOrigin: "170px 449px" }} />
      <path className="anw-flip" d="M930 446 L943 443 L944 449 L930 452 Z" fill="#F7F2E4" style={{ transformOrigin: "930px 449px", animationDelay: "4s" }} />

      {/* green desk lamps */}
      {[
        [345, 0],
        [860, 2.2],
      ].map(([x, d]) => (
        <g key={x}>
          <ellipse className="anw-breath" cx={x} cy="446" rx="70" ry="44" fill="url(#rr-lamp)" style={{ animationDelay: `${d}s` }} />
          <rect x={x - 8} y="449" width="16" height="3" fill="#8A6A2E" />
          <path d={`M${x} 449 V432`} stroke="#8A6A2E" strokeWidth="2" />
          <path d={`M${x - 16} 432 Q${x} 418 ${x + 16} 432 Z`} fill="#2E5B3A" stroke="#D9B565" strokeWidth="0.8" />
          <rect x={x - 14} y="431" width="28" height="2" fill="#F0D58C" />
        </g>
      ))}

      {/* stacked books, inkwell, tea */}
      <rect x="460" y="440" width="26" height="6" fill="#6B2E1F" />
      <rect x="462" y="434" width="22" height="6" fill="#2E4A36" />
      <rect x="459" y="428" width="24" height="6" fill="#8A6A2E" />
      <rect x="960" y="440" width="24" height="6" fill="#3B3550" />
      <rect x="962" y="434" width="20" height="6" fill="#A8582E" />
      <g>
        <path d="M216 452 v-9 h14 v9 z" fill="#EDE3CC" />
        <path d="M230 445 q6 0 6 4 q0 3 -6 3" stroke="#EDE3CC" strokeWidth="1.6" fill="none" />
        <g fill="#F7F2E4" fillOpacity="0.35">
          <ellipse className="anw-steam" cx="221" cy="438" rx="2.4" ry="5" />
          <ellipse className="anw-steam" cx="225" cy="438" rx="2" ry="4.5" style={{ animationDelay: "1.6s" }} />
          <ellipse className="anw-steam" cx="223" cy="438" rx="2.2" ry="5" style={{ animationDelay: "3.1s" }} />
        </g>
      </g>
      <g>
        <rect x="1052" y="444" width="10" height="8" fill="#1A1A1A" />
        <path d="M1058 444 L1072 420" stroke="#EDE3CC" strokeWidth="1.2" />
      </g>

      {/* a candle at the end of the right table */}
      <rect x="736" y="436" width="6" height="16" fill="#F7F2E4" />
      <ellipse className="anw-flicker" cx="739" cy="431" rx="3" ry="6" fill="#F0D58C" />
      <circle className="anw-flicker" cx="739" cy="432" r="18" fill="url(#rr-lamp)" />

      {/* an empty chair, waiting for you */}
      <g>
        <ellipse className="anw-breath-slow" cx="600" cy="520" rx="34" ry="10" fill="#F0D58C" fillOpacity="0.12" />
        <path d="M584 520 V488 M616 520 V500 M584 500 H616" stroke="#5A3A22" strokeWidth="4" strokeLinecap="round" />
        <rect x="582" y="498" width="36" height="5" fill="#6B4A2A" />
      </g>

      {/* the student walking past with a book */}
      <g className="anw-walker rr-walk">
        <g className="anw-step">
          <circle cx="0" cy="528" r="9" fill="#E8C9A0" />
          <path d="M-9 526 Q0 514 9 526 Z" fill="#5A3A1A" />
          <path d="M-12 576 L-11 544 Q0 536 11 544 L12 576 Z" fill="#5A4A6A" />
          <rect x="8" y="548" width="12" height="16" fill="#6B2E1F" />
          <path d="M-5 576 L-7 604 M5 576 L8 604" stroke="#2A2A3A" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>

      {/* motes drifting in the moonbeam */}
      <g fill="#F0D58C">
        {[
          [520, 520, 0],
          [590, 540, 1.3],
          [660, 510, 2.6],
          [700, 545, 3.9],
          [560, 500, 5.2],
          [630, 530, 6.5],
          [480, 545, 7.8],
          [740, 525, 4.4],
        ].map(([cx, cy, d]) => (
          <circle key={`${cx}-${cy}`} className="anw-mote-short" cx={cx} cy={cy} r="1.6" style={{ animationDelay: `${d}s` }} />
        ))}
      </g>
    </svg>
  );
}
