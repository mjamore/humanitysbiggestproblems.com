import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

/**
 * One Showcase entry per Primitive or Pattern. `source` must be the component's file path:
 * a test fails when a file in components/ui or components/patterns has no entry.
 */
export interface ShowcaseEntry {
  name: string
  source: `components/${"ui" | "patterns"}/${string}.tsx`
  demo: React.ComponentType
  /** Span both columns of the Showcase grid. */
  wide?: boolean
}

export function ShowcaseGrid({ entries }: { entries: readonly ShowcaseEntry[] }) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {entries.map(({ name, source, demo: Demo, wide }) => (
        <Card key={source} id={source} className={cn("scroll-mt-20", wide && "xl:col-span-2")}>
          <CardHeader>
            <CardTitle>{name}</CardTitle>
            <CardDescription>
              <code className="font-mono text-xs">{source}</code>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <Demo />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

/** A labeled row of variants or states inside a demo. */
export function DemoRow({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className={cn("flex flex-wrap items-center gap-3", className)}>{children}</div>
    </div>
  )
}
