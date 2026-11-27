import { Badge } from "@/components/ui/badge"

/** A pill with a pulsing dot that announces a live status, such as "Coming soon". */
function StatusBadge({ children }: { children: React.ReactNode }) {
  return (
    <Badge
      data-slot="status-badge"
      variant="outline"
      className="h-7 gap-2.5 px-3 font-mono tracking-widest text-muted-foreground uppercase"
    >
      <span aria-hidden="true" className="relative flex size-1.5">
        <span className="absolute inline-flex size-full rounded-full bg-primary motion-safe:animate-ping" />
        <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
      </span>
      {children}
    </Badge>
  )
}

export { StatusBadge }
