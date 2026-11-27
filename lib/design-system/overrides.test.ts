import { describe, expect, it } from "vitest"

import {
  EMPTY_OVERRIDES,
  buildOverrideCss,
  countOverrides,
  parseStoredOverrides,
  resolveToken,
  setOverride,
  type TokenBaseline,
} from "./overrides"

const baseline: TokenBaseline = {
  global: { "--radius": "0.625rem", "--spacing": "0.25rem" },
  light: { "--primary": "oklch(0.205 0 0)" },
  dark: { "--primary": "oklch(0.922 0 0)" },
}

describe("setOverride", () => {
  it("stores color overrides per mode and other tokens globally", () => {
    let overrides = setOverride(
      EMPTY_OVERRIDES,
      baseline,
      "--primary",
      "dark",
      "oklch(0.6 0.2 250)",
    )
    overrides = setOverride(overrides, baseline, "--radius", "dark", "1rem")
    expect(overrides.dark).toEqual({ "--primary": "oklch(0.6 0.2 250)" })
    expect(overrides.global).toEqual({ "--radius": "1rem" })
    expect(overrides.light).toEqual({})
    expect(countOverrides(overrides)).toBe(2)
  })

  it("drops an override that matches the code value", () => {
    const changed = setOverride(EMPTY_OVERRIDES, baseline, "--radius", "light", "1rem")
    expect(setOverride(changed, baseline, "--radius", "light", " 0.625rem ").global).toEqual({})
  })
})

describe("resolveToken", () => {
  it("prefers the override, then the code value for the mode", () => {
    const overrides = setOverride(EMPTY_OVERRIDES, baseline, "--primary", "light", "red")
    expect(resolveToken("--primary", "light", overrides, baseline)).toBe("red")
    expect(resolveToken("--primary", "dark", overrides, baseline)).toBe("oklch(0.922 0 0)")
  })
})

describe("buildOverrideCss", () => {
  it("scopes light and dark overrides and pins the Token Panel to code values", () => {
    const overrides = setOverride(EMPTY_OVERRIDES, baseline, "--primary", "light", "red")
    const css = buildOverrideCss(overrides, baseline)
    expect(css).toContain(":root:root:not(.dark) {\n  --primary: red;\n}")
    expect(css).toContain(":root:not(.dark) [data-token-panel] {")
    expect(css).toContain("  --primary: oklch(0.205 0 0);")
    expect(css).toContain(":root.dark [data-token-panel] {")
  })
})

describe("parseStoredOverrides", () => {
  it("ignores malformed data and unknown tokens", () => {
    expect(parseStoredOverrides("not json")).toEqual(EMPTY_OVERRIDES)
    expect(
      parseStoredOverrides(
        JSON.stringify({ global: { "--radius": "1rem", "--evil": "x" }, light: 3 }),
      ),
    ).toEqual({ global: { "--radius": "1rem" }, light: {}, dark: {} })
  })
})
