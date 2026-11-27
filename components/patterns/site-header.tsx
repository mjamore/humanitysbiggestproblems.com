import { MenuIcon } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Small } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

import { BrandMark } from "./brand-mark"
import { Container } from "./container"
import { ThemeToggle } from "./theme-toggle"

export interface NavLink {
  label: string
  href: string
}

/** The top bar of a Page: logo and name, navigation, theme toggle and an action. */
function SiteHeader({
  brand,
  links = [],
  action,
  sticky = true,
}: {
  brand: string
  /** Stick to the top while scrolling. Turn off over a Backdrop, so the header stays clear. */
  sticky?: boolean
  links?: readonly NavLink[]
  /** Usually a small Button. */
  action?: React.ReactNode
}) {
  return (
    <header
      data-slot="site-header"
      className={cn("z-40", sticky && "sticky top-0 bg-background/80 backdrop-blur")}
    >
      <Container className="flex h-18 items-center gap-6">
        <Link href="/" className="mr-auto flex items-center gap-2.5">
          <BrandMark />
          <Small>{brand}</Small>
        </Link>
        {links.length > 0 && (
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                render={<Link href={link.href} />}
                nativeButton={false}
              >
                {link.label}
              </Button>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {action}
          {links.length > 0 && (
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open menu"
                  />
                }
              >
                <MenuIcon />
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>{brand}</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                  {links.map((link) => (
                    <Button
                      key={link.href}
                      variant="ghost"
                      className="justify-start"
                      render={<Link href={link.href} />}
                      nativeButton={false}
                    >
                      {link.label}
                    </Button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </Container>
    </header>
  )
}

export { SiteHeader }
