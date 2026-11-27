import "server-only"

import { oklchToHex, parseColor } from "@/lib/design-system/color"
import { readTokenSource } from "@/lib/design-system/read-token-source"

/**
 * Dark-mode (default theme) Design Token values as hex, for renderers that can't read CSS
 * variables, such as `next/og` image routes. Reads app/globals.css, so it never drifts.
 */
export function brandColorsHex() {
  const { dark } = readTokenSource()
  const hex = (name: string) => {
    const color = parseColor(dark[name] ?? "")
    if (!color) throw new Error(`${name} in .dark is not an oklch() color`)
    return oklchToHex(color)
  }
  return {
    background: hex("--background"),
    foreground: hex("--foreground"),
    mutedForeground: hex("--muted-foreground"),
    primary: hex("--primary"),
    /** Field colors: Mathematics, Natural science, Computer science. */
    fields: [hex("--chart-1"), hex("--chart-2"), hex("--chart-3")] as const,
  }
}

/** `#rrggbb` plus an alpha from 0 to 1, as `#rrggbbaa`. */
export function withAlpha(hex: string, alpha: number): string {
  return `${hex}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, "0")}`
}
