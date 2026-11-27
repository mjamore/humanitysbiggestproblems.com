import { H3, Muted } from "@/components/ui/typography"

export interface Step {
  name: string
  body: React.ReactNode
}

/** A numbered sequence of steps in a joined grid, such as a workflow. */
function StepGrid({ steps }: { steps: readonly Step[] }) {
  return (
    <ol
      data-slot="step-grid"
      className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-5"
    >
      {steps.map((step, i) => (
        <li
          key={step.name}
          className="group relative flex flex-col gap-2 bg-card p-6 transition-colors hover:bg-accent"
        >
          <span className="font-mono text-xs text-muted-foreground">
            {String(i + 1).padStart(2, "0")}
          </span>
          <H3 className="mt-4">{step.name}</H3>
          <Muted>{step.body}</Muted>
          <span
            aria-hidden="true"
            className="absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-linear-to-r from-primary to-transparent transition-transform duration-500 group-hover:scale-x-100"
          />
        </li>
      ))}
    </ol>
  )
}

export { StepGrid }
