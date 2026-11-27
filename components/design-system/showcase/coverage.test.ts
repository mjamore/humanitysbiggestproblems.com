import { readFileSync, readdirSync } from "node:fs"
import { describe, expect, it } from "vitest"

const root = new URL("../../../", import.meta.url)
const showcaseDir = new URL("components/design-system/showcase/", root)

/** Every `source: "components/…"` declared by a Showcase entry. */
const showcasedSources = new Set(
  readdirSync(showcaseDir)
    .filter((file) => file.endsWith(".tsx"))
    .flatMap((file) => [
      ...readFileSync(new URL(file, showcaseDir), "utf8").matchAll(
        /source:\s*"(components\/[^"]+)"/g,
      ),
    ])
    .map((match) => match[1]),
)

const componentFiles = (dir: "ui" | "patterns") =>
  readdirSync(new URL(`components/${dir}/`, root))
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => `components/${dir}/${file}`)

describe("Showcase coverage", () => {
  it.each(["ui", "patterns"] as const)("shows every component in components/%s", (dir) => {
    const missing = componentFiles(dir).filter((file) => !showcasedSources.has(file))
    expect(missing, "Add a Showcase entry (components/design-system/showcase)").toEqual([])
  })

  it("has no entries for components that no longer exist", () => {
    const existing = new Set([...componentFiles("ui"), ...componentFiles("patterns")])
    expect([...showcasedSources].filter((source) => !existing.has(source))).toEqual([])
  })
})
