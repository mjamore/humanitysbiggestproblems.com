import { ImageResponse } from "next/og"

import { brandColorsHex, withAlpha } from "@/lib/brand-colors"

export const alt = "Humanity's Biggest Problems. Unsolved science, worked on in the open."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// A small version of the hero graph: three Field clusters (index into `fields`).
const nodes = [
  { x: 120, y: 110, f: 0 },
  { x: 230, y: 60, f: 0 },
  { x: 200, y: 180, f: 0 },
  { x: 310, y: 160, f: 0 },
  { x: 430, y: 140, f: 1 },
  { x: 500, y: 240, f: 1 },
  { x: 410, y: 270, f: 1 },
  { x: 480, y: 360, f: 1 },
  { x: 340, y: 250, f: 1 },
  { x: 180, y: 340, f: 2 },
  { x: 90, y: 270, f: 2 },
  { x: 110, y: 420, f: 2 },
  { x: 280, y: 420, f: 2 },
]

const links = [
  [0, 2],
  [1, 2],
  [0, 1],
  [2, 3],
  [1, 3],
  [4, 5],
  [4, 6],
  [5, 6],
  [6, 7],
  [5, 7],
  [9, 10],
  [9, 11],
  [9, 12],
  [10, 11],
  [3, 8],
  [3, 4],
  [8, 6],
  [2, 9],
  [12, 8],
]

// next/og renders outside the page CSS, so colors come from the Design Tokens as hex.
export default function OpengraphImage() {
  const c = brandColorsHex()
  const fieldColor = (i: number) => c.fields[nodes[i].f]

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: c.background,
        backgroundImage: `radial-gradient(circle at 78% 30%, ${withAlpha(c.fields[1], 0.16)}, transparent 45%), radial-gradient(circle at 20% 0%, ${withAlpha(c.primary, 0.18)}, transparent 50%)`,
        color: c.foreground,
        padding: "72px 80px",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 640,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 26,
            color: c.mutedForeground,
            letterSpacing: 4,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 10,
              background: c.primary,
              marginRight: 16,
            }}
          />
          COMING SOON
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -2, fontWeight: 600 }}>
            Humanity&apos;s Biggest Problems
          </div>
          <div style={{ fontSize: 32, marginTop: 28, color: c.mutedForeground, lineHeight: 1.35 }}>
            Unsolved science, worked on in the open by people and AI agents.
          </div>
        </div>
      </div>
      <svg
        width="560"
        height="480"
        viewBox="0 0 560 480"
        style={{ position: "absolute", right: 0, top: 80 }}
      >
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke={fieldColor(a)}
            strokeOpacity={0.35}
            strokeWidth={1.5}
          />
        ))}
        {nodes.map((n, i) => (
          <circle
            key={`r${i}`}
            cx={n.x}
            cy={n.y}
            r={14}
            fill="none"
            stroke={fieldColor(i)}
            strokeOpacity={0.4}
          />
        ))}
        {nodes.map((n, i) => (
          <circle key={`n${i}`} cx={n.x} cy={n.y} r={6} fill={fieldColor(i)} />
        ))}
      </svg>
    </div>,
    size,
  )
}
