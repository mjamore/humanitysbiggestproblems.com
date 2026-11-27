/**
 * Typography Primitives, packaged from the shadcn/ui Typography recipes
 * (https://ui.shadcn.com/docs/components/typography).
 *
 * Differences from the recipes, so they compose inside Patterns:
 * - Prose spacing (margins between siblings, the h2 bottom border) is removed; layout belongs
 *   to the parent (gap utilities, Section, etc.).
 * - Display headings (H1, H2) use the `font-heading` Design Token at its regular weight,
 *   because the brand heading family (Instrument Serif) has a single weight. H3 and H4 are
 *   UI headings in the body font.
 * - `TextLink` is added for inline links in running text.
 *
 * Pages use these instead of raw text-size / weight / letter-spacing classes (enforced by lint).
 */
import Link from "next/link"

import { cn } from "@/lib/utils"

type Props<T extends keyof React.JSX.IntrinsicElements> = React.ComponentProps<T>

function H1({ className, children, ...props }: Props<"h1">) {
  return (
    <h1
      data-slot="h1"
      className={cn(
        "scroll-m-20 font-heading text-5xl font-normal text-balance sm:text-6xl",
        className,
      )}
      {...props}
    >
      {children}
    </h1>
  )
}

function H2({ className, children, ...props }: Props<"h2">) {
  return (
    <h2
      data-slot="h2"
      className={cn(
        "scroll-m-20 font-heading text-4xl leading-tight font-normal text-pretty sm:text-5xl",
        className,
      )}
      {...props}
    >
      {children}
    </h2>
  )
}

function H3({ className, children, ...props }: Props<"h3">) {
  return (
    <h3
      data-slot="h3"
      className={cn("scroll-m-20 text-lg leading-snug font-medium", className)}
      {...props}
    >
      {children}
    </h3>
  )
}

function H4({ className, children, ...props }: Props<"h4">) {
  return (
    <h4
      data-slot="h4"
      className={cn("scroll-m-20 text-base leading-snug font-medium", className)}
      {...props}
    >
      {children}
    </h4>
  )
}

function P({ className, ...props }: Props<"p">) {
  return <p data-slot="p" className={cn("leading-7", className)} {...props} />
}

function Lead({ className, ...props }: Props<"p">) {
  return (
    <p
      data-slot="lead"
      className={cn("text-lg leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  )
}

function Large({ className, ...props }: Props<"div">) {
  return <div data-slot="large" className={cn("text-lg font-semibold", className)} {...props} />
}

function Small({ className, ...props }: Props<"small">) {
  return (
    <small
      data-slot="small"
      className={cn("text-sm leading-none font-medium", className)}
      {...props}
    />
  )
}

function Muted({ className, ...props }: Props<"p">) {
  return (
    <p
      data-slot="muted"
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  )
}

function Blockquote({ className, ...props }: Props<"blockquote">) {
  return (
    <blockquote
      data-slot="blockquote"
      className={cn("border-l-2 pl-6 italic", className)}
      {...props}
    />
  )
}

function InlineCode({ className, ...props }: Props<"code">) {
  return (
    <code
      data-slot="inline-code"
      className={cn(
        "relative rounded bg-muted px-1.5 py-0.5 font-mono text-sm font-semibold",
        className,
      )}
      {...props}
    />
  )
}

function List({ className, ...props }: Props<"ul">) {
  return <ul data-slot="list" className={cn("ml-6 list-disc [&>li]:mt-2", className)} {...props} />
}

/** An inline link in running text. */
function TextLink({ className, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link
      data-slot="text-link"
      className={cn(
        "underline decoration-current/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-current",
        className,
      )}
      {...props}
    />
  )
}

export { Blockquote, H1, H2, H3, H4, InlineCode, Large, Lead, List, Muted, P, Small, TextLink }
