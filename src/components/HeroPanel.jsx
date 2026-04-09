import { MONTH_NAMES } from "../utils/dateUtils";


export default function HeroPanel({ viewMonth, viewYear, startDate, endDate }) {
  const season = getSeason(viewMonth);

  return (
    <div
      className="relative overflow-hidden min-h-48 md:min-h-full flex flex-col justify-between p-7"
      style={{ background: season.bg }}
    >
      {/* Background art */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <SeasonArt season={season} />
      </div>

      {/* Top label */}
      <div className="relative z-10">
        <span
          className="inline-block text-xs font-medium uppercase tracking-widest px-2.5 py-1 rounded-full"
          style={{ background: "rgba(255,255,255,0.18)", color: season.labelColor }}
        >
          {season.name}
        </span>
      </div>

      {/* Bottom title block */}
      <div className="relative z-10">
        {startDate && (
          <div className="mb-3 animate-fade-in">
            <p className="text-xs font-medium uppercase tracking-widest mb-1" style={{ color: season.subColor }}>
              {endDate ? "Selected range" : "From"}
            </p>
            <p className="text-sm font-medium" style={{ color: season.labelColor }}>
              {formatRange(startDate, endDate)}
            </p>
          </div>
        )}

        <h1 className="font-display italic text-4xl leading-none mb-1" style={{ color: season.titleColor }}>
          {MONTH_NAMES[viewMonth]}
        </h1>
        <p className="text-lg font-light" style={{ color: season.subColor }}>
          {viewYear}
        </p>
      </div>
    </div>
  );
}


function formatRange(start, end) {
  const fmt = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  if (!end) return fmt(start);
  return `${fmt(start)} – ${fmt(end)}`;
}

function getSeason(month) {
  if (month >= 2 && month <= 4) return SEASONS.spring;
  if (month >= 5 && month <= 7) return SEASONS.summer;
  if (month >= 8 && month <= 10) return SEASONS.autumn;
  return SEASONS.winter;
}

const SEASONS = {
  spring: {
    name: "Spring",
    bg: "linear-gradient(160deg, #d4eac8 0%, #a8d5a2 40%, #7bbf74 100%)",
    titleColor: "#1f4d1b",
    subColor: "#3a7a34cc",
    labelColor: "#1f4d1b",
  },
  summer: {
    name: "Summer",
    bg: "linear-gradient(160deg, #fde9b0 0%, #f6c34a 40%, #e8993e 100%)",
    titleColor: "#5c2e00",
    subColor: "#8b4a00cc",
    labelColor: "#5c2e00",
  },
  autumn: {
    name: "Autumn",
    bg: "linear-gradient(160deg, #f4d0a8 0%, #e09060 40%, #c05830 100%)",
    titleColor: "#3d1205",
    subColor: "#7a2a0acc",
    labelColor: "#3d1205",
  },
  winter: {
    name: "Winter",
    bg: "linear-gradient(160deg, #ddeeff 0%, #a8cce8 40%, #6699cc 100%)",
    titleColor: "#0a2a4a",
    subColor: "#1a4a7acc",
    labelColor: "#0a2a4a",
  },
};

function SeasonArt({ season }) {
  return (
    <svg
      viewBox="0 0 400 520"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Shared background circles for depth */}
      <circle cx="340" cy="80"  r="130" fill="rgba(255,255,255,0.10)" />
      <circle cx="60"  cy="440" r="100" fill="rgba(255,255,255,0.08)" />
      <circle cx="200" cy="260" r="180" fill="rgba(255,255,255,0.05)" />

      {/* Season-specific motifs */}
      {season.name === "Spring" && <SpringMotif />}
      {season.name === "Summer" && <SummerMotif />}
      {season.name === "Autumn" && <AutumnMotif />}
      {season.name === "Winter" && <WinterMotif />}
    </svg>
  );
}

function SpringMotif() {
  return (
    <>
      <circle cx="80"  cy="100" r="22" fill="rgba(255,255,255,0.18)" />
      <circle cx="320" cy="200" r="16" fill="rgba(255,255,255,0.14)" />
      <circle cx="160" cy="380" r="28" fill="rgba(255,255,255,0.12)" />
      {/* Petal shapes */}
      {[0,60,120,180,240,300].map((angle, i) => (
        <ellipse
          key={i}
          cx={320 + 22 * Math.cos((angle * Math.PI) / 180)}
          cy={200 + 22 * Math.sin((angle * Math.PI) / 180)}
          rx="9" ry="5"
          transform={`rotate(${angle} ${320 + 22 * Math.cos((angle * Math.PI) / 180)} ${200 + 22 * Math.sin((angle * Math.PI) / 180)})`}
          fill="rgba(255,255,255,0.22)"
        />
      ))}
      <circle cx="320" cy="200" r="7" fill="rgba(255,255,255,0.35)" />
      <path d="M60 420 Q80 390 100 420 Q80 450 60 420Z" fill="rgba(255,255,255,0.15)" />
      <path d="M70 420 Q90 380 110 420 Q90 460 70 420Z" fill="rgba(255,255,255,0.10)" />
    </>
  );
}

function SummerMotif() {
  return (
    <>
      {/* Sun rays */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => (
        <line
          key={i}
          x1={340 + 55 * Math.cos((angle * Math.PI) / 180)}
          y1={80  + 55 * Math.sin((angle * Math.PI) / 180)}
          x2={340 + 80 * Math.cos((angle * Math.PI) / 180)}
          y2={80  + 80 * Math.sin((angle * Math.PI) / 180)}
          stroke="rgba(255,255,255,0.3)" strokeWidth="3" strokeLinecap="round"
        />
      ))}
      <circle cx="340" cy="80" r="44" fill="rgba(255,255,255,0.22)" />
      <circle cx="340" cy="80" r="28" fill="rgba(255,255,255,0.30)" />
      {/* Waves */}
      <path d="M0 440 Q50 420 100 440 Q150 460 200 440 Q250 420 300 440 Q350 460 400 440 L400 520 L0 520Z" fill="rgba(255,255,255,0.12)" />
      <path d="M0 460 Q50 445 100 460 Q150 475 200 460 Q250 445 300 460 Q350 475 400 460 L400 520 L0 520Z" fill="rgba(255,255,255,0.10)" />
    </>
  );
}

function AutumnMotif() {
  // Falling leaves
  const leaves = [
    { x: 80,  y: 120, r: 14, rx: 7,  ry: 12, rot: 30 },
    { x: 300, y: 200, r: 10, rx: 5,  ry: 9,  rot: -20 },
    { x: 150, y: 350, r: 18, rx: 9,  ry: 15, rot: 60 },
    { x: 340, y: 380, r: 12, rx: 6,  ry: 10, rot: -45 },
    { x: 50,  cy: 450,r: 16, rx: 8,  ry: 13, rot: 10 },
  ];
  return (
    <>
      {leaves.map((l, i) => (
        <ellipse
          key={i}
          cx={l.x} cy={l.y ?? l.cy}
          rx={l.rx} ry={l.ry}
          transform={`rotate(${l.rot} ${l.x} ${l.y ?? l.cy})`}
          fill="rgba(255,255,255,0.20)"
        />
      ))}
      {/* Tree trunk silhouette */}
      <path d="M190 520 L190 400 Q190 360 160 320 Q200 370 200 400 L210 520Z" fill="rgba(0,0,0,0.08)" />
      <circle cx="160" cy="300" r="50" fill="rgba(255,255,255,0.10)" />
      <circle cx="200" cy="280" r="40" fill="rgba(255,255,255,0.12)" />
      <circle cx="230" cy="310" r="36" fill="rgba(255,255,255,0.09)" />
    </>
  );
}

function WinterMotif() {
  // Snowflakes
  const flakes = [
    { x: 80,  y: 100, s: 1.4 },
    { x: 330, y: 160, s: 1.0 },
    { x: 190, y: 290, s: 1.8 },
    { x: 50,  y: 380, s: 1.1 },
    { x: 300, y: 420, s: 0.9 },
  ];
  return (
    <>
      {flakes.map((f, i) => (
        <g key={i} transform={`translate(${f.x},${f.y}) scale(${f.s})`}>
          {[0,30,60,90,120,150].map((a, j) => (
            <line
              key={j}
              x1={0} y1={-18} x2={0} y2={18}
              transform={`rotate(${a})`}
              stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round"
            />
          ))}
          <circle cx="0" cy="0" r="3" fill="rgba(255,255,255,0.5)" />
        </g>
      ))}
      {/* Snow ground */}
      <path d="M0 480 Q100 460 200 475 Q300 490 400 465 L400 520 L0 520Z" fill="rgba(255,255,255,0.22)" />
    </>
  );
}
