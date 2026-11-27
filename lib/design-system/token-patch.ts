/**
 * TOKEN PATCH: the export from the Design System Page. A self-contained markdown
 * document an agent can apply to the codebase. It is the only way Token Overrides
 * reach the code.
 */
import { nextFontImportName, primaryFamily } from "./fonts"
import type { TokenBaseline, TokenOverrides } from "./overrides"
import { EDITABLE_TOKENS, EDITABLE_TOKEN_BY_NAME } from "./token-manifest"

interface Change {
  name: string
  mode: "all" | "light" | "dark"
  before: string
  after: string
}

const ORDER = new Map(EDITABLE_TOKENS.map((token, index) => [token.name, index]))
const byManifestOrder = (a: Change, b: Change) =>
  (ORDER.get(a.name) ?? 0) - (ORDER.get(b.name) ?? 0)

function collectChanges(overrides: TokenOverrides, baseline: TokenBaseline): Change[] {
  const changes: Change[] = []
  const buckets = [
    ["global", "all"],
    ["light", "light"],
    ["dark", "dark"],
  ] as const
  for (const [bucket, mode] of buckets) {
    for (const [name, after] of Object.entries(overrides[bucket])) {
      changes.push({ name, mode, before: baseline[bucket][name] ?? "(unset)", after })
    }
  }
  return changes.toSorted(byManifestOrder)
}

const isFont = (change: Change) => EDITABLE_TOKEN_BY_NAME.get(change.name)?.control === "font"
const code = (value: string) => `\`${value.replace(/`/g, "'")}\``

function cssBlock(selector: string, changes: Change[]): string {
  const lines = changes.map((change) => `  ${change.name}: ${change.after};`)
  return ["```css", `${selector} {`, ...lines, "}", "```"].join("\n")
}

function fontInstruction(change: Change): string {
  const family = primaryFamily(change.after)
  const importName = nextFontImportName(family)
  const loader = `${importName}({ subsets: ["latin"], variable: "${change.name}" })`

  // Headings read `--font-heading` from :root (the Token Manifest requires it there). A
  // dedicated heading family is loaded by next/font as `--font-serif`, and `--font-heading`
  // points at it.
  if (change.name === "--font-heading") {
    const alias = change.after.trim().match(/^var\((--font-(?:sans|mono|serif))\)$/)?.[1]
    if (alias) {
      return [
        `- **\`--font-heading\` → ${code(change.after.trim())}.**`,
        `  In \`app/globals.css\`, set \`--font-heading: var(${alias});\` in \`:root\`.`,
        alias === "--font-serif"
          ? ""
          : '  In `app/layout.tsx`, remove the `next/font/google` loader bound to `variable: "--font-serif"` (and its `.variable` on `<html>`) if nothing else uses it.',
      ]
        .filter(Boolean)
        .join("\n")
    }
    const headingLoader = `${importName}({ subsets: ["latin"], variable: "--font-serif" })`
    return [
      `- **\`--font-heading\` → ${family}.**`,
      `  In \`app/layout.tsx\`, import \`${importName}\` from \`next/font/google\`, create \`${headingLoader}\`, and add its \`.variable\` to the \`<html>\` className (replace any existing loader bound to \`--font-serif\`).`,
      "  In `app/globals.css`, set `--font-heading: var(--font-serif);` in `:root`.",
    ].join("\n")
  }

  return [
    `- **\`${change.name}\` → ${family}.**`,
    `  In \`app/layout.tsx\`, replace the \`next/font/google\` loader bound to \`variable: "${change.name}"\` with \`${loader}\` (import \`${importName}\`). Keep its \`.variable\` on \`<html>\`.`,
  ].join("\n")
}

export function buildTokenPatch(
  overrides: TokenOverrides,
  baseline: TokenBaseline,
  generatedAt: Date = new Date(),
): string {
  const changes = collectChanges(overrides, baseline)
  if (changes.length === 0) {
    return "# Token Patch\n\nNo Token Overrides: the Design System Page matches the codebase. Nothing to apply.\n"
  }

  const fontChanges = changes.filter(isFont)
  const cssChanges = changes.filter((change) => !isFont(change))
  const rootChanges = cssChanges.filter((change) => change.mode !== "dark")
  const darkChanges = cssChanges.filter((change) => change.mode === "dark")

  const steps = [
    rootChanges.length > 0 &&
      "In `app/globals.css`, update each token in the `:root` block below to its new value. Edit the existing declarations in place; do not add new tokens or change `@theme inline`.",
    darkChanges.length > 0 &&
      "In `app/globals.css`, update each token in the `.dark` block below to its new value, in place.",
    fontChanges.length > 0 && "Apply the font changes listed under **Fonts**.",
    "Run `npm run validate` and fix anything it reports.",
    "Tell the user to press **Reset** in the Design System Page so their browser drops the now-applied Token Overrides.",
  ].filter((step): step is string => typeof step === "string")

  const sections = [
    "# Token Patch",
    `Exported from the Design System Page (\`/design-system\`) on ${generatedAt.toISOString()}.`,
    "Apply it to the codebase. Read `DESIGN.md` first if you have not already.",
    "## Steps",
    steps.map((step, index) => `${index + 1}. ${step}`).join("\n"),
    "## Changes",
    [
      "| Token | Mode | Code value | New value |",
      "| --- | --- | --- | --- |",
      ...changes.map(
        (change) =>
          `| ${code(change.name)} | ${change.mode} | ${code(change.before)} | ${code(change.after)} |`,
      ),
    ].join("\n"),
  ]

  if (rootChanges.length > 0) sections.push("## `:root`", cssBlock(":root", rootChanges))
  if (darkChanges.length > 0) sections.push("## `.dark`", cssBlock(".dark", darkChanges))
  if (fontChanges.length > 0) {
    sections.push(
      "## Fonts",
      "Font families are loaded with `next/font/google` in `app/layout.tsx`, not declared as values in `globals.css`.",
      fontChanges.map(fontInstruction).join("\n"),
    )
  }

  return `${sections.join("\n\n")}\n`
}
