import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { describe, expect, it } from "vitest"

import { parseTokenSource } from "./css-tokens"
import { EDITABLE_TOKENS, EDITABLE_TOKEN_BY_NAME, isFixedToken } from "./token-manifest"

const require = createRequire(import.meta.url)
const source = parseTokenSource(
  readFileSync(new URL("../../app/globals.css", import.meta.url), "utf8"),
)
const rootTokens = Object.keys(source.root)
const darkTokens = Object.keys(source.dark)
const themeInlineTokens = source.themeInline

describe("Token Manifest ↔ app/globals.css", () => {
  it("lists every token declared in :root as an Editable Token", () => {
    const missing = rootTokens.filter((name) => !EDITABLE_TOKEN_BY_NAME.has(name))
    expect(missing, "Add these to lib/design-system/token-manifest.ts").toEqual([])
  })

  it("declares every Editable Token sourced from globals.css in :root", () => {
    const missing = EDITABLE_TOKENS.filter(
      (token) => token.source === "globals.css" && !rootTokens.includes(token.name),
    ).map((token) => token.name)
    expect(missing, "Declare these in :root in app/globals.css").toEqual([])
  })

  it("only declares per-mode (color) tokens in .dark, and all of them", () => {
    const modeTokens = EDITABLE_TOKENS.filter((token) => token.scope === "mode").map((t) => t.name)
    expect(darkTokens.toSorted()).toEqual(modeTokens.toSorted())
  })

  it("maps every Editable Token into Tailwind via @theme inline", () => {
    const mapped = new Set(themeInlineTokens)
    const unmapped = EDITABLE_TOKENS.filter((token) => {
      const tailwindName =
        token.category === "color" ? `--color-${token.name.slice(2)}` : token.name
      return token.name !== "--radius" && !mapped.has(tailwindName)
    }).map((token) => token.name)
    expect(unmapped, "Map these in @theme inline").toEqual([])
  })
})

describe("Token Manifest ↔ Tailwind default theme", () => {
  it("classifies every Tailwind theme variable as Editable or Fixed", () => {
    const themeCss = readFileSync(require.resolve("tailwindcss/theme.css"), "utf8")
    const tailwindTokens = new Set([...themeCss.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map((m) => m[1]))
    const unclassified = [...tailwindTokens].filter(
      (name) => !EDITABLE_TOKEN_BY_NAME.has(name) && !isFixedToken(name),
    )
    expect(unclassified, "Add these to FIXED_TOKENS (or make them editable)").toEqual([])
  })
})

describe("parseTokenSource", () => {
  it("keeps values exactly as written", () => {
    const fixture = parseTokenSource(
      [
        "@theme inline { --color-primary: var(--primary); }",
        ":root { --primary: oklch(0.205 0 0); --text-sm--line-height: calc(1.25 / 0.875); }",
        ".dark { --border: oklch(1 0 0 / 10%); }",
      ].join("\n"),
    )
    expect(fixture.root["--primary"]).toBe("oklch(0.205 0 0)")
    expect(fixture.dark["--border"]).toBe("oklch(1 0 0 / 10%)")
    expect(fixture.root["--text-sm--line-height"]).toBe("calc(1.25 / 0.875)")
    expect(fixture.themeInline).toEqual(["--color-primary"])
  })
})
