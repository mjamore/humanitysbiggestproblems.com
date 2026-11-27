import { describe, expect, it } from "vitest"

import { EMPTY_OVERRIDES, setOverride, type TokenBaseline } from "./overrides"
import { buildTokenPatch } from "./token-patch"

const baseline: TokenBaseline = {
  global: {
    "--radius": "0.625rem",
    "--font-sans": '"Inter", "Inter Fallback"',
    "--font-heading": "var(--font-sans)",
  },
  light: { "--primary": "oklch(0.205 0 0)" },
  dark: { "--primary": "oklch(0.922 0 0)" },
}
const date = new Date("2026-01-01T00:00:00Z")

describe("buildTokenPatch", () => {
  it("says there is nothing to apply when there are no overrides", () => {
    expect(buildTokenPatch(EMPTY_OVERRIDES, baseline, date)).toContain("Nothing to apply")
  })

  it("produces a table and ready-to-paste :root and .dark blocks", () => {
    let overrides = setOverride(EMPTY_OVERRIDES, baseline, "--radius", "light", "1rem")
    overrides = setOverride(overrides, baseline, "--primary", "light", "oklch(0.5 0.2 250)")
    overrides = setOverride(overrides, baseline, "--primary", "dark", "oklch(0.7 0.2 250)")
    const patch = buildTokenPatch(overrides, baseline, date)

    expect(patch).toContain("| `--primary` | light | `oklch(0.205 0 0)` | `oklch(0.5 0.2 250)` |")
    expect(patch).toContain(":root {\n  --primary: oklch(0.5 0.2 250);\n  --radius: 1rem;\n}")
    expect(patch).toContain(".dark {\n  --primary: oklch(0.7 0.2 250);\n}")
    expect(patch).toContain("npm run validate")
    expect(patch).not.toContain("## Fonts")
  })

  it("turns font changes into next/font instructions instead of CSS", () => {
    let overrides = setOverride(
      EMPTY_OVERRIDES,
      baseline,
      "--font-sans",
      "light",
      '"Roboto", ui-sans-serif',
    )
    overrides = setOverride(
      overrides,
      baseline,
      "--font-heading",
      "light",
      '"Playfair Display", ui-serif',
    )
    const patch = buildTokenPatch(overrides, baseline, date)

    expect(patch).toContain('Roboto({ subsets: ["latin"], variable: "--font-sans" })')
    expect(patch).toContain('Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })')
    expect(patch).toContain("set `--font-heading: var(--font-serif);` in `:root`")
    expect(patch).not.toContain("```css")
  })
})
