import { EDITABLE_TOKENS } from "@/lib/design-system/token-manifest"

const COLOR_TOKENS = EDITABLE_TOKENS.filter((token) => token.category === "color")
const TEXT_SIZES = EDITABLE_TOKENS.filter((token) => token.group === "Text sizes" && !token.paired)
const WEIGHTS = EDITABLE_TOKENS.filter((token) => token.group === "Font weights")
const SPACING_STEPS = [1, 2, 4, 6, 8, 12, 16, 24]
// Static class lists: Tailwind only generates classes it can see in source.
const RADII = [
  "rounded-sm",
  "rounded-md",
  "rounded-lg",
  "rounded-xl",
  "rounded-2xl",
  "rounded-3xl",
  "rounded-4xl",
]
const SHADOWS = [
  "shadow-2xs",
  "shadow-xs",
  "shadow-sm",
  "shadow-md",
  "shadow-lg",
  "shadow-xl",
  "shadow-2xl",
]

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="font-heading text-lg font-semibold">{title}</h3>
      {children}
    </section>
  )
}

/** A visual overview of the current token values (including Token Overrides). */
export function TokenOverview() {
  return (
    <div className="flex flex-col gap-12">
      <Group title="Color">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
          {COLOR_TOKENS.map((token) => (
            <div key={token.name} className="flex flex-col gap-2">
              <div
                className="h-14 rounded-lg border"
                style={{ background: `var(${token.name})` }}
              />
              <span className="text-xs font-medium">{token.label}</span>
              <code className="font-mono text-xs text-muted-foreground">{token.name}</code>
            </div>
          ))}
        </div>
      </Group>
      <Group title="Text sizes">
        <div className="flex flex-col gap-4">
          {TEXT_SIZES.map((token) => (
            <div key={token.name} className="flex items-baseline gap-4 border-b pb-4">
              <code className="w-24 shrink-0 font-mono text-xs text-muted-foreground">
                {token.label}
              </code>
              <span
                className="min-w-0 truncate"
                style={{
                  fontSize: `var(${token.name})`,
                  lineHeight: `var(${token.lineHeightToken})`,
                }}
              >
                The quick brown fox
              </span>
            </div>
          ))}
        </div>
      </Group>
      <Group title="Font families and weights">
        <div className="flex flex-col gap-2">
          <span className="font-sans text-2xl">Body · font-sans</span>
          <span className="font-heading text-2xl">Headings · font-heading</span>
          <span className="font-mono text-2xl">Monospace · font-mono</span>
        </div>
        <div className="flex flex-wrap gap-6">
          {WEIGHTS.map((token) => (
            <span key={token.name} className="text-lg" style={{ fontWeight: `var(${token.name})` }}>
              {token.label}
            </span>
          ))}
        </div>
      </Group>
      <Group title="Spacing (multiples of --spacing)">
        <div className="flex flex-col gap-2">
          {SPACING_STEPS.map((step) => (
            <div key={step} className="flex items-center gap-4">
              <code className="w-12 shrink-0 font-mono text-xs text-muted-foreground">{step}</code>
              <div
                className="h-3 rounded-sm bg-primary"
                style={{ width: `calc(var(--spacing) * ${step})` }}
              />
            </div>
          ))}
        </div>
      </Group>
      <Group title="Radius (derived from --radius)">
        <div className="flex flex-wrap gap-4">
          {RADII.map((radius) => (
            <div key={radius} className="flex flex-col items-center gap-2">
              <div className={`size-16 border-2 border-primary bg-muted ${radius}`} />
              <code className="font-mono text-xs text-muted-foreground">{radius}</code>
            </div>
          ))}
        </div>
      </Group>
      <Group title="Shadows">
        <div className="flex flex-wrap gap-6">
          {SHADOWS.map((shadow) => (
            <div key={shadow} className="flex flex-col items-center gap-2">
              <div className={`size-20 rounded-xl bg-card ${shadow}`} />
              <code className="font-mono text-xs text-muted-foreground">{shadow}</code>
            </div>
          ))}
        </div>
      </Group>
    </div>
  )
}
