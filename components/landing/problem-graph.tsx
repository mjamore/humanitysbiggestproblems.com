import { candidates, fields } from "./problems";

// Hand-placed layout for the 13 launch candidates, clustered by Field.
const layout: Record<string, { x: number; y: number; anchor: "start" | "end" | "middle"; dx: number; dy: number }> = {
  rh: { x: 118, y: 120, anchor: "end", dx: -14, dy: 4 },
  hodge: { x: 250, y: 70, anchor: "middle", dx: 0, dy: -16 },
  bsd: { x: 205, y: 196, anchor: "end", dx: -14, dy: 18 },
  ym: { x: 338, y: 168, anchor: "start", dx: 14, dy: -8 },
  ordering: { x: 492, y: 150, anchor: "start", dx: 14, dy: 4 },
  cp: { x: 572, y: 262, anchor: "middle", dx: 0, dy: -16 },
  mass: { x: 470, y: 300, anchor: "end", dx: -14, dy: 4 },
  hubble: { x: 548, y: 402, anchor: "middle", dx: 0, dy: 26 },
  sc: { x: 392, y: 262, anchor: "end", dx: -14, dy: -6 },
  pnp: { x: 196, y: 372, anchor: "start", dx: 14, dy: -8 },
  ugc: { x: 86, y: 300, anchor: "middle", dx: 0, dy: -16 },
  owf: { x: 108, y: 462, anchor: "middle", dx: 0, dy: 26 },
  gi: { x: 300, y: 470, anchor: "middle", dx: 0, dy: 26 },
};

// Typed links in the eventual Problem graph will come from Committees. These
// are illustrative: same-Field neighbours plus a few known cross-Field ties.
const edges: [string, string, "near" | "far"][] = [
  ["rh", "bsd", "near"],
  ["hodge", "bsd", "near"],
  ["rh", "hodge", "near"],
  ["bsd", "ym", "near"],
  ["hodge", "ym", "near"],
  ["ordering", "cp", "near"],
  ["ordering", "mass", "near"],
  ["cp", "mass", "near"],
  ["mass", "hubble", "near"],
  ["cp", "hubble", "near"],
  ["pnp", "ugc", "near"],
  ["pnp", "owf", "near"],
  ["pnp", "gi", "near"],
  ["ugc", "owf", "near"],
  ["ym", "sc", "far"],
  ["ym", "ordering", "far"],
  ["sc", "mass", "far"],
  ["bsd", "pnp", "far"],
  ["gi", "sc", "far"],
];

// Deterministic scatter for the faint background points.
function scatter(count: number, seed: number) {
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: 10 + rand() * 620,
    y: 10 + rand() * 520,
    r: 0.8 + rand() * 1.1,
    o: 0.12 + rand() * 0.28,
  }));
}

const dust = scatter(70, 7);

export function ProblemGraph({ className }: { className?: string }) {
  const byId = Object.fromEntries(candidates.map((c) => [c.id, c]));

  return (
    <svg
      viewBox="0 0 640 540"
      className={className}
      role="img"
      aria-label="A graph of the thirteen launch candidate problems, grouped into mathematics, natural science and computer science."
    >
      <defs>
        {Object.entries(fields).map(([id, f]) => (
          <radialGradient key={id} id={`glow-${id}`}>
            <stop offset="0%" stopColor={f.color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={f.color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      <g aria-hidden="true">
        {dust.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#ECE7DC" opacity={d.o} />
        ))}
      </g>

      <g aria-hidden="true" fill="none" strokeLinecap="round">
        {edges.map(([a, b, kind], i) => {
          const p = layout[a];
          const q = layout[b];
          const color = fields[byId[a].field].color;
          const far = kind === "far";
          return (
            <g key={`${a}-${b}`}>
              <line
                x1={p.x}
                y1={p.y}
                x2={q.x}
                y2={q.y}
                stroke={far ? "#ECE7DC" : color}
                strokeOpacity={far ? 0.12 : 0.28}
                strokeWidth={1}
                strokeDasharray={far ? "2 5" : undefined}
              />
              <line
                x1={p.x}
                y1={p.y}
                x2={q.x}
                y2={q.y}
                pathLength={1}
                stroke={color}
                strokeWidth={1.6}
                className="hbp-pulse"
                style={{
                  animationDuration: `${5 + (i % 5) * 1.3}s`,
                  animationDelay: `${-((i * 1.7) % 7)}s`,
                }}
              />
            </g>
          );
        })}
      </g>

      <g aria-hidden="true">
        {candidates.map((c, i) => {
          const p = layout[c.id];
          const color = fields[c.field].color;
          return (
            <g key={c.id}>
              <circle cx={p.x} cy={p.y} r={26} fill={`url(#glow-${c.field})`} />
              <circle
                cx={p.x}
                cy={p.y}
                r={10}
                fill="none"
                stroke={color}
                strokeOpacity={0.45}
                className="hbp-ring"
                style={{ animationDelay: `${-(i * 0.6)}s` }}
              />
              <circle cx={p.x} cy={p.y} r={4.5} fill={color} />
              <text
                x={p.x + p.dx}
                y={p.y + p.dy}
                textAnchor={p.anchor}
                className="font-mono"
                fontSize={12}
                fill="#B9BDC6"
                letterSpacing="0.02em"
              >
                {c.short}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
