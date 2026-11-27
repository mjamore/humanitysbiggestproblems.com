import { cva, type VariantProps } from "class-variance-authority"

import { H2, P } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

import { Eyebrow } from "./eyebrow"

const sectionHeaderVariants = cva("flex flex-col gap-4", {
  variants: {
    align: {
      center: "mx-auto max-w-2xl items-center text-center",
      start: "max-w-2xl items-start text-left",
      /** Title on the left, description on the right from `lg` up. */
      split: "lg:flex-row lg:items-end lg:justify-between lg:gap-10",
    },
  },
  defaultVariants: { align: "start" },
})

/** The eyebrow, title and description that open a Section. */
function SectionHeader({
  eyebrow,
  title,
  description,
  align,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
} & VariantProps<typeof sectionHeaderVariants>) {
  if (align === "split") {
    return (
      <header data-slot="section-header" className={cn("flex flex-col gap-4", className)}>
        {eyebrow && <Eyebrow rule>{eyebrow}</Eyebrow>}
        <div className={sectionHeaderVariants({ align })}>
          <H2 className="max-w-2xl">{title}</H2>
          {description && <P className="max-w-md text-muted-foreground">{description}</P>}
        </div>
      </header>
    )
  }

  return (
    <header data-slot="section-header" className={cn(sectionHeaderVariants({ align }), className)}>
      {eyebrow && <Eyebrow rule>{eyebrow}</Eyebrow>}
      <H2>{title}</H2>
      {description && <P className="text-muted-foreground">{description}</P>}
    </header>
  )
}

export { SectionHeader }
