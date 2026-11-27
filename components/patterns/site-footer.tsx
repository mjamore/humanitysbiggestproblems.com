import Link from "next/link"

import { Muted, Small } from "@/components/ui/typography"

import { BrandMark } from "./brand-mark"
import { Container } from "./container"
import type { NavLink } from "./site-header"

export interface FooterColumn {
  title: string
  links: readonly NavLink[]
}

/** The bottom of a Page: logo and name, optional link columns, and a closing note. */
function SiteFooter({
  brand,
  columns = [],
  note,
}: {
  brand: string
  columns?: readonly FooterColumn[]
  /** Shown opposite the brand, e.g. who runs the site. */
  note?: React.ReactNode
}) {
  return (
    <footer data-slot="site-footer" className="border-t py-8">
      <Container className="flex flex-col gap-10">
        {columns.length > 0 && (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <Small>{column.title}</Small>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Muted>{link.label}</Muted>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Muted className="flex items-center gap-2">
            <BrandMark className="size-4" />
            {brand}
          </Muted>
          {note && <Muted>{note}</Muted>}
        </div>
      </Container>
    </footer>
  )
}

export { SiteFooter }
