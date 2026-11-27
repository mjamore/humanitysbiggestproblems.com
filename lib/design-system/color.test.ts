import { describe, expect, it } from "vitest"

import { contrastRatio, formatOklch, hexToOklch, oklchToHex, parseColor } from "./color"

describe("parseColor", () => {
  it("parses shadcn OKLCH values, with and without alpha", () => {
    expect(parseColor("oklch(0.205 0 0)")).toEqual({ l: 0.205, c: 0, h: 0, alpha: 1 })
    expect(parseColor("oklch(1 0 0 / 10%)")).toEqual({ l: 1, c: 0, h: 0, alpha: 0.1 })
    expect(parseColor("oklch(57.7% 0.245 27.325)")?.l).toBeCloseTo(0.577)
  })

  it("parses hex and rejects unknown formats", () => {
    expect(parseColor("#ffffff")?.l).toBeCloseTo(1)
    expect(parseColor("hsl(0 0% 100%)")).toBeNull()
  })
})

describe("hex round trip", () => {
  it.each(["#000000", "#ffffff", "#3b82f6", "#e11d48"])("%s", (hex) => {
    const color = hexToOklch(hex)
    expect(color).not.toBeNull()
    expect(oklchToHex(color!)).toBe(hex)
  })
})

describe("formatOklch", () => {
  it("rounds and only writes alpha when translucent", () => {
    expect(formatOklch({ l: 0.20512, c: 0, h: 0, alpha: 1 })).toBe("oklch(0.205 0 0)")
    expect(formatOklch({ l: 1, c: 0, h: 0, alpha: 0.15 })).toBe("oklch(1 0 0 / 15%)")
  })
})

describe("contrastRatio", () => {
  it("matches WCAG for black on white", () => {
    expect(contrastRatio(parseColor("#000")!, parseColor("#fff")!)).toBeCloseTo(21, 0)
  })

  it("passes AA for the default primary pair", () => {
    const ratio = contrastRatio(parseColor("oklch(0.985 0 0)")!, parseColor("oklch(0.205 0 0)")!)
    expect(ratio).toBeGreaterThan(4.5)
  })
})
