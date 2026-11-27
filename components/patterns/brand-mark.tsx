import { cn } from "@/lib/utils"

/** The logo: a triangle joining one dot per Field (Mathematics, Natural science, Computer science). */
function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      data-slot="brand-mark"
      viewBox="0 0 24 24"
      className={cn("size-6 shrink-0", className)}
      aria-hidden="true"
    >
      <path
        d="M5 17 L12 5 L19 17 Z"
        fill="none"
        className="stroke-foreground/35"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="5" r="2.6" className="fill-chart-1" />
      <circle cx="19" cy="17" r="2.6" className="fill-chart-2" />
      <circle cx="5" cy="17" r="2.6" className="fill-chart-3" />
    </svg>
  )
}

export { BrandMark }
