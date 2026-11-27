import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

import { contrastRatio, MIN_TEXT_CONTRAST, parseColor } from "./color"
import { parseTokenSource } from "./css-tokens"
import { CONTRAST_PAIRS } from "./token-manifest"

const source = parseTokenSource(
  readFileSync(new URL("../../app/globals.css", import.meta.url), "utf8"),
)
const modes = { light: source.root, dark: { ...source.root, ...source.dark } }

// The Token Panel warns about these pairs live; this keeps the committed palette at WCAG AA.
describe.each(Object.entries(modes))("%s mode contrast", (_mode, tokens) => {
  it.each(CONTRAST_PAIRS)("$foreground on $background", ({ foreground, background }) => {
    const fg = parseColor(tokens[foreground] ?? "")
    const bg = parseColor(tokens[background] ?? "")
    if (!fg || !bg) throw new Error(`${foreground} or ${background} is not an oklch() color`)
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST)
  })
})
