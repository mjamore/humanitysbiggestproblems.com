import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const eyebrowVariants = cva("flex items-center gap-3 font-mono text-xs tracking-widest uppercase", {
  variants: {
    tone: {
      primary: "text-primary",
      muted: "text-muted-foreground",
    },
  },
  defaultVariants: { tone: "primary" },
})

/** A short monospace label above a heading. `rule` adds the short line before it. */
function Eyebrow({
  className,
  tone,
  rule = false,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof eyebrowVariants> & { rule?: boolean }) {
  return (
    <div data-slot="eyebrow" className={cn(eyebrowVariants({ tone }), className)} {...props}>
      {rule && <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />}
      {children}
    </div>
  )
}

export { Eyebrow, eyebrowVariants }
