import type { Copy } from "@/content/copy.en";

/**
 * Print-friendly SVG art for the Home Learning Corner sheets.
 * Big clear shapes, high contrast, thick lines, no photos. Each sheet works in
 * black and white (colour sheet names its colours in words and uses patterns).
 */
export const SHEET_IDS = ["numbers", "colours", "shapes", "tracing"] as const;
export type SheetId = (typeof SHEET_IDS)[number];

const INK = "#0F1A16";
const FOREST = "#0C4A3B";

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 170 168" className="h-full w-full" role="img" aria-hidden="true" fontFamily="var(--font-nunito), var(--font-deva), sans-serif">
      {children}
    </svg>
  );
}

function NumbersArt({ words }: { words: string[] }) {
  return (
    <Svg>
      {words.map((w, i) => {
        const n = i + 1;
        const y = 4 + i * 33;
        return (
          <g key={n}>
            <rect x="1" y={y} width="168" height="29" rx="6" fill="none" stroke={INK} strokeWidth="0.8" />
            <text x="8" y={y + 19} fontSize="15" fontWeight="800" fill={FOREST}>
              {n}
            </text>
            <text x="22" y={y + 18} fontSize="7" fill={INK}>
              {w}
            </text>
            {Array.from({ length: n }).map((_, d) => (
              <circle key={d} cx={52 + d * 11} cy={y + 14.500} r="4" fill={FOREST} />
            ))}
            {[0, 1, 2].map((k) => (
              <text
                key={k}
                x={108 + k * 20}
                y={y + 23}
                fontSize="24"
                fontWeight="800"
                fill="none"
                stroke={INK}
                strokeWidth="0.7"
                strokeDasharray="1.2 1.8"
              >
                {n}
              </text>
            ))}
          </g>
        );
      })}
    </Svg>
  );
}

function ColoursArt({ names }: { names: Copy["learn"]["colourNames"] }) {
  const left = [
    { key: "red", fill: "#D32F2F" },
    { key: "blue", fill: "#1565C0" },
    { key: "yellow", fill: "#FBC02D" },
    { key: "green", fill: "#2E7D32" },
  ] as const;
  const right = ["yellow", "red", "green", "blue"] as const;
  return (
    <Svg>
      <defs>
        <pattern id="p-red" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="4" height="4" fill="#D32F2F" />
          <rect width="1.200" height="4" fill="#fff" opacity="0.55" />
        </pattern>
        <pattern id="p-blue" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#1565C0" />
          <circle cx="2" cy="2" r="0.8" fill="#fff" opacity="0.6" />
        </pattern>
        <pattern id="p-yellow" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#FBC02D" />
        </pattern>
        <pattern id="p-green" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="4" height="4" fill="#2E7D32" />
          <rect width="1.200" height="4" fill="#fff" opacity="0.55" />
        </pattern>
      </defs>
      {left.map((c, i) => {
        const y = 22 + i * 38;
        return (
          <g key={c.key}>
            <circle cx="32" cy={y} r="15" fill={`url(#p-${c.key})`} stroke={INK} strokeWidth="1.500" />
            <circle cx="56" cy={y} r="2.800" fill={INK} />
          </g>
        );
      })}
      {right.map((k, i) => {
        const y = 22 + i * 38;
        return (
          <g key={k}>
            <circle cx="110" cy={y} r="2.800" fill={INK} />
            <rect x="120" y={y - 11} width="48" height="22" rx="6" fill="#fff" stroke={INK} strokeWidth="1.200" />
            <text x="144" y={y + 3.800} fontSize="9" fontWeight="800" fill={INK} textAnchor="middle">
              {names[k]}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

function ShapesArt() {
  const stroke = { fill: "none", stroke: INK, strokeWidth: 2.200, strokeLinejoin: "round" as const };
  const shapes = {
    circle: (cx: number, cy: number) => <circle cx={cx} cy={cy} r="14" {...stroke} />,
    square: (cx: number, cy: number) => <rect x={cx - 14} y={cy - 14} width="28" height="28" {...stroke} />,
    triangle: (cx: number, cy: number) => <path d={`M${cx} ${cy - 15}L${cx + 16} ${cy + 13}L${cx - 16} ${cy + 13}Z`} {...stroke} />,
    diamond: (cx: number, cy: number) => <path d={`M${cx} ${cy - 16}L${cx + 15} ${cy}L${cx} ${cy + 16}L${cx - 15} ${cy}Z`} {...stroke} />,
  };
  const left = ["circle", "square", "triangle", "diamond"] as const;
  const right = ["triangle", "diamond", "circle", "square"] as const;
  return (
    <Svg>
      {left.map((k, i) => {
        const y = 22 + i * 38;
        return (
          <g key={k}>
            {shapes[k](32, y)}
            <circle cx="56" cy={y} r="2.800" fill={INK} />
          </g>
        );
      })}
      {right.map((k, i) => {
        const y = 22 + i * 38;
        return (
          <g key={k}>
            <circle cx="114" cy={y} r="2.800" fill={INK} />
            {shapes[k](140, y)}
          </g>
        );
      })}
    </Svg>
  );
}

function TracingArt() {
  const dash = { fill: "none", stroke: INK, strokeWidth: 1.600, strokeDasharray: "3 3.500", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const start = (x: number, y: number) => <circle cx={x} cy={y} r="3" fill={FOREST} />;
  const rows = [
    { y: 14, node: <path d="M12 14H158" {...dash} />, s: [12, 14] },
    { y: 42, node: <>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${18 + i * 26} 32V52`} {...dash} />)}</>, s: [18, 32] },
    { y: 72, node: <>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${14 + i * 40} 62L${34 + i * 40} 82`} {...dash} />)}</>, s: [14, 62] },
    { y: 102, node: <path d="M12 112L32 92L52 112L72 92L92 112L112 92L132 112L152 92" {...dash} />, s: [12, 112] },
    { y: 130, node: <path d="M12 130c10-16 20-16 30 0s20 16 30 0 20-16 30 0 20 16 30 0" {...dash} />, s: [12, 130] },
    { y: 154, node: <>{[0, 1, 2].map((i) => <circle key={i} cx={30 + i * 55} cy="154" r="11" {...dash} />)}</>, s: [19, 154] },
  ];
  return (
    <Svg>
      {rows.map((r, i) => (
        <g key={i}>
          {r.node}
          {start(r.s[0], r.s[1])}
        </g>
      ))}
    </Svg>
  );
}

export default function SheetArt({ id, t }: { id: SheetId; t: Copy["learn"] }) {
  switch (id) {
    case "numbers":
      return <NumbersArt words={t.numberWords} />;
    case "colours":
      return <ColoursArt names={t.colourNames} />;
    case "shapes":
      return <ShapesArt />;
    case "tracing":
      return <TracingArt />;
  }
}
