import { Card, CardContent } from "@/components/ui/card"
import { H2, P } from "@/components/ui/typography"

/** A closing call to action: an emblem, a headline, one line of copy and one action. */
function CtaPanel({
  emblem,
  title,
  description,
  action,
}: {
  emblem?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Usually one primary Button. */
  action?: React.ReactNode
}) {
  return (
    <Card data-slot="cta-panel" className="relative isolate">
      <div
        aria-hidden="true"
        className="absolute -top-30 left-1/2 -z-10 h-60 w-150 -translate-x-1/2 rounded-full bg-radial from-primary/15 to-transparent to-70%"
      />
      <CardContent className="flex flex-col items-center gap-6 px-6 py-14 text-center sm:px-12 sm:py-20">
        {emblem}
        <H2 className="max-w-2xl">{title}</H2>
        {description && <P className="max-w-xl text-base text-muted-foreground">{description}</P>}
        {action && <div className="mt-3">{action}</div>}
      </CardContent>
    </Card>
  )
}

export { CtaPanel }
