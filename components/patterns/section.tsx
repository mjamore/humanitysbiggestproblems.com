import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

import { Container } from "./container"

const sectionVariants = cva("py-12 lg:py-16", {
  variants: {
    tone: {
      default: "",
      muted: "bg-muted/50",
    },
  },
  defaultVariants: { tone: "default" },
})

/** A full-width band of a Page with consistent vertical rhythm; its content sits in a Container. */
function Section({
  className,
  tone,
  size,
  children,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof sectionVariants> & {
    size?: React.ComponentProps<typeof Container>["size"]
  }) {
  return (
    <section data-slot="section" className={cn(sectionVariants({ tone }), className)} {...props}>
      <Container size={size} className="flex flex-col gap-14">
        {children}
      </Container>
    </section>
  )
}

export { Section, sectionVariants }
