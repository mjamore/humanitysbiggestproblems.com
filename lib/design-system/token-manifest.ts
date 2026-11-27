/**
 * TOKEN MANIFEST: the single list of every Design Token's name, category, and whether
 * it is Editable or Fixed. It never holds values: values live in app/globals.css
 * (or app/layout.tsx for next/font families).
 *
 * Tests (lib/design-system/token-manifest.test.ts) enforce that:
 * - every token declared in globals.css `:root` / `.dark` is an Editable Token here, and vice versa;
 * - every token in Tailwind's default theme is either Editable or covered by a Fixed Token.
 *
 * To make a Fixed Token editable: declare its value in globals.css `:root`, map it in
 * `@theme inline`, then move it from FIXED_TOKENS to EDITABLE_TOKENS. See DESIGN.md.
 */

export type TokenCategory = "color" | "typography" | "spacing" | "radius" | "shadow"

export type TokenControl = "color" | "font" | "length" | "number" | "shadow"

export interface NumericRange {
  min: number
  max: number
  step: number
  /** Unit appended to the number, e.g. "rem" or "em". Empty for unitless values. */
  unit: string
}

export interface EditableToken {
  /** CSS custom property name, e.g. `--primary`. */
  name: string
  label: string
  category: TokenCategory
  /** Sub-heading within the category in the Token Panel. */
  group: string
  control: TokenControl
  /** `mode` tokens have separate light and dark values; `global` tokens have one value. */
  scope: "mode" | "global"
  /** Where the value is declared in code. */
  source: "globals.css" | "next/font"
  range?: NumericRange
  /** For text sizes: the paired line-height token shown on the same row. */
  lineHeightToken?: string
  /** True for tokens shown inside another token's row instead of their own. */
  paired?: boolean
}

export interface FixedToken {
  /** A token name, or a name pattern ending in `*`. */
  name: string
  category: TokenCategory | "layout" | "motion" | "effects"
  note: string
  /** Exact token names covered when `name` is a display label rather than a token. */
  covers?: readonly string[]
}

// --- Color (shadcn/ui) ---

const color = (name: string, label: string, group: string): EditableToken => ({
  name,
  label,
  category: "color",
  group,
  control: "color",
  scope: "mode",
  source: "globals.css",
})

const COLOR_TOKENS: EditableToken[] = [
  color("--background", "Background", "Surfaces"),
  color("--foreground", "Foreground", "Surfaces"),
  color("--card", "Card", "Surfaces"),
  color("--card-foreground", "Card foreground", "Surfaces"),
  color("--popover", "Popover", "Surfaces"),
  color("--popover-foreground", "Popover foreground", "Surfaces"),
  color("--primary", "Primary", "Actions"),
  color("--primary-foreground", "Primary foreground", "Actions"),
  color("--secondary", "Secondary", "Actions"),
  color("--secondary-foreground", "Secondary foreground", "Actions"),
  color("--accent", "Accent", "Actions"),
  color("--accent-foreground", "Accent foreground", "Actions"),
  color("--muted", "Muted", "Muted"),
  color("--muted-foreground", "Muted foreground", "Muted"),
  color("--destructive", "Destructive", "Feedback"),
  color("--border", "Border", "Lines"),
  color("--input", "Input", "Lines"),
  color("--ring", "Focus ring", "Lines"),
  color("--chart-1", "Chart 1", "Charts"),
  color("--chart-2", "Chart 2", "Charts"),
  color("--chart-3", "Chart 3", "Charts"),
  color("--chart-4", "Chart 4", "Charts"),
  color("--chart-5", "Chart 5", "Charts"),
  color("--sidebar", "Sidebar", "Sidebar"),
  color("--sidebar-foreground", "Sidebar foreground", "Sidebar"),
  color("--sidebar-primary", "Sidebar primary", "Sidebar"),
  color("--sidebar-primary-foreground", "Sidebar primary foreground", "Sidebar"),
  color("--sidebar-accent", "Sidebar accent", "Sidebar"),
  color("--sidebar-accent-foreground", "Sidebar accent foreground", "Sidebar"),
  color("--sidebar-border", "Sidebar border", "Sidebar"),
  color("--sidebar-ring", "Sidebar focus ring", "Sidebar"),
]

/** Foreground/background pairs checked for WCAG AA contrast in the Token Panel. */
export const CONTRAST_PAIRS: ReadonlyArray<{ foreground: string; background: string }> = [
  { foreground: "--foreground", background: "--background" },
  { foreground: "--muted-foreground", background: "--background" },
  { foreground: "--card-foreground", background: "--card" },
  { foreground: "--popover-foreground", background: "--popover" },
  { foreground: "--primary-foreground", background: "--primary" },
  { foreground: "--secondary-foreground", background: "--secondary" },
  { foreground: "--accent-foreground", background: "--accent" },
  { foreground: "--muted-foreground", background: "--muted" },
  { foreground: "--destructive", background: "--background" },
  { foreground: "--sidebar-foreground", background: "--sidebar" },
  { foreground: "--sidebar-primary-foreground", background: "--sidebar-primary" },
  { foreground: "--sidebar-accent-foreground", background: "--sidebar-accent" },
]

// --- Typography (shadcn/ui families + Tailwind scales) ---

const FONT_TOKENS: EditableToken[] = [
  {
    name: "--font-sans",
    label: "Body",
    category: "typography",
    group: "Font families",
    control: "font",
    scope: "global",
    source: "next/font",
  },
  {
    name: "--font-heading",
    label: "Headings",
    category: "typography",
    group: "Font families",
    control: "font",
    scope: "global",
    source: "globals.css",
  },
  {
    name: "--font-mono",
    label: "Monospace",
    category: "typography",
    group: "Font families",
    control: "font",
    scope: "global",
    source: "next/font",
  },
]

const TEXT_SIZES = [
  "xs",
  "sm",
  "base",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "6xl",
  "7xl",
  "8xl",
  "9xl",
]

const TEXT_SIZE_TOKENS: EditableToken[] = TEXT_SIZES.flatMap((size): EditableToken[] => [
  {
    name: `--text-${size}`,
    label: `text-${size}`,
    category: "typography",
    group: "Text sizes",
    control: "length",
    scope: "global",
    source: "globals.css",
    range: { min: 0.5, max: 10, step: 0.025, unit: "rem" },
    lineHeightToken: `--text-${size}--line-height`,
  },
  {
    name: `--text-${size}--line-height`,
    label: `text-${size} line height`,
    category: "typography",
    group: "Text sizes",
    control: "number",
    scope: "global",
    source: "globals.css",
    range: { min: 0.8, max: 2.5, step: 0.01, unit: "" },
    paired: true,
  },
])

const scale = (
  prefix: string,
  steps: string[],
  group: string,
  range: NumericRange,
  control: TokenControl = "number",
): EditableToken[] =>
  steps.map((step) => ({
    name: `--${prefix}-${step}`,
    label: `${prefix.replace("font-weight", "font")}-${step}`,
    category: "typography",
    group,
    control,
    scope: "global",
    source: "globals.css",
    range,
  }))

const WEIGHT_TOKENS = scale(
  "font-weight",
  ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
  "Font weights",
  { min: 100, max: 900, step: 50, unit: "" },
)

const LEADING_TOKENS = scale(
  "leading",
  ["tight", "snug", "normal", "relaxed", "loose"],
  "Line heights",
  { min: 0.8, max: 2.5, step: 0.025, unit: "" },
)

const TRACKING_TOKENS = scale(
  "tracking",
  ["tighter", "tight", "normal", "wide", "wider", "widest"],
  "Letter spacing",
  { min: -0.1, max: 0.2, step: 0.005, unit: "em" },
  "length",
)

// --- Spacing, radius, shadow ---

const SPACING_TOKENS: EditableToken[] = [
  {
    name: "--spacing",
    label: "Spacing unit",
    category: "spacing",
    group: "Spacing",
    control: "length",
    scope: "global",
    source: "globals.css",
    range: { min: 0.15, max: 0.4, step: 0.005, unit: "rem" },
  },
]

const RADIUS_TOKENS: EditableToken[] = [
  {
    name: "--radius",
    label: "Base radius",
    category: "radius",
    group: "Radius",
    control: "length",
    scope: "global",
    source: "globals.css",
    range: { min: 0, max: 1.5, step: 0.025, unit: "rem" },
  },
]

const SHADOW_TOKENS: EditableToken[] = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl"].map((size) => ({
  name: `--shadow-${size}`,
  label: `shadow-${size}`,
  category: "shadow",
  group: "Shadows",
  control: "shadow",
  scope: "global",
  source: "globals.css",
}))

export const EDITABLE_TOKENS: readonly EditableToken[] = [
  ...COLOR_TOKENS,
  ...FONT_TOKENS,
  ...TEXT_SIZE_TOKENS,
  ...WEIGHT_TOKENS,
  ...LEADING_TOKENS,
  ...TRACKING_TOKENS,
  ...SPACING_TOKENS,
  ...RADIUS_TOKENS,
  ...SHADOW_TOKENS,
]

/**
 * Fixed Tokens: defined in code (mostly Tailwind defaults) and documented, but not
 * editable in the Design System Page yet.
 */
export const FIXED_TOKENS: readonly FixedToken[] = [
  {
    name: "--radius-sm … --radius-4xl",
    category: "radius",
    note: "Derived from --radius in app/globals.css (`@theme inline`). Edit --radius instead.",
    covers: ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl"].map((size) => `--radius-${size}`),
  },
  { name: "--radius-xs", category: "radius", note: "Tailwind default; not derived from --radius." },
  {
    name: "--font-serif",
    category: "typography",
    note: "Set by next/font in app/layout.tsx (the heading family); edit it through --font-heading.",
  },
  {
    name: "Component sizing",
    category: "spacing",
    note: "Heights and padding inside components/ui come from the shadcn Style (Luma). They scale with --spacing.",
  },
  {
    name: "--color-*",
    category: "color",
    note: "Tailwind's default palette (red-500, zinc-900, …). Banned in Pages and Patterns by lint; use semantic colors.",
  },
  { name: "--breakpoint-*", category: "layout", note: "Tailwind default responsive breakpoints." },
  {
    name: "--container-*",
    category: "layout",
    note: "Tailwind default container widths (max-w-*).",
  },
  { name: "--aspect-*", category: "layout", note: "Tailwind default aspect ratios." },
  { name: "--ease-*", category: "motion", note: "Tailwind default easing curves." },
  { name: "--animate-*", category: "motion", note: "Tailwind default animations." },
  {
    name: "--default-*",
    category: "motion",
    note: "Tailwind default transition duration and timing.",
  },
  { name: "--inset-shadow-*", category: "effects", note: "Tailwind default inset shadows." },
  { name: "--drop-shadow-*", category: "effects", note: "Tailwind default drop shadows (filter)." },
  { name: "--text-shadow-*", category: "effects", note: "Tailwind default text shadows." },
  { name: "--blur-*", category: "effects", note: "Tailwind default blur scale." },
  { name: "--perspective-*", category: "effects", note: "Tailwind default 3D perspective scale." },
  {
    name: "Tailwind v3 compatibility keys",
    category: "effects",
    note: "Unsuffixed legacy defaults (shadow, blur, drop-shadow, shadow-inner, max-w-prose). Prefer the sized tokens.",
    covers: ["--shadow", "--shadow-inner", "--blur", "--drop-shadow", "--max-width-prose"],
  },
]

export const EDITABLE_TOKEN_BY_NAME: ReadonlyMap<string, EditableToken> = new Map(
  EDITABLE_TOKENS.map((token) => [token.name, token]),
)

export const TOKEN_CATEGORIES: ReadonlyArray<{ id: TokenCategory; label: string }> = [
  { id: "color", label: "Color" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing" },
  { id: "radius", label: "Radius" },
  { id: "shadow", label: "Shadow" },
]

/** True when a token name is covered by a Fixed Token entry (exact name or `prefix-*`). */
export function isFixedToken(name: string): boolean {
  return FIXED_TOKENS.some((fixed) => {
    if (fixed.covers?.includes(name)) return true
    return fixed.name.endsWith("*") ? name.startsWith(fixed.name.slice(0, -1)) : fixed.name === name
  })
}
