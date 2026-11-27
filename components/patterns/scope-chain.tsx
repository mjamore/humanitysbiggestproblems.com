import { Fragment } from "react"

import { Card, CardContent } from "@/components/ui/card"
import { P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

/**
 * A chain of stages with one highlighted, and a note on what the highlighted stage covers.
 * Used to show where the platform's scope starts and stops.
 */
function ScopeChain({
  stages,
  active = 0,
  children,
}: {
  stages: readonly string[]
  /** Index of the highlighted stage. */
  active?: number
  /** The note below the chain. */
  children?: React.ReactNode
}) {
  return (
    <Card data-slot="scope-chain">
      <CardContent className="flex flex-col gap-5">
        <ol className="flex flex-col items-start gap-3 font-mono text-sm sm:flex-row sm:items-center sm:gap-4">
          {stages.map((stage, i) => (
            <Fragment key={stage}>
              {i > 0 && (
                <li aria-hidden="true" className="hidden text-muted-foreground/60 sm:block">
                  →
                </li>
              )}
              <li
                aria-current={i === active ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-full px-3.5 py-1.5",
                  i === active
                    ? "border border-primary/40 bg-primary/10 text-primary"
                    : "text-muted-foreground",
                )}
              >
                {i === active && <span className="size-1.5 rounded-full bg-primary" />}
                {stage}
              </li>
            </Fragment>
          ))}
        </ol>
        {children && <P className="max-w-3xl text-base text-muted-foreground">{children}</P>}
      </CardContent>
    </Card>
  )
}

export { ScopeChain }
