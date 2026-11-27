import { H4, Muted } from "@/components/ui/typography"

export interface Principle {
  title: string
  body: React.ReactNode
}

/** Short titled statements in a grid, each under a hairline, such as ground rules. */
function PrincipleGrid({ items }: { items: readonly Principle[] }) {
  return (
    <div data-slot="principle-grid" className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="flex flex-col gap-2 border-t pt-5">
          <H4>{item.title}</H4>
          <Muted>{item.body}</Muted>
        </div>
      ))}
    </div>
  )
}

export { PrincipleGrid }
