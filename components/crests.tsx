/**
 * Heraldic crests for the houses, redrawn as simple SVG after the site owner's reference sheet.
 * Every crest shares one shield outline (viewBox 0 0 100 112) and a heavy black border.
 */

const SHIELD = 'M5 8 Q50 1 95 8 L95 58 Q95 92 50 108 Q5 92 5 58 Z';

const C = {
  ink: '#111',
  white: '#f4f1ea',
  silver: '#cfcfcf',
  gold: '#d8a93a',
  yellow: '#f2cf4a',
  red: '#e2352a',
  green: '#3c9a2c',
  dkgreen: '#2a6a3c',
  blue: '#1736d8',
  navy: '#1a3c9e',
  maroon: '#5a1830',
};

function Roundel({ x, y, r = 6, fill = C.red }: { x: number; y: number; r?: number; fill?: string }) {
  return <circle cx={x} cy={y} r={r} fill={fill} stroke={C.ink} strokeWidth="0.8" />;
}

function Star({ x, y, r = 5, fill = C.red }: { x: number; y: number; r?: number; fill?: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(x + Math.cos(a) * rr).toFixed(2)},${(y + Math.sin(a) * rr).toFixed(2)}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} />;
}

function CrossPattee({ x, y, s = 7 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s / 10})`}
      d="M-2 -10 L2 -10 L1 -2 L10 -2 L10 2 L1 2 L2 10 L-2 10 L-1 2 L-10 2 L-10 -2 L-1 -2 Z"
      fill={C.ink}
    />
  );
}

function Lozenge({ x, y, s = 6, fill = C.white }: { x: number; y: number; s?: number; fill?: string }) {
  return <polygon points={`${x},${y - s} ${x + s * 0.8},${y} ${x},${y + s} ${x - s * 0.8},${y}`} fill={fill} stroke={C.ink} strokeWidth="0.6" />;
}

function Rose({ x, y, r = 5 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        return <circle key={i} cx={Math.cos(a) * r * 0.55} cy={Math.sin(a) * r * 0.55} r={r * 0.5} fill={C.red} stroke="#7a1010" strokeWidth="0.5" />;
      })}
      <circle r={r * 0.32} fill="#7a1010" />
    </g>
  );
}

/** A lion rampant, facing right: a simplified heraldic silhouette. */
function Rampant({ fill, x = 0, y = 0, s = 1, flip = false }: { fill: string; x?: number; y?: number; s?: number; flip?: boolean }) {
  const sw = 0.9 / s;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={fill} stroke={C.ink} strokeWidth={sw} strokeLinejoin="round">
      {/* tail, curling up behind */}
      <path d="M-8 10 C-20 10 -26 0 -20 -12" fill="none" strokeWidth={3.4} stroke={fill} />
      <path d="M-8 10 C-20 10 -26 0 -20 -12" fill="none" strokeWidth={sw} />
      <path d="M-20 -12 C-24 -14 -24 -19 -20 -20 C-18 -17 -16 -15 -20 -12 Z" />
      {/* hind legs: one planted, one striking */}
      <path d="M-8 10 L-13 24 L-17 33 L-9 33 L-8 27 L-1 16 Z" />
      <path d="M3 15 L11 22 L9 31 L16 31 L17 22 L8 10 Z" />
      {/* body, upright on the diagonal */}
      <path d="M3 -15 C-6 -9 -11 2 -9 12 C-7 18 0 20 6 16 C11 8 11 -5 9 -13 Z" />
      {/* forelegs raised, claws out */}
      <path d="M7 -9 L18 -18 L22 -21 L23 -16 L20 -14 L11 -4 Z" />
      <path d="M8 -2 L20 -5 L24 -6 L24 -1 L21 0 L9 4 Z" />
      {/* mane and head */}
      <path d="M6 -30 C-2 -30 -4 -22 -1 -16 C1 -12 6 -10 10 -12 L9 -16 L13 -15 L11 -19 L15 -19 L12 -23 L15 -25 L10 -27 Z" />
      <path d="M10 -26 L19 -25 L21 -21 L18 -18 L12 -18 Z" />
      <circle cx="14" cy="-23" r="1" fill={C.ink} stroke="none" />
    </g>
  );
}

const designs: Record<string, React.ReactNode> = {
  kenric: (
    <>
      <rect x="0" y="0" width="100" height="112" fill={C.gold} />
      <path d="M0 0 H100 V38 L50 52 L0 38 Z" fill={C.green} />
      <Roundel x={26} y={24} />
      <Roundel x={50} y={24} />
      <Roundel x={74} y={24} />
      {/* ornithopter, nose up */}
      <g fill={C.silver} stroke={C.ink} strokeWidth="0.8">
        <path d="M50 52 C53 58 53 74 52 92 L48 92 C47 74 47 58 50 52 Z" />
        <path d="M49 66 L34 76 L36 80 L49 74 Z" />
        <path d="M51 66 L66 76 L64 80 L51 74 Z" />
        <path d="M48 88 L42 96 L48 94 Z M52 88 L58 96 L52 94 Z" />
      </g>
    </>
  ),
  moritani: (
    <>
      <rect width="100" height="112" fill={C.blue} />
      <polygon points="0,0 28,0 100,72 100,104 0,4" fill={C.silver} />
      <polygon points="0,0 28,0 0,28" fill={C.silver} />
      <ellipse cx="50" cy="54" rx="17" ry="4.5" fill="none" stroke={C.red} strokeWidth="2.4" transform="rotate(-8 50 54)" />
      <circle cx="50" cy="54" r="8" fill={C.red} stroke={C.ink} strokeWidth="0.6" />
      <Star x={78} y={24} r={6} />
      <Star x={24} y={84} r={6} />
    </>
  ),
  ophelion: (
    <>
      <rect width="50" height="56" fill={C.green} />
      <rect x="50" width="50" height="56" fill={C.gold} />
      <rect y="56" width="50" height="56" fill={C.gold} />
      <rect x="50" y="56" width="50" height="56" fill={C.green} />
      <Lozenge x={27} y={28} s={8} />
      <CrossPattee x={74} y={28} s={9} />
      <CrossPattee x={28} y={76} s={9} />
      <Lozenge x={72} y={76} s={8} />
    </>
  ),
  wikkheiser: (
    <>
      <rect width="100" height="112" fill={C.navy} />
      <g stroke={C.gold} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="50" cy="26" r="5" />
        <line x1="50" y1="31" x2="50" y2="86" />
        <line x1="38" y1="42" x2="62" y2="42" />
        <path d="M28 66 C30 82 42 88 50 88 C58 88 70 82 72 66" />
      </g>
      <path d="M25 70 L28 62 L32 68 Z M75 70 L72 62 L68 68 Z" fill={C.gold} />
      <text x="26" y="58" fontFamily="Georgia, serif" fontSize="15" fill={C.white} textAnchor="middle">Α</text>
      <text x="74" y="58" fontFamily="Georgia, serif" fontSize="15" fill={C.white} textAnchor="middle">Ω</text>
    </>
  ),
  wallach: (
    <>
      <rect width="100" height="112" fill={C.ink} />
      <rect x="34" width="32" height="112" fill={C.silver} />
      <path
        d="M58 22 C46 18 38 28 46 36 C54 44 62 48 56 60 C50 72 40 68 44 80 C47 88 56 90 58 84"
        fill="none"
        stroke={C.dkgreen}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M58 22 C64 22 66 28 62 32 L54 28 Z" fill={C.dkgreen} />
      <circle cx="60" cy="25" r="1" fill={C.white} />
    </>
  ),
  'tiiopa-il': (
    <>
      <rect width="100" height="112" fill={C.silver} />
      <polygon points="0,10 14,0 100,78 100,96" fill={C.navy} />
      {/* wolf head */}
      <path d="M62 28 L64 16 L70 24 L76 16 L78 28 C84 30 88 34 88 38 L80 40 L78 46 C72 46 66 42 62 36 Z" fill={C.ink} />
      <circle cx="74" cy="30" r="1.2" fill={C.white} />
      <polygon points="22,68 32,74 28,86 16,86 12,74" fill={C.navy} stroke={C.ink} strokeWidth="0.6" />
    </>
  ),
  ordos: (
    <>
      <rect width="100" height="112" fill={C.yellow} />
      <g stroke={C.ink} strokeWidth="0.8">
        <line x1="26" y1="26" x2="76" y2="82" stroke={C.white} strokeWidth="6" strokeLinecap="round" />
        <circle cx="24" cy="22" r="4" fill={C.white} />
        <circle cx="29" cy="25" r="4" fill={C.white} />
        <circle cx="78" cy="86" r="4" fill={C.white} />
        <circle cx="73" cy="83" r="4" fill={C.white} />
      </g>
      <path d="M76 26 C64 34 58 46 50 56 C42 66 34 72 24 82" fill="none" stroke={C.dkgreen} strokeWidth="3" />
      {[[70, 30], [62, 38], [54, 50], [44, 62], [34, 72]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="5" ry="2.6" fill="#4a9a3a" stroke={C.dkgreen} strokeWidth="0.6" transform={`rotate(${i % 2 ? 40 : -30} ${x} ${y})`} />
      ))}
    </>
  ),
  harkonnen: (
    <>
      <rect width="100" height="112" fill={C.white} />
      <g fill={C.blue} stroke={C.ink} strokeWidth="0.8">
        <path d="M40 44 C40 36 60 36 60 44 L58 62 C56 70 44 70 42 62 Z" />
        <path d="M40 44 C28 34 16 42 20 54 C23 62 34 60 34 52 C34 48 30 47 28 50" fill="none" stroke={C.blue} strokeWidth="6" strokeLinecap="round" />
        <path d="M60 44 C72 34 84 42 80 54 C77 62 66 60 66 52 C66 48 70 47 72 50" fill="none" stroke={C.blue} strokeWidth="6" strokeLinecap="round" />
      </g>
      <circle cx="45" cy="50" r="1.3" fill={C.white} />
      <circle cx="55" cy="50" r="1.3" fill={C.white} />
    </>
  ),
  fenring: (
    <>
      <rect width="100" height="112" fill={C.silver} />
      <g fill="none" stroke="#8a8a8a" strokeWidth="1.6">
        {Array.from({ length: 13 }, (_, i) => (
          <ellipse key={i} cx="50" cy={4 + i * 8} rx="2.4" ry="4" />
        ))}
      </g>
      <Rampant fill="#c7321e" x={28} y={56} s={0.95} />
      <Rampant fill="#c7321e" x={72} y={56} s={0.95} flip />
    </>
  ),
  ezharian: (
    <>
      <rect width="100" height="112" fill={C.dkgreen} />
      <rect y="38" width="100" height="24" fill={C.silver} />
      <Rose x={30} y={50} r={6} />
      <Rose x={50} y={50} r={6} />
      <Rose x={70} y={50} r={6} />
    </>
  ),
  delambre: (
    <>
      <rect width="100" height="112" fill={C.maroon} />
      <rect width="100" height="44" fill={C.blue} />
      {/* battlement */}
      <path d="M0 44 V38 H10 V42 H20 V38 H30 V42 H40 V38 H50 V42 H60 V38 H70 V42 H80 V38 H90 V42 H100 V48 H0 Z" fill={C.silver} />
      {/* lasgun */}
      <g fill={C.gold}>
        <rect x="26" y="20" width="44" height="4" rx="1" />
        <rect x="62" y="16" width="10" height="3" />
        <path d="M34 24 L40 24 L36 32 L32 32 Z" />
        <rect x="18" y="19" width="10" height="7" rx="1" />
      </g>
      {/* harp */}
      <g stroke={C.gold} fill="none" strokeLinecap="round">
        <path d="M40 64 C44 58 56 58 60 62 L58 90 L42 90 Z" strokeWidth="2.4" />
        {[44, 48, 52, 56].map((x) => <line key={x} x1={x} y1="64" x2={x} y2="88" strokeWidth="0.8" />)}
      </g>
    </>
  ),
  atreides: (
    <>
      <rect width="100" height="112" fill={C.ink} />
      {/* laurel */}
      <g fill="#3c8a2a">
        {Array.from({ length: 7 }, (_, i) => {
          const a = Math.PI * (0.62 + i * 0.07);
          const x = 50 + Math.cos(a) * 28, y = 52 + Math.sin(a) * 28;
          return <ellipse key={`l${i}`} cx={x} cy={y} rx="5.5" ry="2.2" transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} />;
        })}
        {Array.from({ length: 7 }, (_, i) => {
          const a = Math.PI * (0.38 - i * 0.07);
          const x = 50 + Math.cos(a) * 28, y = 52 + Math.sin(a) * 28;
          return <ellipse key={`r${i}`} cx={x} cy={y} rx="5.5" ry="2.2" transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} />;
        })}
      </g>
      {/* hawk's head, facing left: flat crown, hooked beak, ragged neck feathers */}
      <path
        d="M66 34 C57 28 45 29 39 37 L36 41 C38 46 40 50 44 52 C42 56 44 58 47 58 L45 64 L51 62 L51 70 L57 66 L60 72 L63 64 L69 66 L68 57 C72 49 72 40 66 34 Z"
        fill={C.red}
        stroke="#6a0e0e"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path d="M39 37 C33 39 28 45 28 53 C30 50 33 48 36 48 L38 46 C37 44 36 42 36 41 Z" fill="#f0c020" stroke="#6a4a00" strokeWidth="0.7" />
      <path d="M44 41 C49 37 56 37 60 40" fill="none" stroke="#6a0e0e" strokeWidth="1.2" />
      <circle cx="48" cy="44" r="2.3" fill="#f0c020" />
      <circle cx="48" cy="44" r="1.2" fill={C.ink} />
    </>
  ),
  alman: (
    <>
      <rect width="100" height="112" fill={C.red} />
      <g fill={C.white} stroke={C.ink} strokeWidth="0.8" strokeLinejoin="round">
        {/* wings */}
        <path d="M44 40 L18 26 L22 34 L14 34 L20 42 L12 44 L22 50 L16 54 L28 56 L44 54 Z" />
        <path d="M56 40 L82 26 L78 34 L86 34 L80 42 L88 44 L78 50 L84 54 L72 56 L56 54 Z" />
        {/* body and tail */}
        <path d="M44 36 L56 36 L58 64 L64 80 L56 76 L50 86 L44 76 L36 80 L42 64 Z" />
        {/* head */}
        <path d="M46 36 C44 28 48 22 52 24 C56 25 58 28 56 30 L60 32 L55 34 L54 36 Z" />
      </g>
      <rect x="44" y="46" width="12" height="12" fill={C.red} stroke={C.ink} strokeWidth="0.6" />
      <circle cx="52" cy="27" r="0.9" fill={C.ink} />
    </>
  ),
  corrino: (
    <>
      <rect width="100" height="112" fill={C.white} />
      <Rampant fill={C.gold} x={50} y={52} s={1.1} />
    </>
  ),
};

export function Crest({ id, size = 80, title }: { id: string; size?: number; title?: string }) {
  const clip = `crest-${id}`;
  return (
    <svg className="dn-crest" width={size} height={size * 1.12} viewBox="-2 -2 104 116" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <clipPath id={clip}>
          <path d={SHIELD} />
        </clipPath>
        <linearGradient id={`${clip}-light`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {designs[id]}
        <rect width="100" height="112" fill={`url(#${clip}-light)`} />
        <rect className="dn-crest-shine" x="-60" y="-10" width="30" height="140" fill="#fff" opacity="0" transform="rotate(20)" />
      </g>
      <path d={SHIELD} fill="none" stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
    </svg>
  );
}
