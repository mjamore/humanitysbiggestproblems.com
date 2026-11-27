import { cva } from "class-variance-authority"

import { H1, Lead } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

import { Container } from "./container"

// Each block rises into place in turn. Off for people who prefer reduced motion.
const rise = cva(
  "motion-safe:animate-in motion-safe:duration-700 motion-safe:ease-out motion-safe:fill-mode-both motion-safe:fade-in motion-safe:slide-in-from-bottom-4",
  {
    variants: {
      step: { 0: "", 1: "delay-75", 2: "delay-150", 3: "delay-200", 4: "delay-300" },
    },
    defaultVariants: { step: 0 },
  },
)

/**
 * The opening band of a landing Page: eyebrow, headline, supporting copy and calls to action.
 * With `media`, the copy sits on the left and the media on the right from `lg` up.
 */
function Hero({
  eyebrow,
  title,
  description,
  actions,
  media,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Usually one primary Button and one secondary link. */
  actions?: React.ReactNode
  /** An illustration shown beside the copy. */
  media?: React.ReactNode
  className?: string
}) {
  if (!media) {
    return (
      <section data-slot="hero" className={cn("py-20 sm:py-32", className)}>
        <Container size="narrow" className="flex flex-col items-center gap-6 text-center">
          {eyebrow && <div className={rise()}>{eyebrow}</div>}
          <H1 className={rise({ step: 1 })}>{title}</H1>
          {description && <Lead className={rise({ step: 2 })}>{description}</Lead>}
          {actions && (
            <div className={cn("flex flex-wrap justify-center gap-3", rise({ step: 3 }))}>
              {actions}
            </div>
          )}
        </Container>
      </section>
    )
  }

  return (
    <section data-slot="hero" className={cn("pt-10 pb-16 lg:pt-16 lg:pb-24", className)}>
      <Container className="grid items-center gap-10 lg:grid-cols-11 lg:gap-0">
        <div className="flex flex-col items-start gap-7 lg:col-span-6">
          {eyebrow && <div className={rise()}>{eyebrow}</div>}
          <H1 className={rise({ step: 1 })}>{title}</H1>
          {description && <Lead className={cn("max-w-xl", rise({ step: 2 }))}>{description}</Lead>}
          {actions && (
            <div
              className={cn("mt-2 flex flex-wrap items-center gap-x-6 gap-y-4", rise({ step: 3 }))}
            >
              {actions}
            </div>
          )}
        </div>
        <div
          className={cn("mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none", rise({ step: 2 }))}
        >
          {media}
        </div>
      </Container>
    </section>
  )
}

export { Hero }
